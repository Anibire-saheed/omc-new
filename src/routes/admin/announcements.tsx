import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AdminLayout } from "@/components/site/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { createAnnouncement } from "@/lib/api";

export const Route = createFileRoute("/admin/announcements")({
  component: AdminAnnouncementsPage,
  head: () => ({ meta: [{ title: "Announcements — Admin Portal" }] }),
});

const initialAnnouncements = [
  { id: 1, title: "Community Iftar — Sponsorship Opportunities", date: "April 18, 2026" },
  { id: 2, title: "Youth Islamic Studies Class Starting May 1st", date: "April 18, 2026" },
  { id: 3, title: "Charity Drive for Displaced Families", date: "April 18, 2026" },
  { id: 4, title: "Eid al-Fitr Volunteer Call", date: "April 18, 2026" },
];

function AdminAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState(initialAnnouncements);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast.error("Title and content are required.");
      return;
    }

    setLoading(true);
    try {
      const { ok, data } = await createAnnouncement(title.trim(), content.trim());
      if (ok) {
        toast.success(data.message ?? "Announcement created successfully");
        setAnnouncements((prev) => [
          ...prev,
          { id: Date.now(), title: title.trim(), date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) },
        ]);
        setTitle("");
        setContent("");
        setOpen(false);
      } else {
        toast.error(data.message ?? "Failed to create announcement");
      }
    } catch {
      toast.error("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AdminLayout title="Announcements">
      <div className="flex items-center justify-between">
        <p className="text-sm text-primary font-medium">{announcements.length} published announcements</p>
        <Button size="sm" onClick={() => setOpen(true)}>Create New Announcement</Button>
      </div>

      <div className="mt-4 rounded-xl border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/30">
              <th className="px-4 py-3 text-left font-semibold text-foreground/70 w-12">SN</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground/70">Title</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground/70">Date published</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground/70">Actions</th>
            </tr>
          </thead>
          <tbody>
            {announcements.map((item, i) => (
              <tr key={item.id} className="border-b last:border-0 hover:bg-muted/20">
                <td className="px-4 py-3 text-muted-foreground">{i + 1}</td>
                <td className="px-4 py-3">{item.title}</td>
                <td className="px-4 py-3 text-muted-foreground">{item.date}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button className="text-muted-foreground hover:text-foreground">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button className="text-destructive hover:text-destructive/80">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Create New Announcement</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <Label htmlFor="ann-title">Title</Label>
              <Input
                id="ann-title"
                placeholder="Announcement title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={loading}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ann-content">Content</Label>
              <Textarea
                id="ann-content"
                placeholder="Write your announcement here…"
                rows={5}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                disabled={loading}
                required
              />
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={loading}>
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Publishing…" : "Publish"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
