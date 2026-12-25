import { clinic } from "@/lib/clinic";
import { timeToMinutes } from "@/lib/schedule";
import { supabase } from "@/lib/supabase";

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
 * Bookings live in Supabase (`bookings` table) so every visitor sees the same
 * schedule and one doctor can never be double-booked. Each specialist keeps
 * their own rows under `specialist_id`.
 *
 * A static build without Supabase credentials falls back to this browser's
 * localStorage under `bookings_<specialistId>`.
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

type BookingRow = {
  id: string;
  specialist_id: string;
  specialist_name: string;
  date: string;
  time: string;
  duration: number;
  service: string;
  client_name: string;
  client_phone: string;
  day_of_week: string | null;
  comment: string | null;
};

const COLUMNS =
  "id, specialist_id, specialist_name, date, time, duration, service, client_name, client_phone, day_of_week, comment";

function fromRow(row: BookingRow): Booking {
  return {
    id: row.id,
    specialistId: row.specialist_id,
    specialistName: row.specialist_name,
    date: row.date,
    time: row.time,
    duration: row.duration,
    service: row.service,
    clientName: row.client_name,
    clientPhone: row.client_phone,
    dayOfWeek: row.day_of_week ?? "",
    comment: row.comment ?? "",
  };
}

/** All future bookings of one specialist. */
export async function getBookings(specialistId: string): Promise<Booking[]> {
  if (!supabase) return releaseExpired(specialistId, readStored(specialistId));

  const { data, error } = await supabase
    .from("bookings")
    .select(COLUMNS)
    .eq("specialist_id", specialistId);

  if (error) return [];

  const rows = (data ?? []) as BookingRow[];
  const expired = rows.filter((row) => isSlotInPast(row.date, row.time)).map((row) => row.id);
  if (expired.length) {
    // Opportunistic cleanup so past slots never stay occupied.
    void supabase.from("bookings").delete().in("id", expired);
  }
  return rows.filter((row) => !isSlotInPast(row.date, row.time)).map(fromRow);
}

/** All future booked slots, keyed by "YYYY-MM-DD HH:MM". */
export async function getBookedSlots(specialistId: string): Promise<Map<string, Booking>> {
  const map = new Map<string, Booking>();
  for (const b of await getBookings(specialistId)) {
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

/**
 * Confirms a booking; "taken" means the interval is already occupied. The
 * unique index on (specialist_id, date, time) is the final guard when two
 * visitors confirm the same slot at the same instant.
 */
export async function createBooking(
  input: BookingInput,
): Promise<{ ok: true } | { ok: false; reason: "taken" }> {
  const existing = await getBookings(input.specialistId);
  if (slotIsBlocked(input.date, input.time, input.duration, existing)) {
    return { ok: false, reason: "taken" };
  }

  if (!supabase) {
    writeStored(input.specialistId, [...readStored(input.specialistId), { ...input, id: newId() }]);
    return { ok: true };
  }

  const { error } = await supabase.from("bookings").insert({
    specialist_id: input.specialistId,
    specialist_name: input.specialistName,
    date: input.date,
    time: input.time,
    duration: input.duration,
    service: input.service,
    client_name: input.clientName,
    client_phone: input.clientPhone,
    day_of_week: input.dayOfWeek,
    comment: input.comment,
  });

  if (error) return { ok: false, reason: "taken" };
  return { ok: true };
}
