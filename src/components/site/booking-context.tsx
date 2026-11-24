import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import { BookingModal } from "./BookingModal";

type BookingContextValue = { openBooking: (procedure?: string) => void };

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [procedure, setProcedure] = useState("");

  const openBooking = useCallback((p?: string) => {
    setProcedure(p ?? "");
    setOpen(true);
  }, []);

  const value = useMemo(() => ({ openBooking }), [openBooking]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingModal open={open} onOpenChange={setOpen} procedure={procedure} />
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside BookingProvider");
  return ctx;
}
