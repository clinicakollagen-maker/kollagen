/**
 * Sends a confirmed booking to the clinic's Telegram chat via the Bot API.
 *
 * The site is static, so the call runs in the browser with the public
 * VITE_TELEGRAM_BOT_TOKEN / VITE_TELEGRAM_CHAT_ID build variables. Without
 * them it is a no-op — the booking is already saved by the time this runs.
 */

import { clinic } from "@/lib/clinic";

type BookingNotice = {
  service: string;
  date: string;
  dayOfWeek: string;
  time: string;
  clientName: string;
  phone: string;
  comment: string;
};

const clip = (value: unknown, max: number): string =>
  String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

function env(name: "VITE_TELEGRAM_BOT_TOKEN" | "VITE_TELEGRAM_CHAT_ID"): string {
  const value: unknown = import.meta.env[name];
  return typeof value === "string" ? value.trim() : "";
}

export async function sendBookingToTelegram(input: BookingNotice): Promise<{ sent: boolean }> {
  const notice: BookingNotice = {
    service: clip(input.service, 120),
    date: clip(input.date, 40),
    dayOfWeek: clip(input.dayOfWeek, 40),
    time: clip(input.time, 10),
    clientName: clip(input.clientName, 80),
    phone: clip(input.phone, 32),
    comment: clip(input.comment, 500),
  };

  const token = env("VITE_TELEGRAM_BOT_TOKEN");
  const chatId = env("VITE_TELEGRAM_CHAT_ID");
  if (!token || !chatId) return { sent: false };

  const text = [
    `✨ Новая запись — ${clinic.name}`,
    "",
    `💆‍♀️ Услуга: ${notice.service}`,
    `📅 Дата: ${notice.date} (${notice.dayOfWeek})`,
    `⏰ Время: ${notice.time}`,
    `👤 Клиент: ${notice.clientName}`,
    `📞 Телефон: ${notice.phone}`,
    `💬 Комментарий: ${notice.comment || "Нет"}`,
  ].join("\n");

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
    });
    return { sent: response.ok };
  } catch {
    // Notification is best-effort; the booking is already stored.
    return { sent: false };
  }
}
