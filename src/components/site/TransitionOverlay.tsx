import { clinic } from "@/lib/clinic";

export type OverlayPhase = "idle" | "enter" | "cover" | "exit";

type Props = { phase: OverlayPhase };

/**
 * Full-screen curtain for page transitions. Slides in from the right, holds
 * while the route swaps, then slides out to the left. Purely decorative.
 */
export function TransitionOverlay({ phase }: Props) {
  const visible = phase !== "idle";
  // enter: from right edge → covering; exit: covering → off to the left.
  const translate = phase === "enter" ? "translateX(100%)" : phase === "exit" ? "translateX(-100%)" : "translateX(0%)";

  return (
    <div
      aria-hidden={!visible || phase === "exit"}
      className="transition-curtain fixed inset-0 z-[90] flex items-center justify-center bg-obsidian"
      style={{
        transform: translate,
        transition:
          phase === "enter" || phase === "cover"
            ? `transform ${460}ms cubic-bezier(0.77, 0, 0.175, 1)`
            : `transform ${460}ms cubic-bezier(0.77, 0, 0.175, 1)`,
        pointerEvents: visible && phase !== "exit" ? "auto" : "none",
        visibility: visible ? "visible" : "hidden",
        transitionDelay: phase === "exit" ? "40ms" : "0ms",
      }}
    >
      <span
        className="display text-lg font-semibold tracking-[0.35em] text-steel md:text-2xl"
        style={{ opacity: visible ? 1 : 0, transition: "opacity 300ms ease 120ms" }}
      >
        {clinic.name.split(" ")[0]}
      </span>
    </div>
  );
}
