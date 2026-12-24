import { useEffect, useState } from "react";
import { ArrowUpRight, MessageCircle, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { clinic } from "@/lib/clinic";
import { formatTimeRange } from "@/lib/schedule";

type Props = {
  specialist: string;
  service: string;
  duration: number;
  date: string;
  dayOfWeek: string;
  time: string;
  clientName: string;
  whatsappHref: string;
  /** Plain-text booking summary, copied for the MAX handoff. */
  message: string;
  onDone: () => void;
};

/**
 * Post-booking confirmation: the ring and checkmark draw themselves in with
 * stroke-dashoffset (CSS), followed by a summary and the WhatsApp handoff.
 */
export function BookingSuccess({
  specialist,
  service,
  duration,
  date,
  dayOfWeek,
  time,
  clientName,
  whatsappHref,
  message,
  onDone,
}: Props) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 6000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  /** MAX has no prefill URL, so the summary is copied and the chat opens. */
  async function copySummary() {
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      const area = document.createElement("textarea");
      area.value = message;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    setCopied(true);
  }

  const rows = [
    { label: "Специалист", value: specialist },
    { label: "Услуга", value: service },
    { label: "Дата", value: `${date}, ${dayOfWeek}` },
    { label: "Время", value: formatTimeRange(time, duration) },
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
        Если чат не открылся — напишите нам по кнопке ниже.
      </p>

      <dl className="slot space-y-3 rounded-2xl px-5 py-4">
        {rows.map((row) => (
          <div key={row.label} className="flex items-baseline justify-between gap-6">
            <dt className="micro shrink-0 text-steel">{row.label}</dt>
            <dd className="text-right text-sm font-medium">{row.value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-2">
        <Button asChild variant="lumen" size="lg" className="w-full">
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <MessageCircle />
            Отправить в WhatsApp
            <ArrowUpRight />
          </a>
        </Button>
        <Button asChild variant="slot" size="lg" className="w-full">
          <a
            href={clinic.maxLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              void copySummary();
            }}
          >
            <Send />
            Отправить в MAX
            <ArrowUpRight />
          </a>
        </Button>
        {copied ? (
          <p
            role="status"
            className="rounded-2xl border border-hairline bg-graphite px-4 py-3 text-center text-xs font-medium"
          >
            Текст заявки скопирован — вставьте в чат
          </p>
        ) : null}
        <button
          type="button"
          onClick={onDone}
          className="self-center text-sm text-steel underline-offset-4 transition-colors hover:text-lumen hover:underline"
        >
          Готово
        </button>
      </div>
    </div>
  );
}
