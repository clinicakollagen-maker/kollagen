import { createServerFn } from "@tanstack/react-start";

/**
 * Sends a confirmed booking to the clinic's Telegram channel.
 *
 * Runs on the server only, so the bot token never reaches the browser bundle.
 * Reads TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID (the VITE_-prefixed names are
 * accepted as a fallback for existing setups). Without them it is a no-op —
 * the booking itself is already saved by the time this runs.
 */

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

export const sendBookingToTelegram = createServerFn({ method: "POST" })
  .validator((input: unknown): BookingNotice => {
    const raw = (input ?? {}) as Record<string, unknown>;
    return {
      service: clip(raw["service"], 120),
      date: clip(raw["date"], 40),
      dayOfWeek: clip(raw["dayOfWeek"], 40),
      time: clip(raw["time"], 10),
      clientName: clip(raw["clientName"], 80),
      phone: clip(raw["phone"], 32),
      comment: clip(raw["comment"], 500),
    };
  })
  .handler(async ({ data }) => {
    const notice = data as unknown as BookingNotice;
    const token = process.env["TELEGRAM_BOT_TOKEN"] ?? process.env["VITE_TELEGRAM_BOT_TOKEN"];
    const chatId = process.env["TELEGRAM_CHAT_ID"] ?? process.env["VITE_TELEGRAM_CHAT_ID"];
    if (!token || !chatId) return { sent: false };

    const text = [
      "✨ Новая запись — AESTHETICA",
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
  });
