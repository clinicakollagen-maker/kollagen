import { useCallback, useEffect, useRef, useState } from "react";

import {
  playHoverBlip,
  readStoredPreference,
  resumeAudio,
  setHoverEnabled,
  startAmbient,
  stopAmbient,
  writeStoredPreference,
} from "@/lib/sound";

const HOVER_SELECTOR = "a, button, [role='button']";

/**
 * Single source of truth for site sound. Mount once (in SiteShell) so hover
 * listeners are never duplicated across route changes.
 */
export function useSiteSound() {
  const [enabled, setEnabled] = useState(false);
  const [primed, setPrimed] = useState(false);
  const hoverBoundRef = useRef(false);

  // Restore the saved preference (without audio yet — autoplay policy).
  useEffect(() => {
    const saved = readStoredPreference();
    if (saved) setPrimed(true);
  }, []);

  const apply = useCallback((on: boolean, persist: boolean) => {
    setEnabled(on);
    setHoverEnabled(on);
    if (on) {
      void resumeAudio().then(() => startAmbient());
    } else {
      stopAmbient();
    }
    if (persist) writeStoredPreference(on);
  }, []);

  const toggle = useCallback(() => {
    setPrimed(false);
    apply(!enabled, true);
  }, [apply, enabled]);

  // Restoring on load still needs one user gesture before any audio. We bind
  // a one-shot listener so the very first click anywhere resumes the saved
  // session, satisfying autoplay rules without a dedicated click.
  useEffect(() => {
    if (!primed) return;
    function firstGesture() {
      apply(true, false);
      setPrimed(false);
    }
    window.addEventListener("pointerdown", firstGesture, { once: true });
    window.addEventListener("keydown", firstGesture, { once: true });
    return () => {
      window.removeEventListener("pointerdown", firstGesture);
      window.removeEventListener("keydown", firstGesture);
    };
  }, [primed, apply]);

  // Site-wide hover listener: attached exactly once while sound is on.
  useEffect(() => {
    if (!enabled || hoverBoundRef.current) return;
    hoverBoundRef.current = true;
    function onOver(e: MouseEvent) {
      const target = e.target as Element | null;
      if (target?.closest?.(HOVER_SELECTOR)) {
        // Only fire when entering (not moving within) the element.
        const related = e.relatedTarget as Element | null;
        if (!related || !target.contains(related)) playHoverBlip();
      }
    }
    document.addEventListener("mouseover", onOver, { passive: true });
    return () => {
      document.removeEventListener("mouseover", onOver);
      hoverBoundRef.current = false;
    };
  }, [enabled]);

  return { enabled, toggle };
}
