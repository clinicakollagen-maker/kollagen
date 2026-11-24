import * as TabsPrimitive from "@radix-ui/react-tabs";
import { ArrowUpRight } from "lucide-react";

import { formatPrice, serviceCategories } from "@/lib/clinic";

import { useBooking } from "./booking-context";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Services() {
  const { openBooking } = useBooking();

  return (
    <section id="services" className="border-b border-foreground">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          index="01"
          label="Прайс-лист"
          title="Услуги и цены"
          aside="Прозрачные цены без скрытых доплат. Итоговая стоимость и план процедур определяются врачом на консультации."
        />

        <TabsPrimitive.Root defaultValue={serviceCategories[0]?.id ?? "injections"} className="mt-12">
          <TabsPrimitive.List
            aria-label="Категории услуг"
            className="-mx-5 flex overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-4 md:px-0"
          >
            {serviceCategories.map((c, i) => (
              <TabsPrimitive.Trigger
                key={c.id}
                value={c.id}
                className="group flex min-w-[220px] cursor-pointer flex-col items-start gap-6 border border-foreground bg-background p-5 text-left transition-colors duration-300 -ml-px first:ml-0 hover:bg-muted data-[state=active]:bg-primary data-[state=active]:text-primary-foreground md:min-w-0"
              >
                <span className="eyebrow opacity-60">0{i + 1}</span>
                <span className="font-display text-lg font-medium uppercase leading-tight tracking-wide md:text-xl">
                  {c.title}
                </span>
              </TabsPrimitive.Trigger>
            ))}
          </TabsPrimitive.List>

          {serviceCategories.map((c) => (
            <TabsPrimitive.Content key={c.id} value={c.id} className="mt-10 focus-visible:outline-none">
              <div className="eyebrow hidden grid-cols-12 gap-6 border-b border-foreground pb-4 text-muted-foreground md:grid">
                <span className="col-span-6">Процедура</span>
                <span className="col-span-2">Время</span>
                <span className="col-span-2">Стоимость</span>
                <span className="col-span-2" />
              </div>
              <ul>
                {c.items.map((item, i) => (
                  <li key={item.name}>
                    <Reveal
                      delay={i * 60}
                      className="group grid grid-cols-12 items-center gap-x-6 gap-y-3 border-b border-border py-6 transition-colors duration-300 hover:bg-muted md:px-4 md:py-7"
                    >
                      <div className="col-span-12 md:col-span-6">
                        <h3 className="font-display text-2xl font-medium uppercase tracking-wide md:text-[1.7rem]">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                      </div>
                      <p className="col-span-4 text-sm text-muted-foreground md:col-span-2">
                        {item.duration}
                      </p>
                      <p className="col-span-8 text-right font-display text-xl font-medium md:col-span-2 md:text-left md:text-2xl">
                        {formatPrice(item)}
                      </p>
                      <div className="col-span-12 md:col-span-2 md:text-right">
                        <button
                          type="button"
                          onClick={() => openBooking(item.name)}
                          className="eyebrow inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-foreground px-4 py-3 transition-colors duration-300 hover:bg-primary hover:text-primary-foreground md:w-auto"
                        >
                          Записаться
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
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
