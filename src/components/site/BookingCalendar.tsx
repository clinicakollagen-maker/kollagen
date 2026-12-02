import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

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

  const stripRef = useRef<HTMLDivElement | null>(null);
  const [edges, setEdges] = useState({ left: false, right: false });

  const syncEdges = useCallback(() => {
    const el = stripRef.current;
    if (!el) return;
    const next = {
      left: el.scrollLeft > 4,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    };
    // Skip the re-render while smooth-scrolling inside the same card range.
    setEdges((prev) => (prev.left === next.left && prev.right === next.right ? prev : next));
  }, []);

  useEffect(() => {
    syncEdges();
    window.addEventListener("resize", syncEdges);
    return () => window.removeEventListener("resize", syncEdges);
  }, [syncEdges]);

  /** Moves the strip by exactly one card so full cards always stay aligned. */
  const scrollByCard = (direction: -1 | 1) => {
    const el = stripRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const gap = Number.parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = (card?.offsetWidth ?? el.clientWidth) + gap;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="micro text-steel">Дата</p>
          <div className="flex items-center gap-3">
            <p className="micro hidden text-steel sm:block">Ближайшие 14 дней</p>
            <div className="flex gap-1.5">
              <button
                type="button"
                aria-label="Предыдущие даты"
                disabled={!edges.left}
                onClick={() => scrollByCard(-1)}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-hairline text-steel transition-colors hover:border-lumen/40 hover:text-lumen disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:border-hairline disabled:hover:text-steel"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Следующие даты"
                disabled={!edges.right}
                onClick={() => scrollByCard(1)}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-hairline text-steel transition-colors hover:border-lumen/40 hover:text-lumen disabled:cursor-not-allowed disabled:opacity-25 disabled:hover:border-hairline disabled:hover:text-steel"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
        <div
          ref={stripRef}
          onScroll={syncEdges}
          className="date-strip flex snap-x snap-mandatory gap-2 overflow-x-auto py-1"
        >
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
                  "flex snap-start flex-col items-center gap-1 rounded-2xl px-2 py-3 transition-colors",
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
