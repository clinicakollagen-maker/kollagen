import type { ReactNode } from "react";

import { BookingProvider } from "./booking-context";
import { FloatingWidget } from "./FloatingWidget";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <BookingProvider>
      <Header />
      <main>{children}</main>
      <Footer />
      <FloatingWidget />
    </BookingProvider>
  );
}
