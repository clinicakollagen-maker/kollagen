/** Clinic schedule helpers shared by the booking UI. */

import { clinic } from "./clinic";

/** 30-minute slots across the working day, e.g. 09:00, 09:30 … 20:30. */
export const TIME_SLOTS: string[] = Array.from(
  { length: (clinic.endHour - clinic.startHour) * 2 },
  (_, i) => {
    const total = clinic.startHour * 60 + i * 30;
    return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
  },
);

/** Minutes since midnight for an "HH:MM" slot. */
export function timeToMinutes(time: string): number {
  const [h = 0, m = 0] = time.split(":").map(Number);
  return h * 60 + m;
}

/** "15:30" for a slot plus its duration in minutes. */
export function slotEnd(time: string, duration: number): string {
  const total = timeToMinutes(time) + duration;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

/** "14:00 – 15:30 (90 мин)" */
export function formatTimeRange(start: string, duration: number): string {
  return `${start} – ${slotEnd(start, duration)} (${duration} мин)`;
}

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

/** "5 декабря 2026" */
export function formatFullDate(key: string): string {
  const d = parseDateKey(key);
  return `${d.getDate()} ${MONTH_GENITIVE[d.getMonth()] ?? ""} ${d.getFullYear()}`;
}
