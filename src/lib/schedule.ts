/** Clinic schedule helpers shared by the booking UI. */

/** Hourly slots 10:00 – 20:00, inside the clinic's 10:00 – 21:00 day. */
export const TIME_SLOTS = [
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
] as const;

const WEEKDAY_SHORT = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
const WEEKDAY_FULL = [
  "Воскресенье",
  "Понедельник",
  "Вторник",
  "Среда",
  "Четверг",
  "Пятница",
  "Суббота",
];
const MONTH_SHORT = [
  "Янв",
  "Фев",
  "Мар",
  "Апр",
  "Май",
  "Июн",
  "Июл",
  "Авг",
  "Сен",
  "Окт",
  "Ноя",
  "Дек",
];
const MONTH_GENITIVE = [
  "января",
  "февраля",
  "марта",
  "апреля",
  "мая",
  "июня",
  "июля",
  "августа",
  "сентября",
  "октября",
  "ноября",
  "декабря",
];

/** Local "YYYY-MM-DD" key. */
export function dateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Parses a local "YYYY-MM-DD" key back into a date at local midnight. */
export function parseDateKey(key: string): Date {
  const [y = 0, m = 1, d = 1] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function weekdayShort(date: Date): string {
  return WEEKDAY_SHORT[date.getDay()] ?? "";
}

export function weekdayFull(date: Date): string {
  return WEEKDAY_FULL[date.getDay()] ?? "";
}

export function monthShort(date: Date): string {
  return MONTH_SHORT[date.getMonth()] ?? "";
}

/** "5 декабря" */
export function formatLongDate(key: string): string {
  const d = parseDateKey(key);
  return `${d.getDate()} ${MONTH_GENITIVE[d.getMonth()] ?? ""}`;
}

/** The next `count` days starting today, at local midnight. */
export function nextDays(count: number, from = new Date()): Date[] {
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
}
