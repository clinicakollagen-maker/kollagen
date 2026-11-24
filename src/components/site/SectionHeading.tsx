import type { ReactNode } from "react";

import { Reveal } from "./Reveal";

type Props = { index: string; label: string; title: ReactNode; aside?: ReactNode };

export function SectionHeading({ index, label, title, aside }: Props) {
  return (
    <div className="grid gap-8 border-b border-foreground pb-10 md:grid-cols-12 md:items-end md:pb-14">
      <Reveal className="md:col-span-8">
        <p className="eyebrow mb-6 flex items-center gap-3 text-muted-foreground">
          <span className="text-foreground">{index}</span>
          <span className="h-px w-10 bg-foreground" />
          {label}
        </p>
        <h2 className="display text-[clamp(2.75rem,8vw,7.5rem)]">{title}</h2>
      </Reveal>
      {aside ? (
        <Reveal delay={150} className="text-sm leading-relaxed text-muted-foreground md:col-span-4">
          {aside}
        </Reveal>
      ) : null}
    </div>
  );
}
