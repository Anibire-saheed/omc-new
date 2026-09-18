import { createFileRoute, Link } from "@tanstack/react-router";
import { Users, PlayCircle, Megaphone, AlertCircle } from "lucide-react";
import { Fragment, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import heroImg from "@/assets/mosque-hero.jpg";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PrayerTimesCard } from "@/components/site/PrayerTimesCard";
import { listAnnouncements } from "@/lib/api";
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

function AnnouncementsStrip() {
  const [selected, setSelected] = useState<{ title: string; content: string; createdAt?: string; created_at?: string } | null>(null);
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["home-announcements"],
    queryFn: () => listAnnouncements({ page: 1, limit: 5 }),
  });

  const items = data?.items ?? [];

  return (
    <div className="rounded-2xl bg-brand-cream p-[18px]">
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md bg-background text-primary">
        <Megaphone className="h-4 w-4" />
      </div>
      <h3 className="font-display text-xl font-bold">Announcements</h3>

      {isLoading && (
        <div className="mt-3 flex items-center gap-4">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-5 w-52" />
        </div>
      )}

      {isError && (
        <div className="mt-3 flex items-center gap-2 text-sm text-destructive">
          <AlertCircle className="h-4 w-4" />
          {(error as Error)?.message ?? "Failed to load announcements"}
        </div>
      )}

      {!isLoading && !isError && items.length === 0 && (
        <p className="mt-3 text-sm text-muted-foreground">No announcements yet.</p>
      )}

      {items.length > 0 && (
        <div className="mt-3 flex items-center gap-4">
          {/* Scrolling announcements */}
          <div className="min-w-0 flex-1 overflow-x-auto pb-2 [scrollbar-width:thin] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-primary/40 [&::-webkit-scrollbar-track]:bg-transparent">
            <div className="flex items-center">
              {items.map((it, i) => (
                <Fragment key={it.id}>
                  {i > 0 && <div className="h-6 w-px shrink-0 bg-primary/30" aria-hidden />}
                  <button
                    type="button"
                    onClick={() => setSelected(it)}
                    className="shrink-0 whitespace-nowrap px-5 text-sm font-medium text-foreground/85 transition-colors hover:text-primary"
                  >
                    {it.title}
                  </button>
                </Fragment>
              ))}
            </div>
          </div>

          {/* Static "See more" */}
          <Link
            to="/announcements"
            className="shrink-0 border-l border-primary/30 py-1 pl-4 text-sm font-semibold text-primary hover:underline"
          >
            See more
          </Link>
        </div>
      )}

      {/* Read-more modal */}
      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[80vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selected?.title}</DialogTitle>
            <DialogDescription>
              Posted — {formatDate(selected?.createdAt ?? selected?.created_at) || "Recently"}
            </DialogDescription>
          </DialogHeader>
          <p className="whitespace-pre-line text-sm text-foreground/85">{selected?.content}</p>
        </DialogContent>
      </Dialog>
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

      {/* Announcements strip */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <AnnouncementsStrip />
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
