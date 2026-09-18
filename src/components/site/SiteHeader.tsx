import { Link, useLocation } from "@tanstack/react-router";
import { Home } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/donate", label: "Donate" },
  { to: "/media", label: "Media Library" },
  { to: "/announcements", label: "Announcements" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function SiteHeader() {
  const { pathname } = useLocation();
  return (
    <header className="bg-brand-cream">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 text-brand-brown">
          <Home className="h-5 w-5" />
          <span className="font-display text-lg font-bold">OMC Portal</span>
        </Link>
        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => {
            const active = pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "rounded-md px-4 py-2 text-sm transition-colors",
                  active
                    ? "bg-accent text-accent-foreground"
                    : "text-foreground/80 hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/membership"
            className="ml-2 rounded-md bg-primary px-4 py-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Become a member
          </Link>
        </nav>
      </div>
    </header>
  );
}
