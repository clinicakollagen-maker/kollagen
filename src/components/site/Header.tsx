import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { clinic } from "@/lib/clinic";

import { useBooking } from "./booking-context";

const nav = [
  { label: "Услуги и цены", hash: "services" },
  { label: "О клинике", hash: "about" },
  { label: "Контакты", hash: "contacts" },
] as const;

export function Header() {
  const { openBooking } = useBooking();
  const [menuOpen, setMenuOpen] = useState(false);
  const [brand, ...rest] = clinic.name.split(" ");

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 md:px-6 md:pt-4">
      <div className="module mx-auto flex h-16 max-w-[1440px] items-center justify-between rounded-[22px] pl-5 pr-2 md:h-[72px] md:rounded-[24px] md:pl-7">
        <Link to="/" className="flex items-center gap-3">
          <span className="led" />
          <span className="text-base font-extrabold tracking-[0.14em] md:text-lg">{brand}</span>
          <span className="micro hidden text-steel sm:inline">{rest.join(" ")}</span>
        </Link>

        <nav className="slot hidden items-center gap-1 rounded-2xl p-1 md:flex">
          {nav.map((item, i) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm text-steel transition-colors hover:bg-graphite hover:text-lumen"
            >
              <span className="num text-[0.65rem] opacity-60">0{i + 1}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="lumen" className="hidden h-12 sm:inline-flex" onClick={() => openBooking()}>
            Записаться
          </Button>
          <button
            type="button"
            className="slot flex h-12 w-12 cursor-pointer items-center justify-center rounded-2xl text-lumen md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="module mx-auto mt-2 max-w-[1440px] animate-rise rounded-[22px] p-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {nav.map((item, i) => (
              <Link
                key={item.hash}
                to="/"
                hash={item.hash}
                onClick={() => setMenuOpen(false)}
                className="slot flex items-center justify-between rounded-2xl px-5 py-4 text-lg font-semibold"
              >
                {item.label}
                <span className="num text-xs text-steel">0{i + 1}</span>
              </Link>
            ))}
          </nav>
          <Button
            variant="lumen"
            size="lg"
            className="mt-3 w-full"
            onClick={() => {
              setMenuOpen(false);
              openBooking();
            }}
          >
            Записаться
          </Button>
        </div>
      ) : null}
    </header>
  );
}
