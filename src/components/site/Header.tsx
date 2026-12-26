import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Eye, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { clinic } from "@/lib/clinic";

import { useA11y } from "./a11y-context";
import { useBooking } from "./booking-context";
import { MessengerLinks } from "./MessengerLinks";

const nav = [
  { label: "Услуги и цены", hash: "services" },
  { label: "Подбор услуг", hash: "explorer" },
  { label: "О клинике", hash: "about" },
  { label: "Контакты", hash: "contacts" },
] as const;

export function Header() {
  const { openBooking } = useBooking();
  const { active: a11yActive, toggle: toggleA11y } = useA11y();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      const goingDown = y > lastScrollY.current;
      const moved = Math.abs(y - lastScrollY.current) > 2;
      if (moved) {
        setHidden(goingDown && y > 120);
        lastScrollY.current = y;
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="site-header sticky top-0 z-40 px-3 pt-3 md:px-6 md:pt-4"
      data-hidden={menuOpen ? false : hidden}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between rounded-[22px] bg-obsidian pl-5 pr-2 text-lumen md:h-[72px] md:rounded-[24px] md:pl-7">
        <Link to="/" className="flex items-center">
          {/* White lockup on a transparent background, so it sits on the dark bar. */}
          <img
            src={`${import.meta.env.BASE_URL}images/logo-white.png`}
            alt={clinic.name}
            width={247}
            height={56}
            className="h-8 w-auto md:h-9"
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              className="flex items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2.5 text-sm text-steel transition-colors hover:bg-graphite hover:text-lumen"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleA11y}
            aria-pressed={a11yActive}
            aria-label={a11yActive ? "Обычная версия" : "Версия для слабовидящих"}
            title={a11yActive ? "Обычная версия" : "Версия для слабовидящих"}
            className="slot flex h-12 shrink-0 items-center gap-2 rounded-2xl px-3 text-xs font-semibold text-lumen transition-colors hover:bg-graphite focus-visible:ring-2 focus-visible:ring-lumen focus-visible:outline-none lg:px-4"
          >
            <Eye className="h-4 w-4 shrink-0" />
            <span className="hidden whitespace-nowrap lg:inline">
              {a11yActive ? "Обычная версия" : "Версия для слабовидящих"}
            </span>
          </button>
          <Button
            variant="lumen"
            className="hidden h-12 sm:inline-flex"
            onClick={() => openBooking()}
          >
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
        <div className="mx-auto mt-2 max-w-[1440px] animate-rise rounded-[22px] bg-obsidian p-3 text-lumen md:hidden">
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
          <MessengerLinks className="mt-1 justify-center" />
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              toggleA11y();
            }}
            aria-pressed={a11yActive}
            className="slot mt-1 flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-sm font-semibold"
          >
            <Eye className="h-4 w-4" />
            {a11yActive ? "Обычная версия" : "Версия для слабовидящих"}
          </button>
        </div>
      ) : null}
    </header>
  );
}
