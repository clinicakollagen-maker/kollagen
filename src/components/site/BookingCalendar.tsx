import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { isSlotInPast, slotIsBlocked, slotIsTaken, type Booking } from "@/lib/booking";
import { dateKey, monthTitle, TIME_SLOTS, WEEKDAY_HEADERS } from "@/lib/schedule";
import { cn } from "@/lib/utils";

type Props = {
  bookings: Booking[];
  /** Length of the chosen procedure, in minutes. */
  duration: number;
  selectedDate: string | null;
  selectedTime: string | null;
  onSelectDate: (date: string) => void;
  onSelectTime: (time: string) => void;
};

/** First day of the month that contains `date`, at local midnight. */
function monthStart(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

/**
 * Booking picker: a full monthly grid (Monday first) plus 30-minute slots for
 * the chosen day. Past months are unreachable, past days and slots that are
 * taken or would run past closing are disabled; the active choice is a crisp
 * white card with dark text.
 */
export function BookingCalendar({
  bookings,
  duration,
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
}: Props) {
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);
  const [visibleMonth, setVisibleMonth] = useState(() => monthStart(today));

  // Cells of the visible month, padded with blanks so the 1st lands on its
  // real weekday (Monday = 0).
  const cells = useMemo(() => {
    const year = visibleMonth.getFullYear();
    const month = visibleMonth.getMonth();
    const lead = (new Date(year, month, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const grid: (Date | null)[] = Array.from({ length: lead }, () => null);
    for (let day = 1; day <= daysInMonth; day += 1) {
      grid.push(new Date(year, month, day));
    }
    return grid;
  }, [visibleMonth]);

  const atCurrentMonth = visibleMonth.getTime() <= monthStart(today).getTime();
  const shiftMonth = (delta: number) => {
    setVisibleMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1));
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="micro text-steel">Дата</p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Предыдущий месяц"
              disabled={atCurrentMonth}
              onClick={() => shiftMonth(-1)}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-hairline text-steel transition-colors hover:border-lumen/40 hover:text-lumen disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:border-hairline disabled:hover:text-steel"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <p className="num min-w-[8.5rem] text-center text-sm font-medium">
              {monthTitle(visibleMonth)}
            </p>
            <button
              type="button"
              aria-label="Следующий месяц"
              onClick={() => shiftMonth(1)}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-hairline text-steel transition-colors hover:border-lumen/40 hover:text-lumen"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1">
          {WEEKDAY_HEADERS.map((weekday) => (
            <span
              key={weekday}
              className="micro pb-1 text-center uppercase tracking-[0.12em] text-steel/70"
            >
              {weekday}
            </span>
          ))}
          {cells.map((day, index) => {
            if (!day) return <span key={`blank-${index}`} aria-hidden="true" />;
            const key = dateKey(day);
            const active = selectedDate === key;
            const past = day.getTime() < today.getTime();
            const isToday = day.getTime() === today.getTime();
            return (
              <button
                key={key}
                type="button"
                disabled={past}
                aria-pressed={active}
                aria-current={isToday ? "date" : undefined}
                aria-label={day.toLocaleDateString("ru-RU", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
                onClick={() => onSelectDate(key)}
                className={cn(
                  "num relative flex h-10 items-center justify-center rounded-xl text-sm transition-colors",
                  past
                    ? "pointer-events-none cursor-not-allowed text-steel/40 opacity-30"
                    : active
                      ? "lumen cursor-pointer font-semibold"
                      : "cursor-pointer text-lumen hover:bg-graphite",
                  isToday && !active && !past && "slot",
                )}
              >
                {day.getDate()}
                {isToday ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute bottom-1.5 h-1 w-1 rounded-full bg-current",
                      active ? "opacity-60" : "opacity-70",
                    )}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="micro mb-3 flex items-center justify-between gap-3 text-steel">
          <span>Время</span>
          <span className="num normal-case tracking-normal">{duration} мин</span>
        </p>
        {selectedDate ? (
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {TIME_SLOTS.map((time) => {
              const taken = slotIsTaken(selectedDate, time, duration, bookings);
              const blocked = slotIsBlocked(selectedDate, time, duration, bookings);
              const past = isSlotInPast(selectedDate, time);
              const disabled = blocked || past;
              const active = selectedTime === time;
              return (
                <button
                  key={time}
                  type="button"
                  disabled={disabled}
                  aria-pressed={active}
                  onClick={() => onSelectTime(time)}
                  className={cn(
                    "num relative flex h-12 items-center justify-center rounded-xl text-sm transition-colors",
                    disabled
                      ? "slot cursor-not-allowed text-steel/40 line-through"
                      : active
                        ? "lumen cursor-pointer font-semibold"
                        : "slot cursor-pointer text-lumen hover:bg-graphite",
                  )}
                >
                  {time}
                  {taken && !past ? (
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
