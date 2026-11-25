import { useEffect, useRef, useState } from "react";

const INTERACTIVE = "button, a, [role='button'], [data-cursor='press']";

/**
 * Desktop-only trailing dot cursor. A small black dot follows the mouse with a
 * lerp "spring"; over any clickable element it morphs into a black pill that
 * reads "Нажать". The system cursor stays visible for text fields and forms.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: -100, y: -100 });
  const pos = useRef({ x: -100, y: -100 });
  const hoveringRef = useRef(false);
  const raf = useRef(0);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    function loop() {
      pos.current.x += (mouse.current.x - pos.current.x) * 0.18;
      pos.current.y += (mouse.current.y - pos.current.y) * 0.18;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }
      raf.current = requestAnimationFrame(loop);
    }

    function onMove(e: MouseEvent) {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (pos.current.x < 0) pos.current = { ...mouse.current };
      setVisible(true);
      const hit = (e.target as Element | null)?.closest?.(INTERACTIVE);
      if (!!hit !== hoveringRef.current) {
        hoveringRef.current = !!hit;
        setHovering(!!hit);
      }
    }

    function onLeave() {
      setVisible(false);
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
