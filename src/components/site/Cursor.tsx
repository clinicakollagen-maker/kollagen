import { useEffect, useRef, useState } from "react";

const INTERACTIVE = "button, a, [role='button'], [data-cursor='press']";

/** Fraction of the remaining distance covered each 60 Hz frame. */
const LERP = 0.15;

/**
 * Desktop-only circle cursor that replaces the system pointer (hidden globally
 * via CSS). Follows the mouse with a soft inertial trail (lerp easing) instead
 * of snapping 1:1; over any clickable element it morphs into a pill that reads
 * "Нажать". A white fill with mix-blend-mode: difference keeps it visible on
 * dark and light sections.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: -100, y: -100 });
  const pos = useRef({ x: -100, y: -100 });
  const primed = useRef(false);
  const hoveringRef = useRef(false);
  const raf = useRef(0);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let last = performance.now();

    function loop(now: number) {
      // Frame-rate independent easing: the trail feels the same at 60 and 144 Hz.
      const dt = Math.min(now - last, 34);
      last = now;
      const target = mouse.current;

      // First move (or re-entry) snaps to the pointer so it never glides in
      // from the previous position.
      if (!primed.current) {
        pos.current = { ...target };
        primed.current = true;
      } else {
        const ease = 1 - Math.pow(1 - LERP, dt / (1000 / 60));
        pos.current.x += (target.x - pos.current.x) * ease;
        pos.current.y += (target.y - pos.current.y) * ease;
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }
      raf.current = requestAnimationFrame(loop);
    }

    function onMove(e: MouseEvent) {
      mouse.current = { x: e.clientX, y: e.clientY };
      setVisible(true);
      const hit = (e.target as Element | null)?.closest?.(INTERACTIVE);
      if (!!hit !== hoveringRef.current) {
        hoveringRef.current = !!hit;
        setHovering(!!hit);
      }
    }

    function onLeave() {
      setVisible(false);
      primed.current = false;
    }

    raf.current = requestAnimationFrame(loop);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden
      className="morph-cursor"
      data-hovering={hovering}
      data-visible={visible}
      style={{ left: 0, top: 0 }}
    >
      <span className="morph-cursor-pill">Нажать</span>
    </div>
  );
}
