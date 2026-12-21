import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { specialists } from "@/lib/clinic";

import { A11yImage } from "./A11yImage";
import { useBooking } from "./booking-context";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function initials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("");
}

function Monogram({ name }: { name: string }) {
  return (
    <div className="flex h-full w-full items-center justify-center bg-graphite">
      <span className="display text-[clamp(3rem,8vw,6rem)] text-steel/40">{initials(name)}</span>
    </div>
  );
}

/** Editorial team cards; every doctor performs the full clinic programme. */
export function Specialists() {
  const { openBooking } = useBooking();

  return (
    <section id="specialists" className="bg-void text-lumen">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          tone="dark"
          label="Команда"
          title="Наши специалисты"
          aside="Врачи-косметологи с профильным медицинским образованием. Оба специалиста выполняют все процедуры клиники — от чистки до инъекций и аппаратных методик."
        />

        <div className="mt-12 grid gap-3 md:grid-cols-2">
          {specialists.map((s, i) => (
            <Reveal
              key={s.id}
              delay={i * 110}
              variant="bento"
              className="module overflow-hidden rounded-[32px]"
            >
              <div className="relative aspect-[3/4] overflow-hidden border-b border-hairline bg-graphite">
                <A11yImage
                  src={s.photo}
                  alt={`${s.name} — ${s.role}`}
                  className="h-full w-full object-cover object-top grayscale"
                  fallback={<Monogram name={s.name} />}
                />
              </div>
              <div className="p-7 md:p-8">
                <p className="micro text-steel">
                  {s.role} · {s.experience}
                </p>
                <h3 className="display mt-3 text-3xl md:text-4xl">{s.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-steel">
                  Выполняет все процедуры клиники: чистки и пилинги, инъекции, контурную пластику и
                  аппаратные методики.
                </p>
                <Button
                  variant="lumen"
                  size="lg"
                  className="mt-6 w-full"
                  onClick={() => openBooking(undefined, undefined, s.id)}
                >
                  Записаться к специалисту
                  <ArrowUpRight />
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
