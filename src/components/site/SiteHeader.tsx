import { Link, useLocation } from "@tanstack/react-router";
import { RiHome4Line as Home, RiMenuLine as Menu } from "@remixicon/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  { to: "/", label: "About Us", hash: "about" },
  // { to: "/donate", label: "Donate" },
  { to: "/gallery", label: "Gallery" },
  { to: "/media", label: "Media Library" },
  { to: "/announcements", label: "Announcements" },
  { to: "/", label: "Contact Us", hash: "contact" },
] as const;

export function SiteHeader() {
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollTarget = useRef<string | undefined>(undefined);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function navigationLinks(mobile = false) {
    return (
      <>
        {navItems.map((item) => {
          const sectionHash = "hash" in item ? item.hash : undefined;
          const active = sectionHash
            ? pathname === "/" && hash === sectionHash
            : pathname.startsWith(item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              hash={sectionHash}
              hashScrollIntoView={sectionHash ? { block: "start" } : undefined}
              onClick={(event) => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                if (mobile) {
                  scrollTarget.current = sectionHash;
                  setMenuOpen(false);
                } else if (sectionHash && pathname === "/") {
                  requestAnimationFrame(() =>
                    document.getElementById(sectionHash)?.scrollIntoView({ block: "start" }),
                  );
                }
              }}
              className={cn(
                "rounded-md px-4 text-sm transition-colors",
                mobile ? "py-3" : "py-2",
                active
                  ? "bg-accent text-accent-foreground"
                  : "text-foreground/80 hover:bg-accent/50 hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          );
        })}
        <Link
          to="/membership"
          onClick={() => setMenuOpen(false)}
          className={cn(
            "rounded-md bg-primary px-4 py-4 text-center text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
            mobile ? "mt-4" : "ml-2",
          )}
        >
          Become a member
        </Link>
      </>
    );
  }

  return (
    <header className="bg-brand-cream">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 text-brand-brown">
          <Home className="h-5 w-5" />
          <span className="font-display text-lg font-bold">OMC Portal</span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-2 lg:flex">
          {navigationLinks()}
        </nav>
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="Open navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-md text-brand-brown hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-brown lg:hidden"
            >
              <Menu aria-hidden="true" className="h-6 w-6" />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[85vw] max-w-sm overflow-y-auto bg-brand-cream pt-14 [&>button]:flex [&>button]:h-11 [&>button]:w-11 [&>button]:items-center [&>button]:justify-center"
            onCloseAutoFocus={(event) => {
              if (scrollTarget.current) {
                const contact = document.getElementById(scrollTarget.current);
                scrollTarget.current = undefined;
                if (contact) {
                  event.preventDefault();
                  contact.focus({ preventScroll: true });
                  contact.scrollIntoView({ block: "start" });
                }
              }
            }}
          >
            <SheetHeader className="text-left">
              <SheetTitle className="text-brand-brown">OMC Portal</SheetTitle>
              <SheetDescription>Omole Community Mosque</SheetDescription>
            </SheetHeader>
            <nav aria-label="Mobile navigation" className="mt-8 flex flex-col gap-2">
              {navigationLinks(true)}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
