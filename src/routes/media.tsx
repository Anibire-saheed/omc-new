import { createFileRoute } from "@tanstack/react-router";
import { Play, Folder, Search, SlidersHorizontal } from "lucide-react";
import thumb from "@/assets/khutbah-thumb.jpg";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/media")({
  component: MediaPage,
  head: () => ({ meta: [{ title: "Media Library — OMC Portal" }, { name: "description", content: "Sermons, lectures, and Islamic educational content from Omole Community Mosque." }] }),
});

const media = [
  { category: "Friday Khutbah", title: "The Importance of Patience in Difficult Times", speaker: "Sheikh Abdullah Muhammad", date: "April 19, 2026" },
  { category: "Friday Khutbah", title: "Understanding Tawheed: The Oneness of Allah", speaker: "Ustadh Ibrahim Ali", date: "April 19, 2026" },
  { category: "Quran Recitation", title: "Surah Al-Kahf - Complete Recitation", speaker: "Sheikh Abdullah Muhammad", date: "April 19, 2026" },
  { category: "Quran Recitation", title: "Surah Al-Kahf - Complete Recitation", speaker: "Sheikh Abdullah Muhammad", date: "April 19, 2026" },
  { category: "Quran Recitation", title: "Surah Al-Kahf - Complete Recitation", speaker: "Sheikh Abdullah Muhammad", date: "April 19, 2026" },
  { category: "Quran Recitation", title: "Surah Al-Kahf - Complete Recitation", speaker: "Sheikh Abdullah Muhammad", date: "April 19, 2026" },
];

function MediaPage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-7xl px-6 py-10">
        <h1 className="font-display text-4xl font-bold text-brand-brown">Media Library</h1>
        <p className="mt-2 text-brand-brown/80">Access our collection of sermons, lectures, and Islamic educational content</p>

        <div className="mt-6 grid gap-3 rounded-2xl bg-brand-cream p-3 md:grid-cols-[1fr_240px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
            <Input placeholder="Search by title or speaker" className="border-0 bg-transparent pl-10" />
          </div>
          <div className="relative">
            <SlidersHorizontal className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
            <select className="h-9 w-full rounded-md bg-background pl-10 pr-3 text-sm">
              <option>All media</option>
              <option>Friday Khutbah</option>
              <option>Quran Recitation</option>
            </select>
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {media.map((m, i) => (
            <article key={i} className="overflow-hidden rounded-2xl bg-card">
              <div className="relative aspect-video">
                <img src={thumb} alt="" width={1280} height={720} loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Play className="h-14 w-14 rounded-full bg-white/90 p-3 text-foreground" />
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-sm text-primary"><Folder className="h-4 w-4" /> {m.category}</div>
                <h3 className="mt-2 text-base font-bold text-primary">{m.title}</h3>
                <p className="mt-2 text-sm font-semibold">{m.speaker}</p>
                <p className="text-xs text-muted-foreground">{m.date}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
