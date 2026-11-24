import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

/** Confirmation shown inside dark modules after a form is sent. */
export function SuccessState({ className, onReset }: { className?: string; onReset?: () => void }) {
  return (
    <div role="status" className={cn("flex flex-col items-start gap-5 animate-rise", className)}>
      <span className="lumen flex h-12 w-12 items-center justify-center rounded-2xl">
        <Check className="h-5 w-5" />
      </span>
      <p className="display text-3xl md:text-4xl">Заявка принята!</p>
      <p className="text-sm text-steel">Мы скоро свяжемся с вами.</p>
      {onReset ? (
        <button
          type="button"
          onClick={onReset}
          className="micro cursor-pointer border-b border-steel pb-1 text-steel transition-colors hover:text-lumen"
        >
          Отправить ещё одну заявку
        </button>
      ) : null}
    </div>
  );
}
