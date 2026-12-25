import { beforeEach, describe, expect, it, vi } from "vitest";

// Unit tests cover the static-site fallback; the Supabase path is exercised
// against the real database in the preview.
vi.mock("@/lib/supabase", () => ({ supabase: null }));

import {
  createBooking,
  getBookedSlots,
  isSlotInPast,
  slotIsBlocked,
  slotIsTaken,
  storageKey,
  type BookingInput,
} from "@/lib/booking";
import { formatTimeRange, slotEnd, TIME_SLOTS } from "@/lib/schedule";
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

  it("shows the calculated start, end and duration", () => {
    expect(formatTimeRange("14:00", 90)).toBe("14:00 – 15:30 (90 мин)");
    expect(formatTimeRange("20:00", 60)).toBe("20:00 – 21:00 (60 мин)");
  });

  it("keeps a separate localStorage schedule per specialist", async () => {
    expect((await createBooking(input)).ok).toBe(true);

    expect((await getBookedSlots("davydenko")).has(`${DATE} 10:00`)).toBe(true);
    expect((await getBookedSlots("svyatova")).size).toBe(0);
    expect(window.localStorage.getItem(storageKey("davydenko"))).toContain(DATE);
  });

  it("rejects a second booking on the same slot", async () => {
    expect((await createBooking(input)).ok).toBe(true);
    expect(await createBooking(input)).toEqual({ ok: false, reason: "taken" });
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

  it("ends the day at 21:00 for 30, 60 and 90 minute procedures", () => {
    // 30 min: 20:30 – 21:00 fits.
    expect(slotIsBlocked(DATE, "20:30", 30, [])).toBe(false);
    // 60 min: 20:00 – 21:00 fits, 20:30 would end at 21:30.
    expect(slotIsBlocked(DATE, "20:00", 60, [])).toBe(false);
    expect(slotIsBlocked(DATE, "20:30", 60, [])).toBe(true);
    // 90 min: 19:30 – 21:00 fits, 20:00 and 20:30 would overrun.
    expect(slotIsBlocked(DATE, "19:30", 90, [])).toBe(false);
    expect(slotIsBlocked(DATE, "20:00", 90, [])).toBe(true);
    expect(slotIsBlocked(DATE, "20:30", 90, [])).toBe(true);
  });

  it("blocks today's slots once their start time has passed", () => {
    const now = new Date(2030, 0, 15, 14, 7);
    expect(isSlotInPast(DATE, "14:00", now)).toBe(true);
    expect(isSlotInPast(DATE, "14:30", now)).toBe(false);
    expect(isSlotInPast("2030-01-14", "20:00", now)).toBe(true);
  });

  it("blocks any slot whose interval overlaps an existing appointment", () => {
    const bookings = [{ id: "b1", ...input, time: "14:00", duration: 90 }];

    // 90-minute booking at 14:00–15:30 blocks every overlapping start,
    // but a back-to-back interval ending at 14:00 stays free.
    expect(slotIsTaken(DATE, "13:30", 60, bookings)).toBe(true);
    expect(slotIsTaken(DATE, "13:00", 90, bookings)).toBe(true);
    expect(slotIsTaken(DATE, "15:00", 30, bookings)).toBe(true);
    expect(slotIsTaken(DATE, "13:00", 60, bookings)).toBe(false);
    expect(slotIsTaken(DATE, "15:30", 30, bookings)).toBe(false);
    // A different day is untouched.
    expect(slotIsTaken("2030-01-16", "14:00", 90, bookings)).toBe(false);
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
    expect(text).toContain("Дата: 15 января 2030 (Вторник)");
    expect(text).toContain("Время: 10:00 – 11:00 (60 мин)");
    expect(text).toContain("Имя: Анна");
    expect(text).toContain("Телефон: +7 (999) 123-45-67");
    expect(text).not.toContain("telegram");
  });
});
