import { Link } from "@tanstack/react-router";

import { clinic } from "@/lib/clinic";

import { usePageTransition } from "./transition-context";

const nav = [
  { label: "Услуги и цены", hash: "services" },
  { label: "О клинике", hash: "about" },
  { label: "Контакты", hash: "contacts" },
] as const;

export function Footer() {
  const [brand, ...rest] = clinic.name.split(" ");
  const { navigateWithTransition } = usePageTransition();

  return (
    <footer className="relative z-50 px-3 pb-3 md:px-6 md:pb-6">
      <div className="module mx-auto max-w-[1440px] overflow-hidden rounded-[32px] md:rounded-[36px]">
        <div className="relative px-6 pt-14 md:px-12 md:pt-20">
          <div className="relative grid gap-12 border-b border-hairline pb-14 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="display text-[clamp(3rem,10vw,9rem)] font-extrabold">{brand}</p>
              <p className="micro mt-5 flex items-center gap-2 text-steel"> {rest.join(" ")} · Москва
              </p>
            </div>
            <nav className="flex flex-col gap-4 md:col-span-3" aria-label="Навигация по сайту">
              <p className="micro text-steel">Навигация</p>
              {nav.map((item) => (
                <Link
                  key={item.hash}
                  to="/"
                  hash={item.hash}
                  className="flex items-center gap-3 text-sm transition-opacity hover:opacity-60"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/privacy"
                onClick={(event) => {
                  // Let modified clicks open the route normally; a plain click gets the curtain.
                  if (
                    event.defaultPrevented ||
                    event.metaKey ||
                    event.ctrlKey ||
                    event.shiftKey ||
                    event.altKey ||
                    event.button !== 0
                  ) {
                    return;
                  }
                  event.preventDefault();
                  navigateWithTransition("/privacy");
                }}
                className="relative inline-block cursor-pointer self-start text-start text-sm tracking-[0.01em] transition-[letter-spacing] duration-500 hover:tracking-[0.09em] focus-visible:ring-2 focus-visible:ring-lumen focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian focus-visible:outline-none"
              >
                Политика конфиденциальности
              </Link>
            </nav>
            <div className="flex flex-col gap-4 md:col-span-3">
              <p className="micro text-steel">Связаться</p>
              <a href={clinic.phoneHref} className="num text-lg transition-opacity hover:opacity-60">
                {clinic.phone}
              </a>
              <p className="text-sm text-steel">{clinic.address}</p>
              <p className="num text-xs text-steel">{clinic.hours}</p>
            </div>
          </div>

          <div className="flex flex-col gap-4 py-8 text-xs leading-relaxed text-steel md:flex-row md:items-center md:justify-between">
            <p>{clinic.legal}</p>
            <p className="num shrink-0">
              © {new Date().getFullYear()} {clinic.name}
            </p>
          </div>
        </div>
        <div className="slot micro flex items-center justify-center gap-3 px-6 py-5 text-center text-steel">
          Имеются противопоказания. Необходима консультация специалиста.
        </div>
      </div>
    </footer>
  );
}
