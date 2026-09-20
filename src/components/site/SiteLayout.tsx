import type { ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { RiArrowLeftLine as ArrowLeft } from "@remixicon/react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function SiteLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const showBackLink = ["/donate", "/media", "/announcements", "/membership"].includes(
    pathname.replace(/\/$/, ""),
  );
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        {showBackLink && (
          <div className="mx-auto max-w-7xl px-6 pt-6 md:hidden">
            <Link
              to="/"
              aria-label="Back to home"
              className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-brand-brown hover:bg-brand-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-brown"
            >
              <ArrowLeft aria-hidden="true" className="h-5 w-5" />
            </Link>
          </div>
        )}
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

export function PageBanner({
  icon,
  title,
  subtitle,
}: {
  icon: ReactNode;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-brand-cream">
      <div className="mx-auto max-w-3xl px-6 py-16 text-center">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-background shadow-sm text-primary">
          {icon}
        </div>
        <h1 className="font-display text-4xl font-bold text-brand-brown md:text-5xl">{title}</h1>
        {subtitle && (
          <p className="mx-auto mt-3 max-w-xl text-sm text-brand-brown/80 md:text-base">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
