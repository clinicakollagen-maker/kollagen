import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { clinic } from "@/lib/clinic";
import { cn } from "@/lib/utils";

import { CallbackForm } from "./CallbackForm";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const messengers = [
  {
    label: "Написать в WhatsApp",
    href: clinic.whatsapp,
    icon: MessageCircle,
    short: "",
    primary: true,
  },
  { label: "Написать в MAX", href: clinic.maxLink, icon: null, short: "MAX", primary: false },
  { label: "Написать на почту", href: clinic.emailHref, icon: Mail, short: "", primary: false },
];

export function Contacts() {
  return (
    <section id="contacts">
      <div className="mx-auto max-w-[1440px] px-5 pb-20 md:px-10 md:pb-28">
        <SectionHeading label="Контакты" title="Как нас найти" />

        <div className="mt-12 grid gap-3 lg:grid-cols-12">
          <Reveal className="module flex flex-col justify-between gap-8 rounded-[32px] p-6 md:p-8 lg:col-span-5">
            <div className="micro flex items-center justify-between text-steel">
              <span className="flex items-center gap-2"> На связи</span>
            </div>

            <dl className="space-y-3">
              <div className="slot rounded-[22px] p-5">
                <dt className="micro flex items-center gap-2 text-steel">
                  <MapPin className="h-3.5 w-3.5" /> Адрес
                </dt>
                <dd className="mt-3 text-lg font-semibold tracking-tight">{clinic.address}</dd>
              </div>
              <div className="slot rounded-[22px] p-5">
                <dt className="micro flex items-center gap-2 text-steel">
                  <Clock className="h-3.5 w-3.5" /> Часы работы
                </dt>
                <dd className="num mt-3 text-base md:text-lg">{clinic.hours}</dd>
              </div>
              <div className="slot rounded-[22px] p-5">
                <dt className="micro flex items-center gap-2 text-steel">
                  <Phone className="h-3.5 w-3.5" /> Телефон
                </dt>
                <dd className="mt-3">
                  <a
                    href={clinic.phoneHref}
                    className="num text-2xl font-medium transition-opacity hover:opacity-70 md:text-3xl"
                  >
                    {clinic.phone}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="flex flex-col gap-2">
              {messengers.map((m) => (
                <a
                  key={m.label}
                  href={m.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "group flex h-14 items-center justify-between rounded-full px-6 text-sm font-semibold transition-colors",
                    m.primary ? "lumen" : "slot text-lumen/85 hover:text-lumen",
                  )}
                >
                  <span className="flex items-center gap-3">
                    {m.icon ? (
                      <m.icon className="h-4 w-4" />
                    ) : (
                      <span className="num w-4 text-center text-[10px] font-bold">{m.short}</span>
                    )}
                    {m.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150} className="flex flex-col gap-3 lg:col-span-7">
            <div className="module relative h-72 overflow-hidden rounded-[32px] p-2 md:h-80">
              <iframe
                title="Карта: расположение клиники"
                src="https://www.openstreetmap.org/export/embed.html?bbox=135.089%2C48.476%2C135.109%2C48.489&layer=mapnik&marker=48.4826%2C135.0992"
                className="map-mono h-full w-full rounded-[24px]"
                loading="lazy"
              />
              <span className="module micro absolute left-5 top-5 rounded-2xl px-3.5 py-2">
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
