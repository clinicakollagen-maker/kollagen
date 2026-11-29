import { useState } from "react";
import { MessageCircle, MessagesSquare, PhoneCall, Send, Volume2, VolumeX, X } from "lucide-react";

import { clinic } from "@/lib/clinic";
import { cn } from "@/lib/utils";

import { useSiteSound } from "@/hooks/use-site-sound";
import { useBooking } from "./booking-context";

const itemClass =
  "module flex h-12 cursor-pointer items-center gap-3 rounded-2xl px-5 text-sm font-semibold transition-colors hover:[--module-bg:var(--graphite)]";

export function FloatingWidget() {
  const [open, setOpen] = useState(false);
  const { openBooking } = useBooking();
  const { enabled: soundOn, toggle: toggleSound } = useSiteSound();

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-2 md:bottom-8 md:right-8">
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
          className={itemClass}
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
        onClick={toggleSound}
        aria-label={soundOn ? "Выключить звук" : "Включить звук"}
        aria-pressed={soundOn}
        className="module flex h-12 w-12 cursor-pointer items-center justify-center rounded-2xl transition-colors duration-300 hover:[--module-bg:var(--graphite)]"
      >
        {soundOn ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
      </button>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Закрыть меню связи" : "Связаться с клиникой"}
        aria-expanded={open}
        className="module relative flex h-16 w-16 cursor-pointer items-center justify-center rounded-[22px] transition-colors duration-300 hover:[--module-bg:var(--graphite)]"
      >
        {open ? <X className="h-6 w-6" /> : <MessagesSquare className="h-6 w-6" />}
      </button>
    </div>
  );
}
