import { Link } from "@tanstack/react-router";

import { clinic } from "@/lib/clinic";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 md:px-10 md:pt-24">
        <div className="grid gap-12 border-b border-ink-border pb-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="display text-[clamp(3rem,9vw,8rem)]">Aesthetica</p>
            <p className="eyebrow mt-4 text-ink-muted">Clinic · Москва</p>
          </div>
          <nav className="flex flex-col gap-4 md:col-span-3" aria-label="Навигация по сайту">
            <p className="eyebrow text-ink-muted">Навигация</p>
            <Link to="/" hash="services" className="text-sm transition-opacity hover:opacity-60">Услуги и цены</Link>
            <Link to="/" hash="about" className="text-sm transition-opacity hover:opacity-60">О клинике</Link>
            <Link to="/" hash="contacts" className="text-sm transition-opacity hover:opacity-60">Контакты</Link>
            <Link to="/privacy" className="text-sm transition-opacity hover:opacity-60">Политика конфиденциальности</Link>
          </nav>
          <div className="flex flex-col gap-4 md:col-span-3">
            <p className="eyebrow text-ink-muted">Связаться</p>
            <a href={clinic.phoneHref} className="text-sm transition-opacity hover:opacity-60">{clinic.phone}</a>
            <p className="text-sm text-ink-muted">{clinic.address}</p>
            <p className="text-sm text-ink-muted">{clinic.hours}</p>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-8 text-xs leading-relaxed text-ink-muted md:flex-row md:items-center md:justify-between">
          <p>{clinic.legal}</p>
          <p className="shrink-0">© {new Date().getFullYear()} {clinic.name}</p>
        </div>
        <p className="eyebrow border-t border-ink-border py-6 text-center text-ink-muted">
          Имеются противопоказания. Необходима консультация специалиста.
        </p>
      </div>
    </footer>
  );
}
