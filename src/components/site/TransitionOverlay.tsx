export type OverlayPhase = "idle" | "enter" | "cover" | "exit";

type Props = { phase: OverlayPhase };

/**
 * The page transition: a pure black square that grows out of the exact centre
 * of the screen until it covers the viewport, then shrinks back into the centre
 * and fades once the route underneath has swapped. Completely empty by design —
 * no text, icons or spinners. Purely decorative and never focusable; it only
 * accepts pointer events while it is expanding or covering. Motion lives in
 * styles.css so reduced-motion users get a plain fade.
 */
export function TransitionOverlay({ phase }: Props) {
  return <div className="reveal-curtain" data-phase={phase} aria-hidden="true" />;
}
