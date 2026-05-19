import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageBanner({ icon, title, subtitle }: { icon: ReactNode; title: string; subtitle?: string }) {
  return (
    <section className="bg-brand-cream">
      <div className="mx-auto max-w-3xl px-6 py-16 text-center">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-background shadow-sm text-primary">
          {icon}
        </div>
        <h1 className="font-display text-4xl font-bold text-brand-brown md:text-5xl">{title}</h1>
        {subtitle && (
          <p className="mx-auto mt-3 max-w-xl text-sm text-brand-brown/80 md:text-base">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
