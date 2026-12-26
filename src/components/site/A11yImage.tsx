import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

import { useA11y } from "./a11y-context";

type Props = {
  src: string;
  alt: string;
  /** Applied to both the photo and its placeholder, so the box keeps its place. */
  className?: string;
  /** Shown when the photo is missing (normal mode only). */
  fallback?: ReactNode;
};

function resolveSrc(src: string): string {
  if (src.startsWith("/") && !src.startsWith("//") && !src.startsWith("/kollagen/")) {
    return `/kollagen${src}`;
  }
  return src;
}

/** A photo that turns into a bordered box with its alt text in accessibility mode. */
export function A11yImage({ src, alt, className, fallback }: Props) {
  const { imagesVisible } = useA11y();
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  const resolvedSrc = resolveSrc(src);

  // SSR renders the <img> before hydration, so a 404 can finish loading before
  // React attaches onError — check the settled element once it mounts.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, [resolvedSrc]);

  const altBox = (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        className,
        "flex items-center justify-center border-2 border-dashed border-hairline p-6",
      )}
    >
      <span className="max-w-xs text-center text-sm leading-relaxed text-steel">{alt}</span>
    </div>
  );

  if (!imagesVisible) return altBox;
  if (failed) return <>{fallback ?? altBox}</>;

  return (
    <img
      ref={ref}
      src={resolvedSrc}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
