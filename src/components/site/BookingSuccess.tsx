import { Button } from "@/components/ui/button";

type Props = {
  service: string;
  date: string;
  dayOfWeek: string;
  time: string;
  clientName: string;
  onDone: () => void;
};

/**
 * Post-booking confirmation: the ring and checkmark draw themselves in with
 * stroke-dashoffset (CSS), followed by a summary of the appointment.
 */
export function BookingSuccess({ service, date, dayOfWeek, time, clientName, onDone }: Props) {
  const rows = [
    { label: "Услуга", value: service },
    { label: "Дата", value: `${date}, ${dayOfWeek}` },
    { label: "Время", value: time },
    { label: "Имя", value: clientName },
  ];

  return (
    <div role="status" className="booking-success flex flex-col gap-6">
      <span className="flex h-16 w-16 items-center justify-center">
        <svg viewBox="0 0 56 56" className="h-16 w-16" aria-hidden="true" fill="none">
          <circle
            className="booking-check-ring"
            cx="28"
            cy="28"
            r="26"
            stroke="oklch(0.78 0.15 165)"
            strokeWidth="2"
          />
          <path
            className="booking-check-path"
            d="M17 29l7.5 7.5L39 21"
            stroke="#ffffff"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <p className="text-sm leading-relaxed text-steel">
        Мы перезвоним в течение 10 минут, чтобы подтвердить время визита.
      </p>

      <dl className="slot space-y-3 rounded-2xl px-5 py-4">
        {rows.map((row) => (
          <div key={row.label} className="flex items-baseline justify-between gap-6">
            <dt className="micro shrink-0 text-steel">{row.label}</dt>
            <dd className="text-right text-sm font-medium">{row.value}</dd>
          </div>
        ))}
      </dl>

      <Button variant="lumen" size="lg" className="w-full" onClick={onDone}>
        Готово
      </Button>
    </div>
  );
}
