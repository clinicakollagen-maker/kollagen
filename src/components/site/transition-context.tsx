import { useRouter } from "@tanstack/react-router";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { playWhoosh } from "@/lib/sound";

import { TransitionOverlay, type OverlayPhase } from "./TransitionOverlay";

type TransitionContextValue = {
  /** Plays the curtain, swaps the route beneath it, then reveals. */
  navigateWithTransition: (to: string) => void;
};

const TransitionContext = createContext<TransitionContextValue | null>(null);

/** Slide in 450ms → swap the route → hold 150ms → slide out 450ms. */
const ENTER_MS = 450;
const HOLD_MS = 150;
const EXIT_MS = 450;
/** Reduced-motion users get a plain fade instead of the wipe. */
const FADE_MS = 500;

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [phase, setPhase] = useState<OverlayPhase>("idle");
  const [reducedMotion, setReducedMotion] = useState(false);
  const busy = useRef(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(
    () => () => {
      timers.current.forEach((id) => window.clearTimeout(id));
      timers.current = [];
    },
    [],
  );

  const navigateWithTransition = useCallback(
    (to: string) => {
      if (busy.current) return;
      busy.current = true;
      playWhoosh();

      const enterMs = reducedMotion ? FADE_MS : ENTER_MS;
      const exitMs = reducedMotion ? FADE_MS : EXIT_MS;

      const finish = () => {
        setPhase("idle");
        busy.current = false;
      };

      // 1) Mount the curtain off-screen, then slide it in on the next paint.
      setPhase("enter");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setPhase("cover");
          // 2) The wipe is now running: once it fully covers the viewport,
          //    swap the route underneath.
          timers.current.push(
            window.setTimeout(() => {
              router
                .navigate({ to })
                .then(() => {
                  window.scrollTo(0, 0);
                  // 3) Brief hold on the new page, then wipe out to the left.
                  timers.current.push(
                    window.setTimeout(() => {
                      setPhase("exit");
                      timers.current.push(window.setTimeout(finish, exitMs));
                    }, HOLD_MS),
                  );
                })
                .catch(finish);
            }, enterMs),
          );
        });
      });
    },
    [reducedMotion, router],
  );

  const value = useMemo(() => ({ navigateWithTransition }), [navigateWithTransition]);

  return (
    <TransitionContext.Provider value={value}>
      {children}
      <TransitionOverlay phase={phase} />
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  const ctx = useContext(TransitionContext);
  if (!ctx) throw new Error("usePageTransition must be used inside TransitionProvider");
  return ctx;
}
