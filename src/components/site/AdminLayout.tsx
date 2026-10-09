import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouter, useNavigate } from "@tanstack/react-router";
import {
  RiDashboardLine as LayoutDashboard,
  RiMegaphoneLine as Megaphone,
  RiBookShelfLine as Library,
  RiMailLine as Mail,
  RiGroupLine as Users,
  RiLogoutBoxRLine as LogOut,
  RiMenuLine as Menu,
  RiHandCoinLine as HandCoins,
} from "@remixicon/react";
import { clearToken } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  { label: "Overview", to: "/admin", icon: LayoutDashboard },
  { label: "Announcements", to: "/admin/announcements", icon: Megaphone },
  { label: "Media Library", to: "/admin/media", icon: Library },
  { label: "Contact Requests", to: "/admin/contact-requests", icon: Mail },
  { label: "Donate", to: "/admin/donate", icon: HandCoins },
  { label: "Members", to: "/admin/members", icon: Users },
];

export function AdminLayout({ children, title }: { children: ReactNode; title: string }) {
  const router = useRouter();
  const navigate = useNavigate();
  const currentPath = router.state.location.pathname;
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function handleSignOut() {
    setMenuOpen(false);
    clearToken();
    navigate({ to: "/sign-in" });
  }

  const sidebarContent = (
    <>
      <div className="px-6 pt-8 pb-6">
        <p className="text-sm font-bold text-brand-brown">Admin Portal</p>
        <p className="text-xs text-brand-brown/70">Omole Community Mosque</p>
      </div>

      <nav className="flex-1 space-y-0.5 px-3">
        {navItems.map(({ label, to, icon: Icon }) => {
          const isActive =
            to === "/admin"
              ? currentPath === "/admin" || currentPath === "/admin/"
              : currentPath.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                isActive
                  ? " border-brand-brown bg-background/60 font-semibold text-brand-brown"
                  : "text-foreground/70 hover:bg-background/40 hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4 flex-shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="px-6 py-6 border-t border-brand-tan/20">
        <p className="text-xs font-semibold text-foreground">Administrator</p>
        <p className="text-xs text-muted-foreground">admin@omolemasjid.org</p>
        <button
          onClick={handleSignOut}
          className="mt-3 flex items-center gap-2 text-xs font-medium text-destructive hover:underline"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </div>
    </>
  );

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-56 flex-shrink-0 flex-col bg-brand-cream lg:flex">
        {sidebarContent}
      </aside>

      {/* Main content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b px-4 py-6 md:px-8">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="shrink-0 lg:hidden"
                aria-label="Open admin navigation"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="flex w-64 max-w-[85vw] flex-col gap-0 overflow-y-auto bg-brand-cream p-0"
            >
              <SheetTitle className="sr-only">Admin navigation</SheetTitle>
              <SheetDescription className="sr-only">
                Navigate the admin portal or sign out.
              </SheetDescription>
              {sidebarContent}
            </SheetContent>
          </Sheet>
          <div>
            <p className="text-base font-bold text-brand-brown">{title}</p>
            <p className="text-xs text-muted-foreground">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </header>
        <main className="flex-1 px-4 py-6 md:px-8">{children}</main>
      </div>
    </div>
  );
}
