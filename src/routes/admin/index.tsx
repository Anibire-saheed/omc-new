import { createFileRoute } from "@tanstack/react-router";
import { Users, HandCoins, Megaphone, Mail } from "lucide-react";
import { AdminLayout } from "@/components/site/AdminLayout";

export const Route = createFileRoute("/admin/")({
  component: AdminOverviewPage,
  head: () => ({ meta: [{ title: "Overview — Admin Portal" }] }),
});

const stats = [
  { icon: Users, value: "142", label: "Total Members", sub: "+4 this month" },
  { icon: HandCoins, value: "₦1.84M", label: "Donations (April)", sub: "+12% vs last month" },
  { icon: Megaphone, value: "8", label: "Announcements", sub: "1 published this week" },
  { icon: Mail, value: "50", label: "Messages", sub: "4 unread messages" },
];

function AdminOverviewPage() {
  return (
    <AdminLayout title="Overview">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map(({ icon: Icon, value, label, sub }) => (
          <div key={label} className="rounded-xl border bg-card p-5 shadow-sm">
            <Icon className="h-5 w-5 text-primary" />
            <p className="mt-3 text-2xl font-bold">{value}</p>
            <p className="text-sm text-foreground/80">{label}</p>
            <p className="mt-1 text-xs text-muted-foreground">{sub}</p>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
