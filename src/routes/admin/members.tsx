import { createFileRoute } from "@tanstack/react-router";
import { Eye } from "lucide-react";
import { AdminLayout } from "@/components/site/AdminLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin/members")({
  component: AdminMembersPage,
  head: () => ({ meta: [{ title: "Members — Admin Portal" }] }),
});

const members = [
  { id: "OMC-MEM-26", name: "Amina Khalid", joined: "April 18, 2026", phone: "080-3444-4444", email: "amina.khalid@email.com" },
  { id: "OMC-MEM-27", name: "Yusuf Rahman", joined: "April 18, 2026", phone: "090-9876-5432", email: "yusuf.rahman@email.com" },
  { id: "OMC-MEM-28", name: "Ustadh Ibraheem Malik", joined: "April 18, 2026", phone: "070-1234-5678", email: "ibraheem.malik@email.com" },
  { id: "OMC-MEM-29", name: "Layla Hassan", joined: "April 18, 2026", phone: "080-8888-2222", email: "layla.hassan@email.com" },
];

function AdminMembersPage() {
  return (
    <AdminLayout title="Members">
      <div className="flex items-center justify-between">
        <p className="text-sm text-primary font-medium">100 registered members</p>
        <Button size="sm" variant="outline">Export as CSV</Button>
      </div>

      <div className="mt-4 rounded-xl border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/30">
              <th className="px-4 py-3 text-left font-semibold text-foreground/70 w-12">SN</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground/70">Full Name</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground/70">Member ID</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground/70">Joined</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground/70">Phone Number</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground/70">Email Address</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground/70">Actions</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member, i) => (
              <tr key={member.id} className="border-b last:border-0 hover:bg-muted/20">
                <td className="px-4 py-3 text-muted-foreground">{i + 1}</td>
                <td className="px-4 py-3">{member.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{member.id}</td>
                <td className="px-4 py-3 text-muted-foreground">{member.joined}</td>
                <td className="px-4 py-3 text-muted-foreground">{member.phone}</td>
                <td className="px-4 py-3 text-muted-foreground">{member.email}</td>
                <td className="px-4 py-3">
                  <button className="text-muted-foreground hover:text-foreground">
                    <Eye className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
