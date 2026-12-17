import { useCallback, useEffect, useState } from "react";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { createBooking, getBookedSlots, type Booking } from "@/lib/booking";
import { consultationName, formatDuration, serviceCategories } from "@/lib/clinic";
import { nameError, phoneError } from "@/lib/phone";
import { formatLongDate, parseDateKey, weekdayFull } from "@/lib/schedule";
import { cn } from "@/lib/utils";

import { BookingCalendar } from "./BookingCalendar";
import { BookingSuccess } from "./BookingSuccess";
import { PhoneInput } from "./PhoneInput";

const CONSULTATION = consultationName;

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  procedure: string;
  initialPhone?: string;
};

type Step = "service" | "schedule" | "details";

const STEP_COPY: Record<Step, { title: string; description: string }> = {
  service: {
    title: "Выберите процедуру",
    description: "Подберём специалиста под вашу задачу — цену и длительность уточним на приёме.",
  },
  schedule: {
    title: "Выберите дату и время",
    description: "Свободные слоты обновляются в реальном времени.",
  },
  details: {
    title: "Ваши данные",
    description: "Остался последний шаг: как к вам обращаться и куда позвонить.",
  },
};

export function BookingModal({ open, onOpenChange, procedure, initialPhone = "" }: Props) {
  const [step, setStep] = useState<Step>("service");
  const [booked, setBooked] = useState<Map<string, Booking>>(new Map());
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [service, setService] = useState(CONSULTATION);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [touched, setTouched] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [slotTaken, setSlotTaken] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  const refreshBooked = useCallback(async () => {
    setLoading(true);
    try {
      const map = await getBookedSlots();
      setBooked(map);
      setLoadFailed(false);
      setLoaded(true);
    } catch {
      setLoadFailed(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    setStep("service");
    setService(procedure || CONSULTATION);
    setSelectedDate(null);
    setSelectedTime(null);
    setName("");
    setPhone(initialPhone);
    setComment("");
    setTouched(false);
    setDone(false);
    setSlotTaken(false);
    setSaveFailed(false);
    setLoaded(false);
    void refreshBooked();
  }, [open, procedure, initialPhone, refreshBooked]);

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
    setSaveFailed(false);
    let result: Awaited<ReturnType<typeof createBooking>>;
    try {
      result = await createBooking({
        date: selectedDate,
        time: selectedTime,
        service,
        dayOfWeek: weekdayFull(parseDateKey(selectedDate)),
        clientName: name.trim(),
        clientPhone: phone,
        comment: comment.trim(),
      });
    } catch {
      result = { ok: false, reason: "error" };
    }
    setSending(false);
    if (result.ok) {
      setDone(true);
      void refreshBooked();
      return;
    }
    if (result.reason === "taken") {
      setSlotTaken(true);
      setSelectedTime(null);
      setStep("schedule");
      void refreshBooked();
    } else {
      setSaveFailed(true);
    }
  }

  const stepIndex = step === "service" ? 1 : step === "schedule" ? 2 : 3;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-2xl gap-0 overflow-hidden p-0 backdrop-blur-2xl [--module-bg:color-mix(in_oklab,var(--obsidian)_90%,transparent)]">
        <div className="min-w-0 border-b border-hairline px-6 pb-6 pt-7 md:px-8">
          <div className="flex items-center justify-between gap-4 pr-12">
            <p className="micro text-steel">{done ? "Подтверждение" : `Шаг ${stepIndex} из 3`}</p>
            {done ? null : (
              <span className="flex gap-1.5" aria-hidden="true">
                {[1, 2, 3].map((n) => (
                  <span
                    key={n}
                    className={cn(
                      "h-1 w-6 rounded-full transition-colors",
                      n <= stepIndex ? "bg-lumen" : "bg-lumen/15",
                    )}
                  />
                ))}
              </span>
            )}
          </div>
          <DialogTitle className="display mt-4 pr-12 text-3xl md:text-4xl">
            {done ? "Заявка успешно отправлена" : STEP_COPY[step].title}
          </DialogTitle>
          <DialogDescription className="mt-3 text-sm text-steel">
            {done ? "До встречи в клинике!" : STEP_COPY[step].description}
          </DialogDescription>
        </div>

        <div className="min-w-0 px-6 py-7 md:px-8">
          {done && selectedDate && selectedTime ? (
            <BookingSuccess
              service={service}
              date={formatLongDate(selectedDate)}
              dayOfWeek={weekdayFull(parseDateKey(selectedDate))}
              time={selectedTime}
              clientName={name.trim()}
              onDone={() => onOpenChange(false)}
            />
          ) : step === "service" ? (
            <div className="space-y-6">
              <div className="max-h-[46vh] space-y-5 overflow-y-auto pr-1">
                <ServiceOption
                  title={CONSULTATION}
                  note="30 мин"
                  active={service === CONSULTATION}
                  onSelect={() => setService(CONSULTATION)}
                />
                {serviceCategories.map((category) => (
                  <div key={category.id}>
                    <p className="micro text-steel">{category.title}</p>
                    <div className="mt-2 space-y-1.5">
                      {category.items
                        .filter((item) => item.name !== CONSULTATION)
                        .map((item) => (
                          <ServiceOption
                            key={item.name}
                            title={item.name}
                            note={formatDuration(item)}
                            active={service === item.name}
                            onSelect={() => setService(item.name)}
                          />
                        ))}
                    </div>
                  </div>
                ))}
              </div>
              <Button
                variant="lumen"
                size="lg"
                className="w-full"
                onClick={() => setStep("schedule")}
              >
                Выбрать дату и время
              </Button>
            </div>
          ) : step === "schedule" ? (
            <div className="space-y-6">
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

              {loading && !loaded && !loadFailed ? (
                <p className="text-sm text-steel">Загружаем расписание…</p>
              ) : (
                <div className="max-h-[52vh] overflow-y-auto pr-1">
                  <BookingCalendar
                    booked={booked}
                    selectedDate={selectedDate}
                    selectedTime={selectedTime}
                    onSelectDate={(date) => {
                      setSelectedDate(date);
                      // Drop the time if the newly picked day no longer has it.
                      const wasTaken = selectedTime && booked.has(`${date} ${selectedTime}`);
                      const wasPast =
                        selectedTime && new Date(`${date}T${selectedTime}`).getTime() <= Date.now();
                      if (wasTaken || wasPast) setSelectedTime(null);
                    }}
                    onSelectTime={setSelectedTime}
                  />
                </div>
              )}

              <div className="flex flex-col gap-2 sm:flex-row">
                <Button
                  variant="slot"
                  size="lg"
                  className="sm:w-auto"
                  onClick={() => setStep("service")}
                >
                  Назад
                </Button>
                <Button
                  variant="lumen"
                  size="lg"
                  className="flex-1"
                  disabled={!canContinue}
                  onClick={() => {
                    setSlotTaken(false);
                    setStep("details");
                  }}
                >
                  Продолжить
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {saveFailed ? (
                <p role="alert" className="text-sm text-destructive">
                  Не удалось сохранить запись. Проверьте соединение и попробуйте ещё раз.
                </p>
              ) : null}
              <div className="slot rounded-2xl px-5 py-4">
                <p className="micro text-steel">Вы записываетесь на</p>
                <p className="num mt-1 text-sm font-semibold">
                  {service} — {selectedDate ? formatLongDate(selectedDate) : ""}, {selectedTime}
                </p>
                <button
                  type="button"
                  onClick={() => setStep("schedule")}
                  className="micro mt-2 cursor-pointer border-b border-steel pb-0.5 text-steel transition-colors hover:text-lumen"
                >
                  Изменить дату или время
                </button>
              </div>

              <div className="space-y-2">
                <label htmlFor="bm-name" className="micro text-steel">
                  Имя
                </label>
                <input
                  id="bm-name"
                  className="field"
                  placeholder="Как к вам обращаться"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={touched && !!errors.name}
                />
                {touched && errors.name ? (
                  <p className="text-xs text-destructive">{errors.name}</p>
                ) : null}
              </div>

              <div className="space-y-2">
                <label htmlFor="bm-phone" className="micro text-steel">
                  Телефон
                </label>
                <PhoneInput
                  id="bm-phone"
                  value={phone}
                  onValueChange={setPhone}
                  aria-invalid={touched && !!errors.phone}
                />
                {touched && errors.phone ? (
                  <p className="text-xs text-destructive">{errors.phone}</p>
                ) : null}
              </div>

              <div className="space-y-2">
                <label htmlFor="bm-comment" className="micro text-steel">
                  Комментарий <span className="opacity-60">· необязательно</span>
                </label>
                <textarea
                  id="bm-comment"
                  className="field h-24 resize-none py-3"
                  placeholder="Пожелания, вопросы, особенности кожи"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  maxLength={500}
                />
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <Button
                  variant="slot"
                  size="lg"
                  className="sm:w-auto"
                  disabled={sending}
                  onClick={() => setStep("schedule")}
                >
                  Назад
                </Button>
                <Button
                  type="button"
                  variant="lumen"
                  size="lg"
                  className="flex-1"
                  disabled={sending}
                  onClick={() => void onConfirm()}
                >
                  {sending ? "Отправляем…" : "Подтвердить запись"}
                </Button>
              </div>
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

function ServiceOption({
  title,
  note,
  active,
  onSelect,
}: {
  title: string;
  note: string;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onSelect}
      className={cn(
        "flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl px-4 py-3 text-left transition-colors",
        active ? "lumen font-semibold" : "slot text-lumen hover:bg-graphite",
      )}
    >
      <span className="text-sm">{title}</span>
      <span className="flex shrink-0 items-center gap-2">
        <span className="micro opacity-60">{note}</span>
        {active ? <Check className="h-4 w-4" /> : null}
      </span>
    </button>
  );
}
