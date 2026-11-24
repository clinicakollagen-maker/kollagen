import { useState } from "react";
import { MessageCircle, MessagesSquare, PhoneCall, Send, X } from "lucide-react";

import { clinic } from "@/lib/clinic";
import { cn } from "@/lib/utils";

import { useBooking } from "./booking-context";

const itemClass =
  "flex h-12 items-center gap-3 border border-foreground bg-background px-5 text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:bg-muted";

export function FloatingWidget() {
  const [open, setOpen] = useState(false);
  const { openBooking } = useBooking();

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2 md:bottom-8 md:right-8">
      <div
        className={cn(
          "flex flex-col items-end gap-2 transition-all duration-300",
          open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
        )}
        aria-hidden={!open}
      >
        <a href={clinic.telegram} target="_blank" rel="noreferrer" className={itemClass} tabIndex={open ? 0 : -1}>
          <Send className="h-4 w-4" /> Telegram
        </a>
        <a href={clinic.whatsapp} target="_blank" rel="noreferrer" className={itemClass} tabIndex={open ? 0 : -1}>
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
        <button
          type="button"
          tabIndex={open ? 0 : -1}
          className={cn(itemClass, "cursor-pointer")}
          onClick={() => {
            setOpen(false);
            openBooking();
          }}
        >
          <PhoneCall className="h-4 w-4" /> Обратный звонок
        </button>
      </div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Закрыть меню связи" : "Связаться с клиникой"}
        aria-expanded={open}
        className="shadow-float flex h-16 w-16 cursor-pointer items-center justify-center bg-primary text-primary-foreground transition-transform duration-300 hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <MessagesSquare className="h-6 w-6" />}
      </button>
    </div>
  );
}
