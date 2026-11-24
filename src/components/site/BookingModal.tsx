import { useEffect, useState, type FormEvent } from "react";
import { ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { allProcedureNames } from "@/lib/clinic";
import { submitLead } from "@/lib/leads";
import { nameError, phoneError } from "@/lib/phone";

import { PhoneInput } from "./PhoneInput";
import { SuccessState } from "./SuccessState";

const CONSULTATION = "Консультация косметолога";

type Props = { open: boolean; onOpenChange: (open: boolean) => void; procedure: string };

export function BookingModal({ open, onOpenChange, procedure }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selected, setSelected] = useState(CONSULTATION);
  const [touched, setTouched] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (open) {
      setSelected(procedure || CONSULTATION);
      setDone(false);
      setTouched(false);
    }
  }, [open, procedure]);

  const errors = { name: nameError(name), phone: phoneError(phone) };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (errors.name || errors.phone) return;
    setSending(true);
    await submitLead({ source: "booking", name, phone, procedure: selected });
    setSending(false);
    setDone(true);
    setName("");
    setPhone("");
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-lg gap-0 overflow-hidden p-0">
        <div className="border-b border-hairline px-6 pb-6 pt-7 md:px-8">
          <p className="micro flex items-center gap-2 text-steel">
            <span className="led" /> Онлайн-запись
          </p>
          <DialogTitle className="display mt-4 pr-12 text-4xl font-semibold">Запись на приём</DialogTitle>
          <DialogDescription className="mt-3 text-sm text-steel">
            Администратор перезвонит, чтобы подобрать удобное время.
          </DialogDescription>
        </div>

        <div className="px-6 py-7 md:px-8">
          {done ? (
            <SuccessState />
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="bm-procedure" className="micro text-steel">Процедура</label>
                <div className="relative">
                  <select
                    id="bm-procedure"
                    value={selected}
                    onChange={(e) => setSelected(e.target.value)}
                    className="field cursor-pointer appearance-none pr-10"
                  >
                    <option>{CONSULTATION}</option>
                    {allProcedureNames.map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-steel" />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="bm-name" className="micro text-steel">Имя</label>
                <input
                  id="bm-name"
                  className="field"
                  placeholder="Как к вам обращаться"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={touched && !!errors.name}
                />
                {touched && errors.name ? <p className="text-xs text-destructive">{errors.name}</p> : null}
              </div>

              <div className="space-y-2">
                <label htmlFor="bm-phone" className="micro text-steel">Телефон</label>
                <PhoneInput
                  id="bm-phone"
                  value={phone}
                  onValueChange={setPhone}
                  aria-invalid={touched && !!errors.phone}
                />
                {touched && errors.phone ? <p className="text-xs text-destructive">{errors.phone}</p> : null}
              </div>

              <Button type="submit" variant="lumen" size="lg" className="w-full" disabled={sending}>
                {sending ? "Отправляем…" : "Записаться"}
              </Button>
              <p className="text-xs leading-relaxed text-steel">
                Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.
              </p>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
