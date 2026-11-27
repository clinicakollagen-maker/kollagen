import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { isSlotInPast, type Booking } from "@/lib/booking";

export const TIME_SLOTS = ["10:00", "11:30", "13:00", "15:00", "16:30", "18:00", "19:30"] as const;

const WEEKDAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
const MONTHS = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];
const MAX_AHEAD_DAYS = 60;

type Props = {
  booked: Map<string, Booking>;
  selectedDate: string | null;
  selectedTime: string | null;
  onSelectDate: (date: string) => void;
  onSelectTime: (time: string) => void;
};

function dateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function BookingCalendar({ booked, selectedDate, selectedTime, onSelectDate, onSelectTime }: Props) {
  const today = useMemo(() => {
    const t = new Date();
    return new Date(t.getFullYear(), t.getMonth(), t.getDate());
  }, []);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const view = useMemo(() => {
    const first = new Date(viewYear, viewMonth, 1);
    const offset = (first.getDay() + 6) % 7;
    const cells: (Date | null)[] = [];
    for (let i = 0; i < offset; i++) cells.push(null);
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(viewYear, viewMonth, d));
    while (cells.length % 7 !== 0) cells.push(null);
    return { label: `${MONTHS[viewMonth]} ${viewYear}`, cells };
  }, [viewYear, viewMonth]);

  const canGoNext = useMemo(() => {
    const limit = new Date(today);
    limit.setDate(limit.getDate() + MAX_AHEAD_DAYS);
    return new Date(viewYear, viewMonth, 1) <= limit;
  }, [viewYear, viewMonth, today]);
  const canGoPrev = new Date(viewYear, viewMonth, 1) > today;

  function shiftMonth(dir: 1 | -1) {
    const next = new Date(viewYear, viewMonth + dir, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  }

  const isPastDay = (d: Date) => d.getTime() < today.getTime();

  return (
    <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-8">
      <div className="mx-auto w-[280px]">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-semibold">{view.label}</p>
          <div className="flex gap-1">
            <button
              type="button"
              className="slot flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-graphite disabled:cursor-not-allowed disabled:opacity-30"
              onClick={() => shiftMonth(-1)}
              disabled={!canGoPrev}
              aria-label="Предыдущий месяц"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="slot flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-graphite disabled:cursor-not-allowed disabled:opacity-30"
              onClick={() => shiftMonth(1)}
              disabled={!canGoNext}
              aria-label="Следующий месяц"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {WEEKDAYS.map((d) => (
            <span key={d} className="micro flex h-8 items-center justify-center text-steel">
              {d}
            </span>
          ))}
          {view.cells.map((d, i) => {
            if (!d) return <span key={`empty-${i}`} />;
            const key = dateKey(d);
            const past = isPastDay(d);
            const active = selectedDate === key;
            return (
              <button
                key={key}
                type="button"
                disabled={past}
                onClick={() => onSelectDate(key)}
                aria-pressed={active}
                className={
                  "num flex h-9 w-9 cursor-pointer items-center justify-center justify-self-center rounded-xl text-sm transition-colors " +
                  (past
                    ? "cursor-not-allowed text-steel/40"
                    : active
                      ? "lumen font-semibold"
                      : "slot hover:bg-graphite")
                }
              >
                {d.getDate()}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="micro mb-3 text-steel">Свободное время</p>
        {selectedDate ? (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
            {TIME_SLOTS.map((t) => {
              const taken = booked.has(`${selectedDate} ${t}`);
              const past = isSlotInPast(selectedDate, t);
              const disabled = taken || past;
              const active = selectedTime === t;
              return (
                <button
                  key={t}
                  type="button"
                  disabled={disabled}
                  onClick={() => onSelectTime(t)}
                  aria-pressed={active}
                  className={
                    "num relative flex h-12 cursor-pointer items-center justify-center rounded-xl text-sm transition-colors " +
                    (disabled
                      ? "slot cursor-not-allowed text-steel/40 line-through"
                      : active
                        ? "lumen font-semibold"
                        : "slot hover:bg-graphite")
                  }
                >
                  {t}
                  {taken ? (
                    <span className="micro absolute right-2 bottom-1 text-[0.6rem] text-destructive no-underline">
                      Занято
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="text-sm text-steel">Сначала выберите день.</p>
        )}
      </div>
    </div>
  );
}
