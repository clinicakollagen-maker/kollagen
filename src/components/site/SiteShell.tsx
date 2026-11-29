import type { ReactNode } from "react";

import { BookingProvider } from "./booking-context";
import { Cursor } from "./Cursor";
import { FloatingWidget } from "./FloatingWidget";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { SmoothScroll } from "./SmoothScroll";
import { TransitionProvider } from "./transition-context";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <TransitionProvider>
      <BookingProvider>
        <SmoothScroll />
        <Cursor />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingWidget />
      </BookingProvider>
    </TransitionProvider>
  );
}
