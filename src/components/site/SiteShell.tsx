import type { ReactNode } from "react";

import { A11yProvider } from "./a11y-context";
import { AccessibilityBar } from "./AccessibilityBar";
import { BookingProvider } from "./booking-context";
import { Cursor } from "./Cursor";
import { FloatingWidget } from "./FloatingWidget";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { SmoothScroll } from "./SmoothScroll";

type Props = {
  children: ReactNode;
  /** The top navbar belongs to the landing page; inner pages hide it. */
  showHeader?: boolean;
};

export function SiteShell({ children, showHeader = true }: Props) {
  return (
    <A11yProvider>
      {/* Above the header: the accessibility panel stays pinned to the very top. */}
      <AccessibilityBar />
      <BookingProvider>
        <SmoothScroll />
        <Cursor />
        {showHeader ? <Header /> : null}
        <main>{children}</main>
        <Footer />
        <FloatingWidget />
      </BookingProvider>
    </A11yProvider>
  );
}
