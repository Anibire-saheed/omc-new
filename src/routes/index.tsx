import { createFileRoute, Link } from "@tanstack/react-router";
import { Users, PlayCircle, Megaphone, Calendar, AlertCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import heroImg from "@/assets/mosque-hero.jpg";
import announcementImg from "@/assets/announcement-speaker.png.asset.json";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PrayerTimesCard } from "@/components/site/PrayerTimesCard";
import { listAnnouncements } from "@/lib/api";
import { useIslamicDates } from "@/hooks/useIslamicDates";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "OMC Portal — Omole Community Mosque" },
      { name: "description", content: "Prayer times, donations, announcements and media library for Omole Community Mosque." },
    ],
  }),
});

function formatDate(d?: string) {
  if (!d) return "";
  const dt = new Date(d);
  if (isNaN(dt.getTime())) return "";
  return dt.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
}

function LatestAnnouncement() {
  const [open, setOpen] = useState(false);
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["home-latest-announcement"],
    queryFn: () => listAnnouncements({ page: 1, limit: 1 }),
  });

  const latest = data?.items[0];

  return (
    <div className="rounded-2xl bg-brand-cream p-[18px] md:col-span-2">
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md bg-background text-primary">
        <Megaphone className="h-4 w-4" />
      </div>

      {isLoading && (
        <div className="space-y-3">
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      )}

      {isError && (
        <div className="flex items-center gap-2 text-sm text-destructive">
          <AlertCircle className="h-4 w-4" />
          {(error as Error)?.message ?? "Failed to load announcement"}
        </div>
      )}

      {!isLoading && !isError && !latest && (
        <p className="text-sm text-muted-foreground">No announcements yet.</p>
      )}

      {latest && (
        <>
          <h3 className="font-display text-xl font-bold">{latest.title}</h3>
          <p className="mt-2 whitespace-pre-line text-sm text-foreground/80 line-clamp-2">
            {latest.content}
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            Posted — {formatDate(latest.createdAt ?? latest.created_at) || "Recently"}
          </p>
          <button
            onClick={() => setOpen(true)}
            className="mt-3 rounded-md bg-background px-4 py-3 text-sm text-primary hover:bg-background/70"
          >
            Read more...
          </button>
          <img
            src={announcementImg.url}
            alt="Community announcement"
            width={1280}
            height={720}
            loading="lazy"
            className="mt-5 w-full rounded-xl object-cover"
          />
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{latest.title}</DialogTitle>
                <DialogDescription>
                  Posted — {formatDate(latest.createdAt ?? latest.created_at) || "Recently"}
                </DialogDescription>
              </DialogHeader>
              <p className="whitespace-pre-line text-sm text-foreground/85">{latest.content}</p>
            </DialogContent>
          </Dialog>
        </>
      )}

      <div className="mt-4 flex justify-end">
        <Link
          to="/announcements"
          className="rounded-md bg-primary px-[18px] py-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          View All Announcements
        </Link>
      </div>
    </div>
  );
}

function ImportantDates() {
  const { data, loading, error } = useIslamicDates(3);

  return (
    <div className="rounded-2xl bg-card p-[18px]">
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md bg-background text-primary">
        <Calendar className="h-4 w-4" />
      </div>
      <h3 className="font-display text-xl font-bold">Important Dates</h3>

      {loading && (
        <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading dates…
        </div>
      )}

      {error && (
        <div className="mt-4 flex items-center gap-2 text-sm text-destructive">
          <AlertCircle className="h-4 w-4" /> {error}
        </div>
      )}

      {!loading && !error && data && data.length === 0 && (
        <p className="mt-4 text-sm text-muted-foreground">No upcoming dates.</p>
      )}

      {data && data.length > 0 && (
        <ul className="mt-4 space-y-4">
          {data.map((h) => (
            <li key={`${h.name}-${h.hijri}`} className="border-b pb-3 last:border-0">
              <div className="font-semibold text-primary">{h.name}</div>
              <div className="text-xs text-muted-foreground">
                {h.hijri} ({h.gregorian})
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Index() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <img src={heroImg} alt="" width={1920} height={1080} className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-black/55" />
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-8 text-center text-white">
          <h1 className="font-display text-4xl font-bold md:text-5xl">Assalam Alaykum!</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm md:text-base text-white/90">
            Welcome to the Omole Community Mosque digital portal. Your hub for spiritual growth, community connection, and supporting our mission.
          </p>
        </div>
        <div className="mx-auto max-w-6xl px-6 pb-12">
          <PrayerTimesCard />
        </div>
      </section>

      {/* Feature cards */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard icon={<Users className="h-5 w-5" />} title="Make a Donation" body="Support the mosque through Zakat, dues, or general donations" cta="Donate!" to="/donate" />
          <FeatureCard icon={<PlayCircle className="h-5 w-5" />} title="Media Library" body="Access recorded sermons, lectures, and educational content" cta="Explore Media" to="/media" />
          <FeatureCard icon={<Megaphone className="h-5 w-5" />} title="Community Announcements" body="Stay updated with the latest news and events from our mosque community" cta="Read Announcements" to="/announcements" />
        </div>
      </section>

      {/* Latest announcement + Important dates */}
      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-16 md:grid-cols-3">
        <LatestAnnouncement />
        <ImportantDates />
      </section>
    </SiteLayout>
  );
}

function FeatureCard({ icon, title, body, cta, to }: { icon: React.ReactNode; title: string; body: string; cta: string; to: string }) {
  return (
    <div className="rounded-2xl bg-brand-cream p-[18px]">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-background text-primary">{icon}</div>
      <h3 className="font-display text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm text-foreground/80">{body}</p>
      <Link to={to} className="mt-4 inline-block rounded-md bg-primary px-[18px] py-4 text-sm font-medium text-primary-foreground hover:bg-primary/90">
        {cta}
      </Link>
    </div>
  );
}
