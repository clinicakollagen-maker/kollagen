/** Structured WhatsApp handoff for a booking request. */

import { clinic } from "@/lib/clinic";

export type BookingMessage = {
  specialistName: string;
  service: string;
  duration: number;
  date: string; // "21 декабря 2026"
  dayOfWeek: string;
  time: string; // "14:00"
  endTime: string; // "15:30"
  clientName: string;
  phone: string;
};

export function buildBookingMessage(m: BookingMessage): string {
  return [
    `Здравствуйте! Хочу записаться в клинику «${clinic.name}».`,
    "",
    `Специалист: ${m.specialistName}`,
    `Процедура: ${m.service}`,
    `Длительность: ${m.duration} мин`,
    `Дата: ${m.date} (${m.dayOfWeek})`,
    `Время: ${m.time}–${m.endTime}`,
    `Имя: ${m.clientName}`,
    `Телефон: ${m.phone}`,
  ].join("\n");
}

/** wa.me link with the message pre-filled. */
export function whatsappUrl(text: string, phone = clinic.whatsapp): string {
  return `${phone}?text=${encodeURIComponent(text)}`;
}
