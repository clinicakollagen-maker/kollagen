import { createClient } from "@supabase/supabase-js";

export type Booking = {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  service: string;
  clientName: string;
  clientPhone: string;
};

export type BookingInput = Omit<Booking, "id">;

export const TELEGRAM_BOT_TOKEN = "";
export const TELEGRAM_CHAT_ID = "";

const supabase = createClient(
  import.meta.env["VITE_SUPABASE_URL"] ?? "http://localhost:54321",
  import.meta.env["VITE_SUPABASE_ANON_KEY"] ?? "test-anon-key",
);

/** A slot is expired once its wall-clock start is in the past. */
export function isSlotInPast(date: string, time: string, now = new Date()): boolean {
  const [y = 0, m = 1, d = 1] = date.split("-").map(Number);
  const [h = 0, min = 0] = time.split(":").map(Number);
  return new Date(y, m - 1, d, h, min).getTime() <= now.getTime();
}

export function isDateInPast(date: string, now = new Date()): boolean {
  const [y = 0, m = 1, d = 1] = date.split("-").map(Number);
  const dayEnd = new Date(y, m - 1, d, 23, 59, 59, 999);
  return dayEnd.getTime() < now.getTime();
}

export function todayKey(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Auto-release: removes bookings whose appointment time has passed. */
async function releaseExpired(): Promise<void> {
  const { data, error } = await supabase.from("bookings").select("id, date, time");
  if (error || !data) return;
  const expired = data
    .filter((b) => isSlotInPast(b.date, b.time))
    .map((b) => b.id);
  if (expired.length === 0) return;
  await supabase.from("bookings").delete().in("id", expired);
}

/** All future booked slots, keyed by "YYYY-MM-DD HH:MM". */
export async function getBookedSlots(): Promise<Map<string, Booking>> {
  await releaseExpired();
  const { data, error } = await supabase
    .from("bookings")
    .select("id, date, time, service, client_name, client_phone")
    .order("date");
  const map = new Map<string, Booking>();
  if (error || !data) return map;
  for (const b of data) {
    map.set(`${b.date} ${b.time}`, {
      id: b.id,
      date: b.date,
      time: b.time,
      service: b.service,
      clientName: b.client_name,
      clientPhone: b.client_phone,
    });
  }
  return map;
}

/**
 * Confirms a booking. Returns "taken" when another visitor claimed the same
 * slot first (the unique index makes this atomic even under a race).
 */
export async function createBooking(
  input: BookingInput,
): Promise<{ ok: true } | { ok: false; reason: "taken" | "error" }> {
  const { error } = await supabase.from("bookings").insert({
    date: input.date,
    time: input.time,
    service: input.service,
    client_name: input.clientName,
    client_phone: input.clientPhone,
  });
  if (!error) {
    await sendTelegramNotification(input);
    return { ok: true };
  }
  if (error.code === "23505") return { ok: false, reason: "taken" };
  return { ok: false, reason: "error" };
}

/** Booking details to the clinic's Telegram bot. No-ops until configured. */
async function sendTelegramNotification(b: BookingInput): Promise<void> {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return;
  const text = [
    "🦷 Новая запись в клинику",
    `Услуга: ${b.service}`,
    `Дата: ${b.date}`,
    `Время: ${b.time}`,
    `Имя: ${b.clientName}`,
    `Телефон: ${b.clientPhone}`,
  ].join("\n");
  try {
    await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text }),
    });
  } catch {
    // Notification is best-effort; the booking itself is already saved.
  }
}
