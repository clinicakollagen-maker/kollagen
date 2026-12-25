import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { clinic } from "@/lib/clinic";
import { submitLead } from "@/lib/leads";
import { nameError, phoneError } from "@/lib/phone";
import { cn } from "@/lib/utils";

import { PhoneInput } from "./PhoneInput";
import { SuccessState } from "./SuccessState";

const methods = ["Звонок", "MAX", "WhatsApp"] as const;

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
    // MAX has no prefill URL, so the chat opens right here, inside the gesture.
    if (method === "MAX") {
      window.open(clinic.maxLink, "_blank", "noopener,noreferrer");
    }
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
    <div className="module rounded-[32px] p-6 md:p-10">
      {done ? (
        <SuccessState onReset={reset} />
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="micro flex items-center gap-2 text-steel"> Обратная связь</p>
              <h3 className="display mt-4 text-4xl md:text-5xl">Перезвоним вам</h3>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="cb-name" className="micro text-steel">
                Имя
              </label>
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
              <label htmlFor="cb-phone" className="micro text-steel">
                Телефон
              </label>
              <PhoneInput
                id="cb-phone"
                value={phone}
                onValueChange={(v) => setPhone(v)}
                onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                aria-invalid={!!showPhone}
              />
              {showPhone ? <p className="text-xs text-destructive">{errors.phone}</p> : null}
            </div>
          </div>

          <fieldset className="space-y-2">
            <legend className="micro mb-2 text-steel">Как удобнее связаться</legend>
            <div className="slot grid grid-cols-3 gap-1 rounded-2xl p-1">
              {methods.map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={method === m}
                  onClick={() => setMethod(m)}
                  className={cn(
                    "h-11 cursor-pointer rounded-xl text-sm font-semibold transition-colors",
                    method === m ? "lumen" : "text-steel hover:text-lumen",
                  )}
                >
                  {m}
                </button>
              ))}
            </div>
          </fieldset>

          <Button type="submit" variant="lumen" size="lg" className="w-full" disabled={sending}>
            {sending ? "Отправляем…" : "Жду звонка"}
          </Button>
        </form>
      )}
    </div>
  );
}
