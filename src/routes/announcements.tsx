import { createFileRoute } from "@tanstack/react-router";
import { Megaphone, Calendar } from "lucide-react";
import { PageBanner, SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/announcements")({
  component: AnnouncementsPage,
  head: () => ({ meta: [{ title: "Announcements — OMC Portal" }, { name: "description", content: "Latest news, notices, and updates from Omole Community Mosque." }] }),
});

const items = [
  {
    date: "April 19, 2026",
    title: "Ramadan 2026 Schedule Announced",
    body: "We are pleased to announce our Ramadan 2026 schedule. Taraweeh prayers will begin on April 30th immediately after Isha prayer. The daily iftar programme will be available for all community members. Please register in advance if you plan to break your fast at the mosque.",
    highlighted: true,
  },
  {
    date: "April 18, 2026",
    title: "Community Iftar — Sponsorship Opportunities",
    body: "Join us in sponsoring daily iftar meals throughout Ramadan. Each sponsorship covers iftar for approximately 100 community members. Your generous contribution ensures no one breaks their fast alone. Contact the mosque office to reserve your preferred date.",
  },
  {
    date: "April 18, 2026",
    title: "Youth Islamic Studies Class Starting May 1st",
    body: "New Saturday morning Islamic studies classes for youth ages 12-18 begin on May 1st from 9:00 AM to 11:00 AM. Topics include Quran memorisation, Islamic history, and contemporary issues. Spaces are limited — register through the member portal.",
  },
  {
    date: "April 18, 2026",
    title: "Janazah Notice — Muslim Sister",
    body: "Inna lillahi wa inna ilayhi raji'un. Muslim Sister has passed away. Janazah prayer will be held after Dhuhr prayer at 2:00 PM. May Allah grant her Jannah and give patience and comfort to her family.",
  },
];

function AnnouncementsPage() {
  return (
    <SiteLayout>
      <PageBanner
        icon={<Megaphone className="h-6 w-6" />}
        title="Announcements"
        subtitle="Stay informed with the latest news, notices, and updates from Omole Community Mosque."
      />
      <section className="mx-auto max-w-3xl space-y-5 px-6 py-12">
        {items.map((it, i) => (
          <article key={i} className={`rounded-2xl bg-card p-6 ${it.highlighted ? "border-b-4 border-primary" : ""}`}>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" /> {it.date}
            </div>
            <h3 className="mt-2 text-lg font-bold">{it.title}</h3>
            <p className="mt-2 text-sm text-foreground/85">{it.body}</p>
          </article>
        ))}
      </section>
    </SiteLayout>
  );
}
