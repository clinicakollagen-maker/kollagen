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
  /** Grows the black square, swaps the route beneath it, then reveals. */
  navigateWithTransition: (to: string) => void;
};

const TransitionContext = createContext<TransitionContextValue | null>(null);

/** Square expands from the centre 600ms → swap the route → shrink away 500ms. */
const ENTER_MS = 600;
const EXIT_MS = 500;
/** Reduced-motion users get a plain fade instead of the scale reveal. */
const FADE_MS = 300;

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

      // 1) Mount the square collapsed at the centre, then expand it next paint.
      setPhase("enter");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setPhase("cover");
          // 2) The square now fully covers the viewport: swap the route beneath
          //    it, scroll the new page to the top, then shrink it away.
          timers.current.push(
            window.setTimeout(() => {
              router
                .navigate({ to })
                .then(() => {
                  window.scrollTo(0, 0);
                  setPhase("exit");
                  timers.current.push(window.setTimeout(finish, exitMs));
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
