import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import { BookingModal } from "./BookingModal";

type BookingContextValue = {
  /** Opens the booking flow, optionally pre-selecting a procedure and phone. */
  openBooking: (procedure?: string, phone?: string) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [procedure, setProcedure] = useState("");
  const [phone, setPhone] = useState("");

  const openBooking = useCallback((p?: string, initialPhone?: string) => {
    setProcedure(p ?? "");
    setPhone(initialPhone ?? "");
    setOpen(true);
  }, []);

  const value = useMemo(() => ({ openBooking }), [openBooking]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingModal open={open} onOpenChange={setOpen} procedure={procedure} initialPhone={phone} />
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside BookingProvider");
  return ctx;
}
