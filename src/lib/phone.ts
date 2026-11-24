/** Russian phone mask helpers: "+7 (999) 123-45-67". */

/** Extracts the 10-digit national part from any user input. */
export function nationalDigits(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 0) return "";
  const startsWithCountry = raw.trim().startsWith("+7") || digits[0] === "7" || digits[0] === "8";
  return (startsWithCountry ? digits.slice(1) : digits).slice(0, 10);
}

/** Formats a 0–10 digit national number into the +7 mask. Empty input stays empty. */
export function formatNational(n: string): string {
  if (n.length === 0) return "";
  let out = "+7 (" + n.slice(0, 3);
  if (n.length >= 3) out += ")";
  if (n.length > 3) out += " " + n.slice(3, 6);
  if (n.length > 6) out += "-" + n.slice(6, 8);
  if (n.length > 8) out += "-" + n.slice(8, 10);
  return out;
}

export function formatPhone(raw: string): string {
  return formatNational(nationalDigits(raw));
}

export function isValidPhone(value: string): boolean {
  return nationalDigits(value).length === 10;
}

export function phoneError(value: string): string | null {
  if (nationalDigits(value).length === 0) return "Укажите номер телефона";
  if (!isValidPhone(value)) return "Номер должен содержать 10 цифр после +7";
  return null;
}

export function nameError(value: string): string | null {
  const v = value.trim();
  if (v.length === 0) return "Укажите ваше имя";
  if (v.length < 2) return "Имя слишком короткое";
  if (!/^[\p{L}\s'-]+$/u.test(v)) return "Имя может содержать только буквы";
  return null;
}
