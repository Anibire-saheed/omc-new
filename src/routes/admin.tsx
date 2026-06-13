import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { isAuthenticated } from "@/lib/auth";

export const Route = createFileRoute("/admin")({
  ssr: false,
  beforeLoad: () => {
    if (typeof window === "undefined") return;
    if (!isAuthenticated()) {
      throw redirect({ to: "/sign-in" });
    }
  },
  component: () => <Outlet />,
});
