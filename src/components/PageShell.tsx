import { useState, type ReactNode } from "react";
import { MobileNav } from "./MobileNav";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { WhatsAppWidget } from "./WhatsAppWidget";

export function PageShell({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-site-import-background text-site-import-foreground">
      <SiteHeader onToggleMenu={() => setMobileMenuOpen((open) => !open)} />
      <MobileNav open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      <main className="mx-auto max-w-[1300px] px-4 py-6 md:px-6">{children}</main>
      <SiteFooter />
      <WhatsAppWidget />
    </div>
  );
}
