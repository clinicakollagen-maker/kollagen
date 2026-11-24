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

  return (
    <header className="sticky top-0 z-40 border-b border-foreground bg-background">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-20 md:px-10">
        <Link to="/" className="display text-xl tracking-[0.08em] md:text-2xl">
          {clinic.name}
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {nav.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              className="eyebrow relative py-2 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-foreground after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="editorial" className="hidden sm:inline-flex" onClick={() => openBooking()}>
            Записаться
          </Button>
          <button
            type="button"
            className="flex h-10 w-10 cursor-pointer items-center justify-center border border-foreground md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-foreground bg-background px-5 pb-6 md:hidden">
          <nav className="flex flex-col">
            {nav.map((item) => (
              <Link
                key={item.hash}
                to="/"
                hash={item.hash}
                onClick={() => setMenuOpen(false)}
                className="display border-b border-border py-5 text-3xl"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Button
            variant="editorial"
            size="lg"
            className="mt-6 w-full"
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
