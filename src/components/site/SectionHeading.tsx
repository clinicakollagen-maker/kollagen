import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

type Props = {
  index: string;
  total?: string;
  label: string;
  title: ReactNode;
  aside?: ReactNode;
  /** "dark" for headings placed on deep black sections */
  tone?: "light" | "dark";
};

export function SectionHeading({ index, total = "03", label, title, aside, tone = "light" }: Props) {
  const muted = tone === "dark" ? "text-steel" : "text-muted-foreground";

  return (
    <div>
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-8">
          <p className={cn("micro mb-6 flex items-center gap-3", muted)}>
            {tone === "dark" ? <span className="led" /> : <span className="h-1.5 w-1.5 rounded-full bg-foreground" />}
            <span className={tone === "dark" ? "text-lumen" : "text-foreground"}>
              {index} / {total}
            </span>
            <span className="h-px w-8 bg-current opacity-40" />
            {label}
          </p>
          <h2 className="display text-[clamp(2.5rem,6.5vw,6rem)]">{title}</h2>
        </Reveal>
        {aside ? (
          <Reveal delay={150} className={cn("text-sm leading-relaxed md:col-span-4", muted)}>
            {aside}
          </Reveal>
        ) : null}
      </div>
      <div aria-hidden className={cn("micro mt-10 flex items-center gap-4", muted)}>
        <span>0</span>
        <span className="h-px flex-1 bg-current opacity-25" />
        <span>50</span>
        <span className="h-px flex-1 bg-current opacity-25" />
        <span>100</span>
      </div>
    </div>
  );
}
