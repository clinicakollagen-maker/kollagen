import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

export function SuccessState({ className, onReset }: { className?: string; onReset?: () => void }) {
  return (
    <div role="status" className={cn("flex flex-col items-start gap-5 animate-rise", className)}>
      <span className="flex h-12 w-12 items-center justify-center bg-primary text-primary-foreground">
        <Check className="h-5 w-5" />
      </span>
      <p className="display text-3xl md:text-4xl">Заявка принята!</p>
      <p className="text-sm text-muted-foreground">Мы скоро свяжемся с вами.</p>
      {onReset ? (
        <button
          type="button"
          onClick={onReset}
          className="eyebrow cursor-pointer border-b border-foreground pb-1 transition-opacity hover:opacity-60"
        >
          Отправить ещё одну заявку
        </button>
      ) : null}
    </div>
  );
}
