import { clinic } from "@/lib/clinic";
import { timeToMinutes } from "@/lib/schedule";

export type Booking = {
  id: string;
  specialistId: string;
  specialistName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  duration: number; // minutes
  service: string;
  clientName: string;
  clientPhone: string;
  dayOfWeek: string;
  comment: string;
};

export type BookingInput = Omit<Booking, "id">;

/**
 * The site is fully static (GitHub Pages), so bookings live in this browser's
 * localStorage instead of a database. Each specialist keeps their own schedule
 * under `bookings_<specialistId>`; WhatsApp carries the confirmed request to
 * the clinic.
 */
export function storageKey(specialistId: string): string {
  return `bookings_${specialistId}`;
}

/** A slot is expired once its wall-clock start is in the past. */
export function isSlotInPast(date: string, time: string, now = new Date()): boolean {
  const [y = 0, m = 1, d = 1] = date.split("-").map(Number);
  const [h = 0, min = 0] = time.split(":").map(Number);
  return new Date(y, m - 1, d, h, min).getTime() <= now.getTime();
}

function isBooking(value: unknown): value is Booking {
  if (typeof value !== "object" || value === null) return false;
  const b = value as Record<string, unknown>;
  return (
    typeof b["id"] === "string" &&
    typeof b["specialistId"] === "string" &&
    typeof b["specialistName"] === "string" &&
    typeof b["date"] === "string" &&
    typeof b["time"] === "string" &&
    typeof b["duration"] === "number" &&
    typeof b["service"] === "string" &&
    typeof b["clientName"] === "string" &&
    typeof b["clientPhone"] === "string" &&
    typeof b["dayOfWeek"] === "string" &&
    typeof b["comment"] === "string"
  );
}

function readStored(specialistId: string): Booking[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(storageKey(specialistId));
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isBooking);
  } catch {
    return [];
  }
}

function writeStored(specialistId: string, bookings: Booking[]): void {
  try {
    window.localStorage.setItem(storageKey(specialistId), JSON.stringify(bookings));
  } catch {
    // Storage unavailable (private mode) — the slot just won't persist.
  }
}

/** Auto-release: drops bookings whose appointment time has passed. */
function releaseExpired(specialistId: string, bookings: Booking[]): Booking[] {
  const active = bookings.filter((b) => !isSlotInPast(b.date, b.time));
  if (active.length !== bookings.length) writeStored(specialistId, active);
  return active;
}

function newId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/** All future bookings of one specialist. */
export function getBookings(specialistId: string): Booking[] {
  return releaseExpired(specialistId, readStored(specialistId));
}

/** All future booked slots, keyed by "YYYY-MM-DD HH:MM". */
export function getBookedSlots(specialistId: string): Map<string, Booking> {
  const map = new Map<string, Booking>();
  for (const b of getBookings(specialistId)) {
    map.set(`${b.date} ${b.time}`, b);
  }
  return map;
}

/** True when the candidate interval overlaps a booking already in this schedule. */
export function slotIsTaken(
  date: string,
  time: string,
  duration: number,
  bookings: Booking[],
): boolean {
  const start = timeToMinutes(time);
  const end = start + duration;
  return bookings.some((b) => {
    if (b.date !== date) return false;
    const bookedStart = timeToMinutes(b.time);
    return start < bookedStart + b.duration && bookedStart < end;
  });
}

/**
 * A slot is blocked when it would run past closing time or collide with an
 * existing appointment in this specialist's schedule.
 */
export function slotIsBlocked(
  date: string,
  time: string,
  duration: number,
  bookings: Booking[],
): boolean {
  return (
    timeToMinutes(time) + duration > clinic.endHour * 60 ||
    slotIsTaken(date, time, duration, bookings)
  );
}

/** Confirms a booking; "taken" means the interval is already occupied. */
export function createBooking(input: BookingInput): { ok: true } | { ok: false; reason: "taken" } {
  const bookings = releaseExpired(input.specialistId, readStored(input.specialistId));
  if (slotIsBlocked(input.date, input.time, input.duration, bookings)) {
    return { ok: false, reason: "taken" };
  }

  writeStored(input.specialistId, [...bookings, { ...input, id: newId() }]);
  return { ok: true };
}
