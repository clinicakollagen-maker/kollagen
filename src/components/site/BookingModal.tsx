import { useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { allProcedureNames } from "@/lib/clinic";
import {
  createBooking,
  getBookedSlots,
  type Booking,
} from "@/lib/booking";
import { nameError, phoneError } from "@/lib/phone";

import { BookingCalendar } from "./BookingCalendar";
import { BookingSuccess } from "./BookingSuccess";
import { PhoneInput } from "./PhoneInput";

const CONSULTATION = "Консультация косметолога";

type Props = { open: boolean; onOpenChange: (open: boolean) => void; procedure: string };

type Step = "slots" | "details";

/** Formats "YYYY-MM-DD" as a readable Russian date, e.g. "5 декабря". */
function formatHumanDate(dateKeyStr: string): string {
  const d = new Date(dateKeyStr + "T00:00:00");
  return d.toLocaleDateString("ru-RU", { day: "numeric", month: "long" });
}

export function BookingModal({ open, onOpenChange, procedure }: Props) {
  const [step, setStep] = useState<Step>("slots");
  const [booked, setBooked] = useState<Map<string, Booking>>(new Map());
  const [loading, setLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [service, setService] = useState(CONSULTATION);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [touched, setTouched] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [slotTaken, setSlotTaken] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  const refreshBooked = useCallback(async () => {
    setLoading(true);
    try {
      const map = await getBookedSlots();
      setBooked(map);
      setLoadFailed(false);
    } catch {
      setLoadFailed(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open) {
      setService(procedure || CONSULTATION);
      setStep("slots");
      setSelectedDate(null);
      setSelectedTime(null);
      setName("");
      setPhone("");
      setTouched(false);
      setDone(false);
      setSlotTaken(false);
      void refreshBooked();
    }
  }, [open, procedure, refreshBooked]);

  // Periodically re-check availability while the modal is open so bookings
  // made by other visitors appear without reopening the modal.
  useEffect(() => {
    if (!open) return;
    const id = window.setInterval(() => void refreshBooked(), 30_000);
    return () => window.clearInterval(id);
  }, [open, refreshBooked]);

  const errors = { name: nameError(name), phone: phoneError(phone) };
  const canContinue = !!selectedDate && !!selectedTime;

  async function onConfirm() {
    setTouched(true);
    if (!selectedDate || !selectedTime || errors.name || errors.phone) return;
    setSending(true);
    setSlotTaken(false);
    const result = await createBooking({
      date: selectedDate,
      time: selectedTime,
      service,
      clientName: name.trim(),
      clientPhone: phone,
    });
    setSending(false);
    if (result.ok) {
      setDone(true);
      void refreshBooked();
      return;
    }
    if (result.reason === "taken") {
      setSlotTaken(true);
      setSelectedTime(null);
      setStep("slots");
      void refreshBooked();
    } else {
      setLoadFailed(true);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-2xl gap-0 overflow-hidden p-0">
        <div className="border-b border-hairline px-6 pb-6 pt-7 md:px-8">
          <p className="micro flex items-center gap-2 text-steel">Онлайн-запись</p>
          <DialogTitle className="display mt-4 pr-12 text-4xl font-semibold">
            {done ? "Запись подтверждена" : step === "slots" ? "Выберите дату и время" : "Ваши данные"}
          </DialogTitle>
          <DialogDescription className="mt-3 text-sm text-steel">
            {done
              ? "До встречи в клинике!"
              : step === "slots"
                ? "Свободные слоты обновляются в реальном времени."
                : "Остался последний шаг: как к вам обращаться и куда позвонить."}
          </DialogDescription>
        </div>

        <div className="px-6 py-7 md:px-8">
          {done && selectedDate && selectedTime ? (
            <BookingSuccess
              service={service}
              date={formatHumanDate(selectedDate)}
              time={selectedTime}
              onReset={() => {
                setDone(false);
                setStep("slots");
                setSelectedDate(null);
                setSelectedTime(null);
                setName("");
                setPhone("");
                setTouched(false);
              }}
            />
          ) : step === "slots" ? (
            <div className="space-y-5">
              {loadFailed ? (
                <p role="alert" className="text-sm text-destructive">
                  Не удалось загрузить расписание. Проверьте соединение и попробуйте ещё раз.
                </p>
              ) : null}
              {slotTaken ? (
                <p role="alert" className="text-sm text-destructive">
                  Увы, это время только что заняли. Выберите другой слот.
                </p>
              ) : null}

              <div className="space-y-2">
                <label htmlFor="bm-procedure" className="micro text-steel">Процедура</label>
                <select
                  id="bm-procedure"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="field cursor-pointer appearance-none pr-10"
                >
                  <option>{CONSULTATION}</option>
                  {allProcedureNames.map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>
              </div>

              {loading && booked.size === 0 ? (
                <p className="text-sm text-steel">Загружаем расписание…</p>
              ) : (
                <BookingCalendar
                  booked={booked}
                  selectedDate={selectedDate}
                  selectedTime={selectedTime}
                  onSelectDate={(d) => {
                    setSelectedDate(d);
                    // Reset the time if the newly picked day no longer has it.
                    const wasTaken = selectedTime && booked.has(`${d} ${selectedTime}`);
                    const wasPast =
                      selectedTime &&
                      new Date(d + "T" + selectedTime).getTime() <= Date.now();
                    if (wasTaken || wasPast) setSelectedTime(null);
                  }}
                  onSelectTime={setSelectedTime}
                />
              )}

              <Button
                variant="lumen"
                size="lg"
                className="w-full"
                disabled={!canContinue}
                onClick={() => {
                  setSlotTaken(false);
                  setStep("details");
                }}
              >
                Продолжить
              </Button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="slot rounded-2xl px-5 py-4">
                <p className="micro text-steel">Вы записываетесь на</p>
                <p className="num mt-1 text-sm font-semibold">
                  {service} — {selectedDate ? formatHumanDate(selectedDate) : ""},{" "}
                  {selectedTime}
                </p>
                <button
                  type="button"
                  onClick={() => setStep("slots")}
                  className="micro mt-2 cursor-pointer border-b border-steel pb-0.5 text-steel transition-colors hover:text-lumen"
                >
                  Изменить дату или время
                </button>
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

              <Button
                type="button"
                variant="lumen"
                size="lg"
                className="w-full"
                disabled={sending}
                onClick={() => void onConfirm()}
              >
                {sending ? "Отправляем…" : "Подтвердить запись"}
              </Button>
              <p className="text-xs leading-relaxed text-steel">
                Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
