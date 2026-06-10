import type { ReactNode } from "react";
import { Link, useRouter, useNavigate } from "@tanstack/react-router";
import { LayoutDashboard, Megaphone, Library, Mail, Users, LogOut } from "lucide-react";
import { clearToken } from "@/lib/auth";

const navItems = [
  { label: "Overview", to: "/admin", icon: LayoutDashboard },
  { label: "Announcements", to: "/admin/announcements", icon: Megaphone },
  { label: "Media Library", to: "/admin/media", icon: Library },
  { label: "Contact Requests", to: "/admin/contact-requests", icon: Mail },
  { label: "Members", to: "/admin/members", icon: Users },
];

export function AdminLayout({ children, title }: { children: ReactNode; title: string }) {
  const router = useRouter();
  const navigate = useNavigate();
  const currentPath = router.state.location.pathname;

  function handleSignOut() {
    clearToken();
    navigate({ to: "/sign-in" });
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="flex w-56 flex-shrink-0 flex-col bg-brand-cream">
        <div className="px-6 pt-8 pb-6">
          <p className="text-sm font-bold text-brand-brown">Admin Portal</p>
          <p className="text-xs text-brand-brown/70">Omole Community Mosque</p>
        </div>

        <nav className="flex-1 space-y-0.5 px-3">
          {navItems.map(({ label, to, icon: Icon }) => {
            const isActive = to === "/admin" ? currentPath === "/admin" || currentPath === "/admin/" : currentPath.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? "border-l-2 border-brand-brown bg-background/60 font-semibold text-brand-brown"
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
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col">
        <header className="border-b px-8 py-6">
          <p className="text-base font-bold text-brand-brown">{title}</p>
          <p className="text-xs text-muted-foreground">
            {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </header>
        <main className="flex-1 px-8 py-6">{children}</main>
      </div>
    </div>
  );
}
