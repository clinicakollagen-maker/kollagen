import { forwardRef, type ChangeEvent, type InputHTMLAttributes } from "react";

import { formatNational, nationalDigits } from "@/lib/phone";
import { cn } from "@/lib/utils";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> & {
  value: string;
  onValueChange: (value: string) => void;
};

/** Masked Russian phone field: +7 (___) ___-__-__ */
export const PhoneInput = forwardRef<HTMLInputElement, Props>(
  ({ value, onValueChange, className, ...props }, ref) => {
    function handleChange(e: ChangeEvent<HTMLInputElement>) {
      const raw = e.target.value;
      let n = nationalDigits(raw);
      const native = e.nativeEvent as InputEvent;
      // Deleting a mask character (")", " ", "-") should remove the digit before it.
      if (
        native.inputType?.startsWith("delete") &&
        n === nationalDigits(value) &&
        raw.length < value.length
      ) {
        n = n.slice(0, -1);
      }
      onValueChange(formatNational(n));
    }

    return (
      <input
        ref={ref}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="+7 (___) ___-__-__"
        value={value}
        onChange={handleChange}
        className={cn("field", className)}
        {...props}
      />
    );
  },
);
PhoneInput.displayName = "PhoneInput";
