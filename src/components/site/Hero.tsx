import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

import heroPortrait from "@/assets/hero-portrait.jpg";
import { Button } from "@/components/ui/button";
import { clinic } from "@/lib/clinic";
import { submitLead } from "@/lib/leads";
import { phoneError } from "@/lib/phone";

import { PhoneInput } from "./PhoneInput";

const badges = ["Лицензия РФ", "Запись online"];

export function Hero() {
  const [phone, setPhone] = useState("");
  const [touched, setTouched] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const error = phoneError(phone);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (error) return;
    setSending(true);
    await submitLead({ source: "hero", phone });
    setSending(false);
    setDone(true);
  }

  return (
    <section className="px-3 pt-3 md:px-6 md:pt-4">
      <div className="mx-auto grid max-w-[1440px] gap-3 lg:grid-cols-12">
        <div className="module relative flex flex-col justify-between overflow-hidden rounded-[32px] p-6 sm:p-8 md:rounded-[36px] md:p-12 lg:col-span-7 lg:min-h-[calc(100svh-7.5rem)]">
          <div aria-hidden className="grille pointer-events-none absolute -right-4 -top-4 h-48 w-48 md:h-72 md:w-72" />

          <div className="relative">
            <div className="flex animate-rise flex-wrap items-center gap-2">
              {badges.map((b) => (
                <span key={b} className="slot micro inline-flex items-center gap-2 rounded-full px-3.5 py-2">
                  <span className="led" />
                  {b}
                </span>
              ))}
            </div>

            <p className="micro mt-10 animate-rise text-steel [animation-delay:60ms]">
              Клиника эстетической медицины · Москва
            </p>

            <h1 className="display mt-5 text-[clamp(2.6rem,6.2vw,6.5rem)]">
              <span className="block animate-rise [animation-delay:120ms]">Эстетическая</span>
              <span className="block animate-rise [animation-delay:200ms]">косметология</span>
              <span className="block animate-rise text-steel [animation-delay:280ms]">нового поколения</span>
            </h1>

            <p className="mt-8 max-w-xl animate-rise text-base leading-relaxed text-steel [animation-delay:400ms] md:text-lg">
              Индивидуальный медицинский подход, сертифицированные препараты и естественный
              результат.
            </p>
          </div>

          <div className="relative mt-12 animate-rise [animation-delay:520ms]">
            {done ? (
              <div role="status" className="slot max-w-xl rounded-[22px] p-6">
                <p className="micro flex items-center gap-2 text-steel">
                  <span className="led" /> Статус: принято
                </p>
                <p className="display mt-3 text-3xl">Заявка принята!</p>
                <p className="mt-2 text-sm text-steel">
                  Мы скоро свяжемся с вами — обычно в течение 10 минут.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="max-w-xl">
                <label htmlFor="hero-phone" className="micro mb-3 flex items-center gap-2">
                  Бесплатная консультация
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <PhoneInput
                    id="hero-phone"
                    value={phone}
                    onValueChange={setPhone}
                    aria-invalid={touched && !!error}
                    className="sm:flex-1"
                  />
                  <Button type="submit" variant="lumen" size="lg" disabled={sending} className="shrink-0">
                    {sending ? "Отправляем…" : "Записаться на консультацию"}
                    <ArrowRight />
                  </Button>
                </div>
                <p className="mt-3 text-xs text-steel">
                  {touched && error ? (
                    <span className="text-destructive">{error}</span>
                  ) : (
                    "Перезвоним в течение 10 минут"
                  )}
                </p>
              </form>
            )}

            <div className="micro mt-10 flex items-center justify-between gap-4 border-t border-hairline pt-5 text-steel">
              <span>Clinical grade • 100% sterile</span>
              <span className="num hidden sm:inline">AE—01</span>
            </div>
          </div>
        </div>

        <div className="module relative min-h-[460px] overflow-hidden rounded-[32px] md:rounded-[36px] lg:col-span-5">
          <div className="absolute inset-2 overflow-hidden rounded-[26px] md:rounded-[30px]">
            <img
              src={heroPortrait}
              alt="Чёрно-белый портрет девушки с ухоженной кожей"
              className="absolute inset-0 h-full w-full animate-in fade-in object-cover object-[30%_center] grayscale duration-1000"
            />
            <div className="absolute left-3 top-3">
              <span className="slot micro inline-flex items-center gap-2 rounded-full px-3.5 py-2">
                <span className="led" />
                Естественность — наш стандарт
              </span>
            </div>
            <div className="module absolute inset-x-3 bottom-3 flex items-center justify-between gap-4 rounded-[20px] px-5 py-4 backdrop-blur-md [--module-bg:color-mix(in_oklab,var(--obsidian)_80%,transparent)]">
              <span className="micro text-steel">Москва</span>
              <span className="num text-right text-xs text-lumen">{clinic.hours}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
