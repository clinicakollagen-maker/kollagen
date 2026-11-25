import { useState } from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { ArrowUpRight, Timer } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatPrice, serviceCategories } from "@/lib/clinic";

import { useBooking } from "./booking-context";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";


export function Services() {
  const { openBooking } = useBooking();
  const [active, setActive] = useState(serviceCategories[0]?.id ?? "injections");

  return (
    <section id="services" className="mt-3 bg-void text-lumen md:mt-6">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          tone="dark"
          label="Прайс-лист"
          title="Услуги и цены"
          aside="Прозрачные цены без скрытых доплат. Итоговая стоимость и план процедур определяются врачом на консультации."
        />

        <TabsPrimitive.Root value={active} onValueChange={setActive} className="mt-12">
          <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:overflow-visible md:px-0">
            <TabsPrimitive.List
              aria-label="Категории услуг"
              className="grid min-w-[640px] gap-1.5 md:min-w-0 md:grid-flow-col md:justify-start"
              style={{ gridTemplateColumns: `repeat(${serviceCategories.length}, minmax(0, 1fr))` }}
            >
              {serviceCategories.map((c) => (
                <TabsPrimitive.Trigger
                  key={c.id}
                  value={c.id}
                  className="flex cursor-pointer items-center rounded-2xl border border-transparent px-5 py-4 text-left text-steel transition-colors duration-200 hover:text-lumen focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=active]:border-lumen data-[state=active]:bg-lumen data-[state=active]:text-lumen-foreground"
                >
                  <span className="text-base font-semibold leading-tight tracking-tight md:text-lg">
                    {c.title}
                  </span>
                </TabsPrimitive.Trigger>
              ))}
            </TabsPrimitive.List>
          </div>

          {serviceCategories.map((c) => (
            <TabsPrimitive.Content key={c.id} value={c.id} className="mt-6 focus-visible:outline-none">
              <ul className="grid gap-3">
                {c.items.map((item, i) => (
                  <li key={item.name}>
                    <Reveal
                      delay={i * 60}
                      className="module grid grid-cols-12 items-center gap-x-6 gap-y-4 rounded-[28px] p-5 hover:[--module-bg:var(--graphite)] md:p-6"
                    >
                      <div className="col-span-12 flex gap-5 md:col-span-6">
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
