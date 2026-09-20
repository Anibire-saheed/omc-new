import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  RiGroupLine as Users,
  RiHandCoinLine as HandCoins,
  RiMegaphoneLine as Megaphone,
  RiFilmLine as Film,
} from "@remixicon/react";
import { AdminLayout } from "@/components/site/AdminLayout";
import { listAnnouncements, listMedia, listMembers } from "@/lib/api";

export const Route = createFileRoute("/admin/")({
  component: AdminOverviewPage,
  head: () => ({ meta: [{ title: "Overview — Admin Portal" }] }),
});

// const stats = [
//   { icon: HandCoins, value: "₦1.84M", label: "Donations (April)", sub: "+12% vs last month" },
// ];

function AdminOverviewPage() {
  const membersQuery = useQuery({
    queryKey: ["members", { page: 1, limit: 1 }],
    queryFn: () => listMembers({ page: 1, limit: 1 }),
  });

  const announcementsQuery = useQuery({
    queryKey: ["announcements", { page: 1, limit: 1 }],
    queryFn: () => listAnnouncements({ page: 1, limit: 1 }),
  });

  const mediaQuery = useQuery({
    queryKey: ["media", { page: 1, limit: 1 }],
    queryFn: () => listMedia({ page: 1, limit: 1 }),
  });

  const overviewStats = [
    {
      icon: Users,
      value: membersQuery.isError
        ? "—"
        : membersQuery.data
          ? membersQuery.data.total.toLocaleString()
          : "…",
      label: "Total Members",
      sub: membersQuery.isError
        ? "Unable to load members total"
        : membersQuery.isPending
          ? "Loading members…"
          : "Registered members",
    },
    // ...stats,
    {
      icon: Megaphone,
      value: announcementsQuery.isError
        ? "—"
        : announcementsQuery.data
          ? announcementsQuery.data.total.toLocaleString()
          : "…",
      label: "Announcements",
      sub: announcementsQuery.isError
        ? "Unable to load announcements total"
        : announcementsQuery.isPending
          ? "Loading announcements…"
          : "Total announcements",
    },
    {
      icon: Film,
      value: mediaQuery.isError
        ? "—"
        : mediaQuery.data
          ? mediaQuery.data.total.toLocaleString()
          : "…",
      label: "Media",
      sub: mediaQuery.isError
        ? "Unable to load media total"
        : mediaQuery.isPending
          ? "Loading media…"
          : "Total media items",
    },
  ];

  return (
    <AdminLayout title="Overview">
      <div className="@container">
        <div className="grid grid-cols-1 gap-4 @min-[32rem]:grid-cols-2 @min-[60rem]:grid-cols-4 @min-[32rem]:gap-6">
          {overviewStats.map(({ icon: Icon, value, label, sub }) => (
            <div key={label} className="min-w-0 rounded-xl border bg-card p-6 shadow-sm">
              <Icon className="h-5 w-5 text-primary" />
              <p className="mt-3 text-2xl font-bold">{value}</p>
              <p className="text-sm text-foreground/80">{label}</p>
              <p className="mt-1 text-xs text-muted-foreground">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
