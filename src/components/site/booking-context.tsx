import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import { BookingModal } from "./BookingModal";

type BookingContextValue = {
  /** Opens the booking flow, optionally pre-selecting a procedure, phone or doctor. */
  openBooking: (procedure?: string, phone?: string, specialistId?: string) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [procedure, setProcedure] = useState("");
  const [phone, setPhone] = useState("");
  const [specialistId, setSpecialistId] = useState("");

  const openBooking = useCallback(
    (p?: string, initialPhone?: string, initialSpecialistId?: string) => {
      setProcedure(p ?? "");
      setPhone(initialPhone ?? "");
      setSpecialistId(initialSpecialistId ?? "");
      setOpen(true);
    },
    [],
  );

  const value = useMemo(() => ({ openBooking }), [openBooking]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingModal
        open={open}
        onOpenChange={setOpen}
        procedure={procedure}
        initialPhone={phone}
        specialistId={specialistId}
      />
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside BookingProvider");
  return ctx;
}
