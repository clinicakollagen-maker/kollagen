import { useEffect, useState } from "react";
import { ArrowUpRight, Check, MessageCircle, Send, Timer } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  createBooking,
  getBookings,
  isSlotInPast,
  slotIsBlocked,
  type Booking,
} from "@/lib/booking";
import {
  clinic,
  consultationName,
  findProcedure,
  formatDuration,
  formatPrice,
  specialists,
  serviceCategories,
} from "@/lib/clinic";
import { copyText } from "@/lib/clipboard";
import { nameError, phoneError } from "@/lib/phone";
import {
  formatFullDate,
  formatLongDate,
  formatTimeRange,
  parseDateKey,
  slotEnd,
  weekdayFull,
} from "@/lib/schedule";
import { cn } from "@/lib/utils";
import { buildBookingMessage, whatsappUrl } from "@/lib/whatsapp";

import { BookingCalendar } from "./BookingCalendar";
import { BookingSuccess } from "./BookingSuccess";
import { PhoneInput } from "./PhoneInput";

const CONSULTATION = consultationName;

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  procedure: string;
  initialPhone?: string;
  specialistId?: string;
};

type Step = "specialist" | "service" | "schedule" | "details";

const STEPS: Step[] = ["specialist", "service", "schedule", "details"];

const STEP_COPY: Record<Step, { title: string; description: string }> = {
  specialist: {
    title: "Выберите специалиста",
    description: "Оба врача выполняют все процедуры клиники — выберите, к кому хотите попасть.",
  },
  service: {
    title: "Выберите процедуру",
    description: "Длительность и стоимость подставим в запись автоматически.",
  },
  schedule: {
    title: "Выберите дату и время",
    description: "Слоты учитывают длительность процедуры и занятость выбранного врача.",
  },
  details: {
    title: "Ваши данные",
    description: "Остался последний шаг: как к вам обращаться и куда позвонить.",
  },
};

export function BookingModal({
  open,
  onOpenChange,
  procedure,
  initialPhone = "",
  specialistId = "",
}: Props) {
  const [step, setStep] = useState<Step>("specialist");
  const [specialist, setSpecialist] = useState("");
  const [service, setService] = useState(CONSULTATION);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState(false);
  const [slotTaken, setSlotTaken] = useState(false);
  const [saving, setSaving] = useState(false);
  const [sentVia, setSentVia] = useState<"whatsapp" | "max" | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    if (!open) return;
    const hasSpecialist = !!specialistId;
    const hasService = !!procedure;
    setStep(hasSpecialist ? (hasService ? "schedule" : "service") : "specialist");
    setSpecialist(specialistId);
    setService(procedure || CONSULTATION);
    setSelectedDate(null);
    setSelectedTime(null);
    setName("");
    setPhone(initialPhone);
    setComment("");
    setTouched(false);
    setDone(false);
    setSlotTaken(false);
    setSentVia(null);
  }, [open, procedure, initialPhone, specialistId]);

  const chosen = specialists.find((s) => s.id === specialist);
  const procedureInfo = findProcedure(service);
  const duration = procedureInfo?.duration ?? 30;
  const price = procedureInfo ? formatPrice(procedureInfo) : "";

  // Keep the selected doctor's schedule in sync with the bookings table.
  useEffect(() => {
    let active = true;
    if (!specialist) {
      setBookings([]);
      return;
    }
    void getBookings(specialist).then((next) => {
      if (active) setBookings(next);
    });
    return () => {
      active = false;
    };
  }, [specialist]);

  const errors = { name: nameError(name), phone: phoneError(phone) };
  const canContinue = !!selectedDate && !!selectedTime;

  const bookingMessage =
    chosen && selectedDate && selectedTime
      ? buildBookingMessage({
          specialistName: chosen.name,
          service,
          duration,
          date: formatFullDate(selectedDate),
          dayOfWeek: weekdayFull(parseDateKey(selectedDate)),
          time: selectedTime,
          endTime: slotEnd(selectedTime, duration),
          clientName: name.trim(),
          phone,
        })
      : "";

  function chooseSpecialist(id: string) {
    setSpecialist(id);
    setSelectedDate(null);
    setSelectedTime(null);
    setSlotTaken(false);
    setStep(procedure ? "schedule" : "service");
  }

  function switchSpecialist(id: string) {
    if (id === specialist) return;
    setSpecialist(id);
    setSelectedDate(null);
    setSelectedTime(null);
    setSlotTaken(false);
  }

  function chooseService(next: string) {
    if (next !== service) setSelectedTime(null);
    setService(next);
    setSlotTaken(false);
  }

  function chooseDate(date: string) {
    setSelectedDate(date);
    if (
      selectedTime &&
      (isSlotInPast(date, selectedTime) || slotIsBlocked(date, selectedTime, duration, bookings))
    ) {
      setSelectedTime(null);
    }
  }

  /**
   * The last step saves the request first, then opens the messenger the visitor
   * picked, so the booking always reaches Supabase even if the chat never opens.
   */
  async function onConfirm(channel: "whatsapp" | "max") {
    setTouched(true);
    if (!chosen || !selectedDate || !selectedTime || errors.name || errors.phone || saving) return;
    setSaving(true);
    const result = await createBooking({
      specialistId: chosen.id,
      specialistName: chosen.name,
      date: selectedDate,
      time: selectedTime,
      duration,
      service,
      clientName: name.trim(),
      clientPhone: phone,
      dayOfWeek: weekdayFull(parseDateKey(selectedDate)),
      comment: comment.trim(),
    });
    if (!result.ok) {
      setSlotTaken(true);
      setSelectedTime(null);
      setStep("schedule");
      setBookings(await getBookings(chosen.id));
      setSaving(false);
      return;
    }
    if (bookingMessage) {
      if (channel === "whatsapp") {
        window.open(whatsappUrl(bookingMessage), "_blank", "noopener,noreferrer");
      } else {
        // MAX has no pre-filled-message URL: copy the summary, then open the chat.
        await copyText(bookingMessage);
        window.open(clinic.maxLink, "_blank", "noopener,noreferrer");
      }
    }
    setSentVia(channel);
    setBookings(await getBookings(chosen.id));
    setSaving(false);
    setDone(true);
  }

  const stepIndex = STEPS.indexOf(step) + 1;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-2xl gap-0 overflow-hidden p-0 backdrop-blur-2xl [--module-bg:color-mix(in_oklab,var(--obsidian)_90%,transparent)]">
        <div className="min-w-0 border-b border-hairline px-6 pb-6 pt-7 md:px-8">
          <div className="flex items-center justify-between gap-4 pr-12">
            <p className="micro text-steel">
              {done ? "Подтверждение" : `Шаг ${stepIndex} из ${STEPS.length}`}
            </p>
            {done ? null : (
              <span className="flex gap-1.5" aria-hidden="true">
                {STEPS.map((s, i) => (
                  <span
                    key={s}
                    className={cn(
                      "h-1 w-6 rounded-full transition-colors",
                      i < stepIndex ? "bg-lumen" : "bg-lumen/15",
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
            {done
              ? "Администратор подтвердит выбранное время в WhatsApp или MAX."
              : STEP_COPY[step].description}
          </DialogDescription>
        </div>

        <div className="min-w-0 px-6 py-7 md:px-8">
          {done && chosen && selectedDate && selectedTime ? (
            <BookingSuccess
              specialist={chosen.name}
              service={service}
              duration={duration}
              date={formatLongDate(selectedDate)}
              dayOfWeek={weekdayFull(parseDateKey(selectedDate))}
              time={selectedTime}
              clientName={name.trim()}
              whatsappHref={bookingMessage ? whatsappUrl(bookingMessage) : clinic.whatsapp}
              message={bookingMessage ?? ""}
              initialCopied={sentVia === "max"}
              onDone={() => onOpenChange(false)}
            />
          ) : step === "specialist" ? (
            <div className="space-y-6">
              <div className="space-y-2">
                {specialists.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={specialist === s.id}
                    onClick={() => chooseSpecialist(s.id)}
                    className={cn(
                      "flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left transition-colors",
                      specialist === s.id ? "lumen" : "slot text-lumen hover:bg-graphite",
                    )}
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold">{s.name}</span>
                      <span className="micro mt-1 block opacity-70">
                        {s.role} · {s.experience}
                      </span>
                    </span>
                    {specialist === s.id ? (
                      <Check className="h-4 w-4 shrink-0" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60" />
                    )}
                  </button>
                ))}
              </div>
              {procedure ? (
                <p className="text-xs leading-relaxed text-steel">
                  Выбранная процедура: <span className="text-lumen">{procedure}</span>
                </p>
              ) : null}
            </div>
          ) : step === "service" ? (
            <div className="space-y-6">
              {chosen ? (
                <div className="slot flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
                  <span className="micro text-steel">Специалист</span>
                  <span className="text-right text-sm font-semibold">{chosen.name}</span>
                </div>
              ) : null}
              <div className="max-h-[46vh] space-y-5 overflow-y-auto pr-1">
                <ServiceOption
                  title={CONSULTATION}
                  note="30 мин"
                  active={service === CONSULTATION}
                  onSelect={() => chooseService(CONSULTATION)}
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
                            onSelect={() => chooseService(item.name)}
                          />
                        ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button
                  variant="slot"
                  size="lg"
                  className="sm:w-auto"
                  onClick={() => setStep("specialist")}
                >
                  Назад
                </Button>
                <Button
                  variant="lumen"
                  size="lg"
                  className="flex-1"
                  onClick={() => setStep("schedule")}
                >
                  Выбрать дату и время
                </Button>
              </div>
            </div>
          ) : step === "schedule" ? (
            <div className="space-y-6">
              {slotTaken ? (
                <p role="alert" className="text-sm text-destructive">
                  Увы, это время только что заняли. Выберите другой слот.
                </p>
              ) : null}

              <div className="slot space-y-3 rounded-2xl px-5 py-4">
                <div>
                  <p className="micro text-steel">Специалист</p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {specialists.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        aria-pressed={specialist === s.id}
                        onClick={() => switchSpecialist(s.id)}
                        className={cn(
                          "cursor-pointer rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors",
                          specialist === s.id ? "lumen" : "slot text-steel hover:text-lumen",
                        )}
                      >
                        {s.name.split(" ").slice(0, 2).join(" ")}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="micro text-steel">Процедура</p>
                  <p className="mt-1 text-sm font-semibold">{service}</p>
                  <div className="micro mt-1 flex flex-wrap items-center gap-3 text-steel">
                    <span className="num flex items-center gap-1">
                      <Timer className="h-3.5 w-3.5" />
                      {duration} мин
                    </span>
                    <span className="num">{price}</span>
                    <button
                      type="button"
                      onClick={() => setStep("service")}
                      className="cursor-pointer border-b border-steel pb-0.5 transition-colors hover:text-lumen"
                    >
                      Изменить
                    </button>
                  </div>
                </div>
              </div>

              <div className="max-h-[46vh] overflow-y-auto pr-1">
                <BookingCalendar
                  bookings={bookings}
                  duration={duration}
                  selectedDate={selectedDate}
                  selectedTime={selectedTime}
                  onSelectDate={chooseDate}
                  onSelectTime={setSelectedTime}
                />
              </div>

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
              <div className="slot rounded-2xl px-5 py-4">
                <p className="micro text-steel">Вы записываетесь на</p>
                <p className="mt-1 text-sm font-semibold">{service}</p>
                <p className="num mt-1 text-sm">
                  {chosen?.name ?? ""} · {selectedDate ? formatLongDate(selectedDate) : ""},{" "}
                  {selectedTime ? formatTimeRange(selectedTime, duration) : ""}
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

              <p className="text-xs leading-relaxed text-steel">
                Запись носит предварительный характер — администратор подтвердит выбранное время в
                WhatsApp или MAX.
              </p>

              <div className="flex flex-col gap-2">
                <Button
                  type="button"
                  variant="lumen"
                  size="lg"
                  className="w-full"
                  disabled={saving}
                  onClick={() => {
                    void onConfirm("whatsapp");
                  }}
                >
                  <MessageCircle />
                  {saving ? "Сохраняем…" : "Отправить в WhatsApp"}
                  <ArrowUpRight />
                </Button>
                <Button
                  type="button"
                  variant="slot"
                  size="lg"
                  className="w-full"
                  disabled={saving}
                  onClick={() => {
                    void onConfirm("max");
                  }}
                >
                  <Send />
                  Отправить в MAX
                  <ArrowUpRight />
                </Button>
                <button
                  type="button"
                  onClick={() => setStep("schedule")}
                  className="self-center text-sm text-steel underline-offset-4 transition-colors hover:text-lumen hover:underline"
                >
                  Назад
                </button>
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
