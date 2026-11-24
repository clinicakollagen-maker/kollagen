import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { submitLead } from "@/lib/leads";
import { nameError, phoneError } from "@/lib/phone";
import { cn } from "@/lib/utils";

import { PhoneInput } from "./PhoneInput";
import { SuccessState } from "./SuccessState";

const methods = ["Звонок", "Telegram", "WhatsApp"] as const;

export function CallbackForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [method, setMethod] = useState<(typeof methods)[number]>("Звонок");
  const [touched, setTouched] = useState({ name: false, phone: false });
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const errors = { name: nameError(name), phone: phoneError(phone) };
  const showName = touched.name && errors.name;
  const showPhone = touched.phone && errors.phone;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched({ name: true, phone: true });
    if (errors.name || errors.phone) return;
    setSending(true);
    await submitLead({ source: "callback", name, phone, contactMethod: method });
    setSending(false);
    setDone(true);
  }

  function reset() {
    setName("");
    setPhone("");
    setTouched({ name: false, phone: false });
    setDone(false);
  }

  return (
    <div className="border border-foreground bg-background p-6 md:p-10">
      {done ? (
        <SuccessState onReset={reset} />
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-6">
          <div>
            <p className="eyebrow text-muted-foreground">Обратная связь</p>
            <h3 className="display mt-3 text-4xl md:text-5xl">Перезвоним вам</h3>
          </div>

          <div className="space-y-2">
            <label htmlFor="cb-name" className="eyebrow">Имя</label>
            <input
              id="cb-name"
              className="field"
              placeholder="Анна"
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setTouched((t) => ({ ...t, name: true }));
              }}
              aria-invalid={!!showName}
            />
            {showName ? <p className="text-xs text-destructive">{errors.name}</p> : null}
          </div>

          <div className="space-y-2">
            <label htmlFor="cb-phone" className="eyebrow">Телефон</label>
            <PhoneInput
              id="cb-phone"
              value={phone}
              onValueChange={(v) => setPhone(v)}
              onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
              aria-invalid={!!showPhone}
            />
            {showPhone ? <p className="text-xs text-destructive">{errors.phone}</p> : null}
          </div>

          <fieldset className="space-y-2">
            <legend className="eyebrow mb-2">Как удобнее связаться</legend>
            <div className="grid grid-cols-3">
              {methods.map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={method === m}
                  onClick={() => setMethod(m)}
                  className={cn(
                    "-ml-px h-12 cursor-pointer border border-foreground text-xs font-semibold uppercase tracking-[0.12em] transition-colors first:ml-0",
                    method === m ? "bg-primary text-primary-foreground" : "bg-background hover:bg-muted",
                  )}
                >
                  {m}
                </button>
              ))}
            </div>
          </fieldset>

          <Button type="submit" variant="editorial" size="lg" className="w-full" disabled={sending}>
            {sending ? "Отправляем…" : "Жду звонка"}
          </Button>
        </form>
      )}
    </div>
  );
}
