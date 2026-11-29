import { useRouter } from "@tanstack/react-router";
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";

import { playWhoosh } from "@/lib/sound";

import { TransitionOverlay } from "./TransitionOverlay";

type TransitionContextValue = {
  /** Plays the curtain, swaps the route beneath it, then reveals. */
  navigateWithTransition: (to: string) => void;
};

const TransitionContext = createContext<TransitionContextValue | null>(null);

const ENTER_MS = 460;
const EXIT_MS = 460;

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [phase, setPhase] = useState<"idle" | "enter" | "cover" | "exit">("idle");
  const [busy, setBusy] = useState(false);
  const timers = useRef<number[]>([]);

  const navigateWithTransition = useCallback(
    (to: string) => {
      if (busy) return;
      setBusy(true);
      playWhoosh();
      setPhase("enter");

      // 1) Curtain covers the screen, then swap the route underneath.
      timers.current.push(
        window.setTimeout(() => {
          setPhase("cover");
          router.navigate({ to, replace: false }).then(() => {
            window.scrollTo({ top: 0, behavior: "instant" });
            // 2) New page is mounted — reveal it.
            timers.current.push(
              window.setTimeout(() => {
                setPhase("exit");
                // 3) After the exit slide, hide the overlay completely.
                timers.current.push(
                  window.setTimeout(() => {
                    setPhase("idle");
                    setBusy(false);
                  }, EXIT_MS),
                );
              }, 90),
            );
          });
        }, ENTER_MS),
      );
    },
    [busy, router],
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
