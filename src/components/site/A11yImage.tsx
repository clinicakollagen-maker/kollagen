import { cn } from "@/lib/utils";

import { useA11y } from "./a11y-context";

type Props = {
  src: string;
  alt: string;
  /** Applied to both the photo and its placeholder, so the box keeps its place. */
  className?: string;
};

/** A photo that turns into a bordered box with its alt text in accessibility mode. */
export function A11yImage({ src, alt, className }: Props) {
  const { imagesVisible } = useA11y();

  if (imagesVisible) return <img src={src} alt={alt} className={className} />;

  return (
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
}
