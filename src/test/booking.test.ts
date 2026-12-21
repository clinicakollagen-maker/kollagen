import { beforeEach, describe, expect, it } from "vitest";

import {
  createBooking,
  getBookedSlots,
  slotIsBlocked,
  slotIsTaken,
  storageKey,
  type BookingInput,
} from "@/lib/booking";
import { slotEnd, TIME_SLOTS } from "@/lib/schedule";
import { buildBookingMessage } from "@/lib/whatsapp";

const DATE = "2030-01-15";

const input: BookingInput = {
  specialistId: "davydenko",
  specialistName: "Давыденко Юлия Витальевна",
  date: DATE,
  time: "10:00",
  duration: 60,
  service: "Сияние (базовая чистка для нормальной кожи)",
  clientName: "Тест",
  clientPhone: "+7 (999) 123-45-67",
  dayOfWeek: "Вторник",
  comment: "",
};

beforeEach(() => window.localStorage.clear());

describe("booking schedule", () => {
  it("runs 30-minute slots from 09:00 to 20:30", () => {
    expect(TIME_SLOTS).toHaveLength(24);
    expect(TIME_SLOTS[0]).toBe("09:00");
    expect(TIME_SLOTS.at(-1)).toBe("20:30");
    expect(slotEnd("20:30", 30)).toBe("21:00");
  });

  it("keeps a separate localStorage schedule per specialist", () => {
    expect(createBooking(input).ok).toBe(true);

    expect(getBookedSlots("davydenko").has(`${DATE} 10:00`)).toBe(true);
    expect(getBookedSlots("svyatova").size).toBe(0);
    expect(window.localStorage.getItem(storageKey("davydenko"))).toContain(DATE);
  });

  it("rejects a second booking on the same slot", () => {
    expect(createBooking(input).ok).toBe(true);
    expect(createBooking(input)).toEqual({ ok: false, reason: "taken" });
  });

  it("blocks overlapping slots and slots that run past closing", () => {
    const bookings = [
      {
        id: "b1",
        ...input,
      },
    ];

    expect(slotIsTaken(DATE, "10:30", 30, bookings)).toBe(true);
    expect(slotIsTaken(DATE, "11:00", 60, bookings)).toBe(false);
    expect(slotIsBlocked(DATE, "20:30", 60, bookings)).toBe(true);
    expect(slotIsBlocked(DATE, "20:00", 60, bookings)).toBe(false);
  });
});

describe("whatsapp handoff", () => {
  it("includes every booking detail in the Russian message", () => {
    const text = buildBookingMessage({
      specialistName: "Давыденко Юлия Витальевна",
      service: "Пилинг Джесснера",
      duration: 60,
      date: "15 января 2030",
      dayOfWeek: "Вторник",
      time: "10:00",
      endTime: "11:00",
      clientName: "Анна",
      phone: "+7 (999) 123-45-67",
    });

    expect(text).toContain("Специалист: Давыденко Юлия Витальевна");
    expect(text).toContain("Процедура: Пилинг Джесснера");
    expect(text).toContain("Длительность: 60 мин");
    expect(text).toContain("Дата: 15 января 2030 (Вторник)");
    expect(text).toContain("Время: 10:00–11:00");
    expect(text).toContain("Имя: Анна");
    expect(text).toContain("Телефон: +7 (999) 123-45-67");
    expect(text).not.toContain("telegram");
  });
});
