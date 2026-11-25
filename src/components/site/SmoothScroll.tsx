import { useEffect } from "react";

/**
 * Wheel-driven inertial scrolling: wheel input moves a virtual scroll target,
 * and a requestAnimationFrame loop glides the real scroll toward it with a lerp.
 * Anchors scroll smoothly through the same loop. Skips reduced-motion users,
 * modifier-clicks, and any nested scrollable area (dialogs, mobile tab strip).
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let target = window.scrollY;
    let current = target;
    let raf = 0;
    let animating = false;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    function tick() {
      current += (target - current) * 0.11;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        animating = false;
      }
      window.scrollTo(0, current);
      if (animating) raf = requestAnimationFrame(tick);
    }

    function start() {
      if (!animating) {
        animating = true;
        raf = requestAnimationFrame(tick);
      }
    }

    /** True when the wheel happens over a region the browser should scroll itself. */
    function insideNativeScrollable(node: EventTarget | null): boolean {
      let el = node as HTMLElement | null;
      while (el && el !== document.body) {
        if (el.hasAttribute?.("data-native-scroll")) return true;
        const style = window.getComputedStyle(el);
        if (/(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight + 1) {
          return true;
        }
        el = el.parentElement;
      }
      return false;
    }

    function onWheel(e: WheelEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.deltaY === 0 || insideNativeScrollable(e.target)) return;
      e.preventDefault();
      const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      target = Math.min(Math.max(target + delta, 0), maxScroll());
      start();
    }

    // Keyboard, scrollbar drags and touch can move the page outside the loop:
    // re-sync the virtual target whenever that happens while idle.
    function onScroll() {
      if (!animating) target = current = window.scrollY;
    }

    function onAnchorClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement | null)?.closest?.<HTMLAnchorElement>("a[href*='#']");
      if (!anchor) return;
      const hash = anchor.hash;
      const el = hash ? document.getElementById(hash.slice(1)) : null;
      if (!el) return;
      e.preventDefault();
      e.stopPropagation();
      history.pushState(null, "", hash);
      const top = el.getBoundingClientRect().top + window.scrollY - 104; // scroll-padding-top
      target = Math.min(Math.max(top, 0), maxScroll());
      start();
    }

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onAnchorClick, true);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onAnchorClick, true);
    };
  }, []);

  return null;
}
