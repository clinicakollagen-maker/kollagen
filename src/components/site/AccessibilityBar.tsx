import { useEffect, useRef, type ReactNode } from "react";
import { EyeOff } from "lucide-react";

import { cn } from "@/lib/utils";

import { useA11y } from "./a11y-context";

const fonts = [
  { value: "normal", label: "А", title: "Обычный размер шрифта" },
  { value: "medium", label: "А+", title: "Средний размер шрифта" },
  { value: "large", label: "А++", title: "Крупный размер шрифта" },
] as const;

const themes = [
  { value: "bw", label: "Ч/Б", title: "Чёрно-белая схема" },
  { value: "inverse", label: "Инверсия", title: "Белый текст на чёрном фоне" },
  { value: "yellow", label: "Ж/Ч", title: "Жёлтый текст на чёрном фоне" },
] as const;

const spacings = [
  { value: "normal", label: "Стандартный", title: "Стандартный интервал между буквами" },
  { value: "wide", label: "Увеличенный", title: "Увеличенный интервал между буквами" },
] as const;

function Control({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
      <span className="micro text-steel">{label}</span>
      <div role="group" aria-label={label} className="flex flex-wrap items-center gap-1">
        {children}
      </div>
    </div>
  );
}

function ControlButton({
  pressed,
  title,
  onClick,
  children,
  className,
}: {
  pressed?: boolean;
  title?: string;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      title={title}
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "flex h-9 min-w-9 items-center justify-center rounded-lg border px-2.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-lumen focus-visible:outline-none",
        pressed
          ? "border-lumen bg-lumen text-lumen-foreground"
          : "border-hairline bg-transparent text-lumen hover:bg-graphite",
        className,
      )}
    >
      {children}
    </button>
  );
}

/**
 * Sticky «Версия для слабовидящих» panel. Its measured height feeds
 * --a11y-bar-h so the auto-hiding navbar can dock right below it.
 */
export function AccessibilityBar() {
  const a11y = useA11y();
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const bar = barRef.current;
    if (!a11y.active || !bar) {
      root.style.removeProperty("--a11y-bar-h");
      return;
    }
    const measure = () => root.style.setProperty("--a11y-bar-h", `${bar.offsetHeight}px`);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--a11y-bar-h");
    };
  }, [a11y.active]);

  if (!a11y.active) return null;

  return (
    <div
      ref={barRef}
      className="sticky top-0 z-[70] border-b border-hairline bg-obsidian text-lumen"
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-6 gap-y-2 px-3 py-2 md:px-6">
        <Control label="Размер шрифта">
          {fonts.map((option) => (
            <ControlButton
              key={option.value}
              title={option.title}
              pressed={a11y.font === option.value}
              onClick={() => a11y.setFont(option.value)}
            >
              {option.label}
            </ControlButton>
          ))}
        </Control>

        <Control label="Цветовая схема">
          {themes.map((option) => (
            <ControlButton
              key={option.value}
              title={option.title}
              pressed={a11y.theme === option.value}
              onClick={() => a11y.setTheme(a11y.theme === option.value ? "default" : option.value)}
            >
              {option.label}
            </ControlButton>
          ))}
        </Control>

        <Control label="Изображения">
          <ControlButton
            title={a11y.images ? "Скрыть изображения" : "Показать изображения"}
            pressed={a11y.images}
            onClick={() => a11y.setImages(!a11y.images)}
          >
            {a11y.images ? "Вкл" : "Выкл"}
          </ControlButton>
        </Control>

        <Control label="Интервал между буквами">
          {spacings.map((option) => (
            <ControlButton
              key={option.value}
              title={option.title}
              pressed={a11y.spacing === option.value}
              onClick={() => a11y.setSpacing(option.value)}
            >
              {option.label}
            </ControlButton>
          ))}
        </Control>

        <ControlButton
          title="Выключить версию для слабовидящих"
          onClick={a11y.toggle}
          className="ml-auto gap-2 px-3"
        >
          <EyeOff className="h-4 w-4" />
          Обычная версия
        </ControlButton>
      </div>
    </div>
  );
}
