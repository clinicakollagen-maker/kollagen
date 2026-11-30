import { useMemo } from "react";

import { isSlotInPast, type Booking } from "@/lib/booking";
import { dateKey, monthShort, nextDays, TIME_SLOTS, weekdayShort } from "@/lib/schedule";
import { cn } from "@/lib/utils";

const DAYS_AHEAD = 14;

type Props = {
  booked: Map<string, Booking>;
  selectedDate: string | null;
  selectedTime: string | null;
  onSelectDate: (date: string) => void;
  onSelectTime: (time: string) => void;
};

/**
 * Booking picker: a horizontal strip of the next 14 days (weekday, day number,
 * month) plus the hourly slots for the selected day. Taken and past slots are
 * disabled; the active choice is a crisp white card with dark text.
 */
export function BookingCalendar({
  booked,
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
}: Props) {
  const days = useMemo(() => nextDays(DAYS_AHEAD), []);
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <p className="micro text-steel">Дата</p>
          <p className="micro text-steel">Ближайшие 14 дней</p>
        </div>
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:thin]">
          {days.map((day) => {
            const key = dateKey(day);
            const active = selectedDate === key;
            const past = day.getTime() < today.getTime();
            return (
              <button
                key={key}
                type="button"
                disabled={past}
                aria-pressed={active}
                onClick={() => onSelectDate(key)}
                className={cn(
                  "flex w-[68px] shrink-0 flex-col items-center gap-1 rounded-2xl px-2 py-3 transition-colors",
                  past
                    ? "slot cursor-not-allowed text-steel/40"
                    : active
                      ? "lumen font-semibold"
                      : "slot cursor-pointer text-lumen hover:bg-graphite",
                )}
              >
                <span className="micro uppercase tracking-[0.14em] opacity-70">
                  {weekdayShort(day)}
                </span>
                <span className="num text-xl leading-none">{day.getDate()}</span>
                <span className="micro opacity-70">{monthShort(day)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="micro mb-3 text-steel">Время</p>
        {selectedDate ? (
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {TIME_SLOTS.map((time) => {
              const taken = booked.has(`${selectedDate} ${time}`);
              const past = isSlotInPast(selectedDate, time);
              const disabled = taken || past;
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
