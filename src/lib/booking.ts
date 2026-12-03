import { sendBookingToTelegram } from "@/lib/telegram";

export type Booking = {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  service: string;
  clientName: string;
  clientPhone: string;
  dayOfWeek: string;
  comment: string;
};

export type BookingInput = Omit<Booking, "id">;

/**
 * The site is fully static (GitHub Pages), so bookings live in this browser's
 * localStorage instead of a database. Telegram still receives every confirmed
 * booking, so the clinic sees it even though the browser holds the slot.
 */
const STORAGE_KEY = "aesthetica:bookings";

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
    typeof b["date"] === "string" &&
    typeof b["time"] === "string" &&
    typeof b["service"] === "string" &&
    typeof b["clientName"] === "string" &&
    typeof b["clientPhone"] === "string" &&
    typeof b["dayOfWeek"] === "string" &&
    typeof b["comment"] === "string"
  );
}

function readStored(): Booking[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isBooking);
  } catch {
    return [];
  }
}

function writeStored(bookings: Booking[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // Storage unavailable (private mode) — the slot just won't persist.
  }
}

/** Auto-release: drops bookings whose appointment time has passed. */
function releaseExpired(bookings: Booking[]): Booking[] {
  const active = bookings.filter((b) => !isSlotInPast(b.date, b.time));
  if (active.length !== bookings.length) writeStored(active);
  return active;
}

function newId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/** All future booked slots, keyed by "YYYY-MM-DD HH:MM". */
export async function getBookedSlots(): Promise<Map<string, Booking>> {
  const map = new Map<string, Booking>();
  for (const b of releaseExpired(readStored())) {
    map.set(`${b.date} ${b.time}`, b);
  }
  return map;
}

/**
 * Confirms a booking. Returns "taken" when this browser already holds the same
 * slot. The slot is saved before the Telegram notification is sent, and the
 * notification never blocks the confirmation.
 */
export async function createBooking(
  input: BookingInput,
): Promise<{ ok: true } | { ok: false; reason: "taken" | "error" }> {
  const bookings = releaseExpired(readStored());
  const key = `${input.date} ${input.time}`;
  if (bookings.some((b) => `${b.date} ${b.time}` === key)) {
    return { ok: false, reason: "taken" };
  }

  const booking: Booking = { ...input, id: newId() };
  writeStored([...bookings, booking]);

  // Fire-and-forget: the confirmation must never wait on Telegram.
  void sendBookingToTelegram({
    service: booking.service,
    date: booking.date,
    dayOfWeek: booking.dayOfWeek,
    time: booking.time,
    clientName: booking.clientName,
    phone: booking.clientPhone,
    comment: booking.comment,
  }).catch(() => undefined);

  return { ok: true };
}
