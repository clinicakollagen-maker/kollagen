import { describe, expect, it } from "vitest";

import { formatPhone, isValidPhone, nameError, phoneError } from "@/lib/phone";

describe("phone mask", () => {
  it("formats 10 digits into +7 (XXX) XXX-XX-XX", () => {
    expect(formatPhone("9161234567")).toBe("+7 (916) 123-45-67");
  });
  it("treats a leading 8 as the Russian trunk prefix", () => {
    expect(formatPhone("89161234567")).toBe("+7 (916) 123-45-67");
  });
  it("keeps typing inside the +7 prefix without duplicating 7", () => {
    expect(formatPhone("+7 (91")).toBe("+7 (91");
  });
  it("accepts only complete numbers", () => {
    expect(isValidPhone("+7 (916) 123-45-6")).toBe(false);
    expect(isValidPhone("+7 (916) 123-45-67")).toBe(true);
    expect(phoneError("")).toBe("Укажите номер телефона");
  });
});

describe("name validation", () => {
  it("requires at least two letters", () => {
    expect(nameError("А")).not.toBeNull();
    expect(nameError("Анна")).toBeNull();
    expect(nameError("Anna1")).not.toBeNull();
  });
});
