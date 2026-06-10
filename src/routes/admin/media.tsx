import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { AdminLayout } from "@/components/site/AdminLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin/media")({
  component: AdminMediaPage,
  head: () => ({ meta: [{ title: "Media Library — Admin Portal" }] }),
});

const categories = ["All Media", "Friday Khutbah", "Lecture", "Quran Recitation", "Tafsir"];

const mediaItems = [
  { id: 1, title: "Understanding Tawheed: The Oneness of Allah", speaker: "Sheikh Abdur Raheem", category: "Friday Khutbah", date: "April 18, 2026" },
  { id: 2, title: "Surah Al-Kahf — Complete Recitation", speaker: "Sheikh Sulaiman Moola", category: "Quran Recitation", date: "April 18, 2026" },
  { id: 3, title: "The Life of Prophet Muhammad (PBUH) — Part 12 Ustadh Ibrah …", speaker: "Ustadh Hassan Kenny", category: "Lecture", date: "April 18, 2026" },
  { id: 4, title: "Signs of the Last Day", speaker: "Sheikh Abu Bakr Riebl", category: "Friday Kuthbah", date: "April 18, 2026" },
];

function AdminMediaPage() {
  const [activeCategory, setActiveCategory] = useState("All Media");
  const filtered = activeCategory === "All Media" ? mediaItems : mediaItems.filter((m) => m.category === activeCategory);

  return (
    <AdminLayout title="Media Library">
      <div className="flex items-center justify-between">
        <p className="text-sm text-primary font-medium">{mediaItems.length} published media contents</p>
        <Button size="sm">Add New Media</Button>
      </div>

      <div className="mt-4 flex gap-2 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              activeCategory === cat
                ? "bg-foreground text-background border-foreground"
                : "bg-background text-foreground/70 hover:bg-muted"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/30">
              <th className="px-4 py-3 text-left font-semibold text-foreground/70 w-12">SN</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground/70">Title</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground/70">Speaker / Reciter</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground/70">Category</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground/70">Date published</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground/70">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item, i) => (
              <tr key={item.id} className="border-b last:border-0 hover:bg-muted/20">
                <td className="px-4 py-3 text-muted-foreground">{i + 1}</td>
                <td className="px-4 py-3 max-w-xs truncate">{item.title}</td>
                <td className="px-4 py-3 text-muted-foreground">{item.speaker}</td>
                <td className="px-4 py-3 text-muted-foreground">{item.category}</td>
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
    </AdminLayout>
  );
}
