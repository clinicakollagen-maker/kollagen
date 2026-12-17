/** Clinic schedule helpers shared by the booking UI. */

import { clinic } from "./clinic";

/** Hourly slots from opening time up to an hour before closing. */
export const TIME_SLOTS: string[] = Array.from(
  { length: clinic.endHour - clinic.startHour },
  (_, i) => `${String(clinic.startHour + i).padStart(2, "0")}:00`,
);

const WEEKDAY_FULL = [
  "Воскресенье",
  "Понедельник",
  "Вторник",
  "Среда",
  "Четверг",
  "Пятница",
  "Суббота",
];
const MONTH_FULL = [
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

export function weekdayFull(date: Date): string {
  return WEEKDAY_FULL[date.getDay()] ?? "";
}

/** "Декабрь 2026" */
export function monthTitle(date: Date): string {
  return `${MONTH_FULL[date.getMonth()] ?? ""} ${date.getFullYear()}`;
}

/** Weekday headers for a Monday-first calendar grid. */
export const WEEKDAY_HEADERS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"] as const;

/** "5 декабря" */
export function formatLongDate(key: string): string {
  const d = parseDateKey(key);
  return `${d.getDate()} ${MONTH_GENITIVE[d.getMonth()] ?? ""}`;
}
