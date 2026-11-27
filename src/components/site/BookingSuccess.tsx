/** Confirmation with animated checkmark shown after a booking is confirmed. */
export function BookingSuccess({
  service,
  date,
  time,
  onReset,
}: {
  service: string;
  date: string;
  time: string;
  onReset?: () => void;
}) {
  return (
    <div role="status" className="flex flex-col items-start gap-5">
      <span className="lumen relative flex h-14 w-14 items-center justify-center rounded-2xl">
        <svg
          className="h-7 w-7 text-[oklch(0.09_0_0)]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path className="booking-check-path" d="M4 12.5l5 5L20 6.5" />
        </svg>
      </span>
      <div>
        <p className="display text-3xl md:text-4xl">Всё готово! Вы записаны</p>
        <p className="mt-3 text-sm leading-relaxed text-steel">
          {service} — {date}, {time}. Мы ждём вас по адресу из раздела «Контакты». Если планы
          изменятся, просто позвоните нам.
        </p>
      </div>
      {onReset ? (
        <button
          type="button"
          onClick={onReset}
          className="micro cursor-pointer border-b border-steel pb-1 text-steel transition-colors hover:text-lumen"
        >
          Записаться ещё раз
        </button>
      ) : null}
    </div>
  );
}
