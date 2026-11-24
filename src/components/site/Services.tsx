import { useState } from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { ArrowUpRight, Timer } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatPrice, serviceCategories } from "@/lib/clinic";

import { useBooking } from "./booking-context";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const pad = (n: number) => String(n).padStart(2, "0");

export function Services() {
  const { openBooking } = useBooking();
  const [active, setActive] = useState(serviceCategories[0]?.id ?? "injections");
  const count = serviceCategories.length;
  const activeIndex = Math.max(0, serviceCategories.findIndex((c) => c.id === active));

  return (
    <section id="services" className="mt-3 bg-void text-lumen md:mt-6">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          tone="dark"
          index="01"
          label="Прайс-лист"
          title="Услуги и цены"
          aside="Прозрачные цены без скрытых доплат. Итоговая стоимость и план процедур определяются врачом на консультации."
        />

        <TabsPrimitive.Root value={active} onValueChange={setActive} className="mt-12">
          <div className="-mx-5 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
            <TabsPrimitive.List
              aria-label="Категории услуг"
              className="slot relative grid min-w-[760px] rounded-[24px] p-1.5"
              style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
            >
              <span
                aria-hidden
                className="lumen pointer-events-none absolute bottom-1.5 left-1.5 top-1.5 rounded-[18px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  width: `calc((100% - 12px) / ${count})`,
                  transform: `translateX(${activeIndex * 100}%)`,
                }}
              />
              {serviceCategories.map((c, i) => (
                <TabsPrimitive.Trigger
                  key={c.id}
                  value={c.id}
                  className="relative z-10 flex cursor-pointer flex-col items-start gap-6 rounded-[18px] px-5 py-4 text-left text-steel transition-colors duration-300 hover:text-lumen focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=active]:text-lumen-foreground"
                >
                  <span className="micro flex w-full items-center justify-between">
                    <span>
                      {pad(i + 1)} / {pad(count)}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-current opacity-60" />
                  </span>
                  <span className="text-base font-semibold leading-tight tracking-tight md:text-lg">
                    {c.title}
                  </span>
                </TabsPrimitive.Trigger>
              ))}
            </TabsPrimitive.List>
          </div>

          {serviceCategories.map((c, ci) => (
            <TabsPrimitive.Content key={c.id} value={c.id} className="mt-6 focus-visible:outline-none">
              <ul className="grid gap-3">
                {c.items.map((item, i) => (
                  <li key={item.name}>
                    <Reveal
                      delay={i * 60}
                      className="module grid grid-cols-12 items-center gap-x-6 gap-y-4 rounded-[28px] p-5 hover:[--module-bg:var(--graphite)] md:p-6"
                    >
                      <div className="col-span-12 flex gap-5 md:col-span-6">
                        <span className="num hidden pt-1.5 text-xs text-steel sm:block">
                          {pad(ci + 1)}.{pad(i + 1)}
                        </span>
                        <div>
                          <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{item.name}</h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-steel">{item.description}</p>
                        </div>
                      </div>
                      <div className="col-span-5 md:col-span-2">
                        <span className="slot micro inline-flex items-center gap-2 rounded-full px-3 py-2 text-steel">
                          <Timer className="h-3.5 w-3.5" />
                          {item.duration}
                        </span>
                      </div>
                      <p className="num col-span-7 text-right text-xl font-medium md:col-span-2 md:text-2xl">
                        {formatPrice(item)}
                      </p>
                      <div className="col-span-12 md:col-span-2 md:flex md:justify-end">
                        <Button
                          variant="lumen"
                          className="w-full md:w-auto"
                          onClick={() => openBooking(item.name)}
                        >
                          Записаться
                          <ArrowUpRight />
                        </Button>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </TabsPrimitive.Content>
          ))}
        </TabsPrimitive.Root>
      </div>
    </section>
  );
}
