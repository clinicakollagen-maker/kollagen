import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

import heroPortrait from "@/assets/hero-portrait.jpg";
import { Button } from "@/components/ui/button";
import { submitLead } from "@/lib/leads";
import { phoneError } from "@/lib/phone";

import { PhoneInput } from "./PhoneInput";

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
    <section className="border-b border-foreground">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-12">
        <div className="flex flex-col justify-between px-5 pb-12 pt-10 md:px-10 md:pb-16 md:pt-16 lg:col-span-7 lg:border-r lg:border-foreground">
          <div>
            <p className="eyebrow flex animate-rise items-center gap-3 text-muted-foreground">
              <span className="h-px w-10 bg-foreground" />
              Клиника эстетической медицины · Москва
            </p>

            <h1 className="display mt-8 text-[clamp(2.9rem,7.6vw,8.25rem)]">
              <span className="block animate-rise [animation-delay:80ms]">Эстетическая</span>
              <span className="block animate-rise [animation-delay:180ms]">косметология</span>
              <span className="block animate-rise text-muted-foreground [animation-delay:280ms]">
                нового поколения
              </span>
            </h1>

            <p className="mt-8 max-w-xl animate-rise text-base leading-relaxed text-muted-foreground [animation-delay:400ms] md:text-lg">
              Индивидуальный медицинский подход, сертифицированные препараты и естественный
              результат.
            </p>
          </div>

          <div className="mt-12 max-w-xl animate-rise [animation-delay:520ms]">
            {done ? (
              <div role="status" className="border border-foreground bg-muted p-6">
                <p className="display text-2xl">Заявка принята!</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Мы скоро свяжемся с вами — обычно в течение 10 минут.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <label htmlFor="hero-phone" className="eyebrow mb-3 block">
                  Бесплатная консультация
                </label>
                <div className="flex flex-col sm:flex-row">
                  <PhoneInput
                    id="hero-phone"
                    value={phone}
                    onValueChange={setPhone}
                    aria-invalid={touched && !!error}
                    className="sm:border-r-0"
                  />
                  <Button
                    type="submit"
                    variant="editorial"
                    size="lg"
                    disabled={sending}
                    className="shrink-0"
                  >
                    {sending ? "Отправляем…" : "Записаться на консультацию"}
                    <ArrowRight />
                  </Button>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  {touched && error ? (
                    <span className="text-destructive">{error}</span>
                  ) : (
                    "Перезвоним в течение 10 минут"
                  )}
                </p>
              </form>
            )}
          </div>
        </div>

        <div className="relative min-h-[420px] overflow-hidden border-t border-foreground bg-muted lg:col-span-5 lg:min-h-[calc(100svh-5rem)] lg:border-t-0">
          <img
            src={heroPortrait}
            alt="Чёрно-белый портрет девушки с ухоженной кожей"
            className="absolute inset-0 h-full w-full animate-in fade-in object-cover object-[30%_center] grayscale duration-1000"
          />
          <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between border-t border-foreground bg-background px-5 py-4 md:px-8">
            <span className="eyebrow">Естественность — наш стандарт</span>
            <span className="eyebrow text-muted-foreground">Москва</span>
          </div>
        </div>
      </div>
    </section>
  );
}
