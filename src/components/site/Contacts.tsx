import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone, Send } from "lucide-react";

import { clinic } from "@/lib/clinic";

import { CallbackForm } from "./CallbackForm";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const messengers = [
  { label: "Написать в Telegram", href: clinic.telegram, icon: Send, primary: true },
  { label: "Написать в WhatsApp", href: clinic.whatsapp, icon: MessageCircle, primary: false },
  { label: "Написать во ВКонтакте", href: clinic.vk, icon: null, primary: false },
];

export function Contacts() {
  return (
    <section id="contacts" className="border-b border-foreground">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading index="03" label="Контакты" title="Как нас найти" />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-0">
          <Reveal className="flex flex-col gap-10 lg:col-span-5 lg:border-r lg:border-foreground lg:pr-12">
            <dl className="space-y-8">
              <div className="flex gap-5">
                <MapPin className="mt-1 h-5 w-5 shrink-0" />
                <div>
                  <dt className="eyebrow text-muted-foreground">Адрес</dt>
                  <dd className="mt-2 font-display text-2xl uppercase tracking-wide">{clinic.address}</dd>
                  <dd className="mt-1 text-sm text-muted-foreground">{clinic.metro}</dd>
                </div>
              </div>
              <div className="flex gap-5">
                <Clock className="mt-1 h-5 w-5 shrink-0" />
                <div>
                  <dt className="eyebrow text-muted-foreground">Часы работы</dt>
                  <dd className="mt-2 font-display text-2xl uppercase tracking-wide">{clinic.hours}</dd>
                </div>
              </div>
              <div className="flex gap-5">
                <Phone className="mt-1 h-5 w-5 shrink-0" />
                <div>
                  <dt className="eyebrow text-muted-foreground">Телефон</dt>
                  <dd className="mt-2">
                    <a href={clinic.phoneHref} className="display text-4xl transition-opacity hover:opacity-60 md:text-5xl">
                      {clinic.phone}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="flex flex-col">
              {messengers.map((m) => (
                <a
                  key={m.label}
                  href={m.href}
                  target="_blank"
                  rel="noreferrer"
                  className={
                    m.primary
                      ? "group -mt-px flex h-16 items-center justify-between border border-foreground bg-primary px-6 text-primary-foreground transition-colors hover:bg-ink-border"
                      : "group -mt-px flex h-16 items-center justify-between border border-foreground px-6 transition-colors hover:bg-primary hover:text-primary-foreground"
                  }
                >
                  <span className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.16em]">
                    {m.icon ? <m.icon className="h-5 w-5" /> : <span className="w-5 text-center font-display text-base">VK</span>}
                    {m.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150} className="flex flex-col gap-0 lg:col-span-7 lg:pl-12">
            <div className="relative h-72 overflow-hidden border border-b-0 border-foreground md:h-80">
              <iframe
                title="Карта: расположение клиники"
                src="https://www.openstreetmap.org/export/embed.html?bbox=37.595%2C55.760%2C37.625%2C55.772&layer=mapnik&marker=55.766%2C37.610"
                className="map-mono h-full w-full"
                loading="lazy"
              />
              <span className="eyebrow absolute left-4 top-4 bg-primary px-3 py-2 text-primary-foreground">
                {clinic.name}
              </span>
            </div>
            <CallbackForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
