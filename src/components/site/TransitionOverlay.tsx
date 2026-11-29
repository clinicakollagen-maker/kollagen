import { clinic } from "@/lib/clinic";

export type OverlayPhase = "idle" | "enter" | "cover" | "exit";

type Props = { phase: OverlayPhase };

/**
 * The "Aether Curtain": a frosted-glass pane that wipes across the viewport.
 * Slides in from the right, holds while the route swaps underneath, then slides
 * out to the left and fades. Purely decorative — never focusable, and it only
 * accepts pointer events while it is on screen. Motion lives in styles.css so
 * the reduced-motion fade can replace the wipe.
 */
export function TransitionOverlay({ phase }: Props) {
  return (
    <div className="aether-curtain" data-phase={phase} aria-hidden="true">
      <div className="aether-curtain-mark flex flex-col items-center gap-5">
        <span className="micro uppercase tracking-[0.45em] text-muted-foreground">Переход</span>
        <span className="display text-[clamp(1.5rem,4vw,2.5rem)] tracking-[0.3em]">
          {clinic.name.split(" ")[0]}
        </span>
        <span className="h-px w-24 bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>
    </div>
  );
}
