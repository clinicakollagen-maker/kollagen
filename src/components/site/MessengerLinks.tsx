import { clinic } from "@/lib/clinic";
import { cn } from "@/lib/utils";

const messengers = [
  { label: "WhatsApp", href: clinic.whatsapp },
  { label: "MAX", href: clinic.maxLink },
] as const;

/** Minimalist WhatsApp / MAX pills used in the header and the footer contact block. */
export function MessengerLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-1.5", className)}>
      {messengers.map((m) => (
        <a
          key={m.label}
          href={m.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-9 items-center rounded-full border border-hairline px-3.5 text-xs font-semibold whitespace-nowrap transition-colors hover:border-lumen/40 hover:bg-graphite focus-visible:ring-2 focus-visible:ring-lumen focus-visible:outline-none"
        >
          {m.label}
        </a>
      ))}
    </div>
  );
}
