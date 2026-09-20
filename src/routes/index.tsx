import { createFileRoute, Link } from "@tanstack/react-router";
import {
  RiGroupLine as Users,
  RiMegaphoneLine as Megaphone,
  RiErrorWarningLine as AlertCircle,
} from "@remixicon/react";
import { Fragment, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import heroImg from "@/assets/mosque-hero.jpg";
import donationImg from "@/assets/community-donation.png";
import communityImg from "@/assets/community-announcements.png";
import { SiteLayout } from "@/components/site/SiteLayout";
import { AboutSection } from "@/components/site/AboutSection";
import { ContactSection } from "@/components/site/ContactSection";
import { PrayerTimesCard } from "@/components/site/PrayerTimesCard";
import { HomeFeature, MediaLibraryFeature } from "@/components/site/MediaLibraryFeature";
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
      {
        name: "description",
        content:
          "Prayer times, donations, announcements and media library for Omole Community Mosque.",
      },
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
  const [selected, setSelected] = useState<{
    title: string;
    content: string;
    createdAt?: string;
    created_at?: string;
  } | null>(null);
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["home-announcements"],
    queryFn: () => listAnnouncements({ page: 1, limit: 5 }),
  });

  const items = data?.items ?? [];

  return (
    <div className="py-4 border-y border-primary/16">
      <p className="text-md font-bold">Announcements:</p>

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
        <div className="mt-2 flex items-center gap-4">
          {/* Auto-scrolling announcements ticker */}
          <div className="group relative min-w-0 flex-1 overflow-hidden">
            <div className="flex w-max items-center animate-[ticker-scroll_40s_linear_infinite] group-hover:[animation-play-state:paused]">
              <StripItems items={items} onSelect={setSelected} />
              <StripItems items={items} onSelect={setSelected} hidden />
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

function truncateDetails(s?: string, max = 120) {
  if (!s) return "";
  const clean = s.replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max).trimEnd()}…` : clean;
}

function StripItems({
  items,
  onSelect,
  hidden,
}: {
  items: { id: string; title: string; content: string; createdAt?: string; created_at?: string }[];
  onSelect: (it: {
    title: string;
    content: string;
    createdAt?: string;
    created_at?: string;
  }) => void;
  hidden?: boolean;
}) {
  return (
    <div className="flex items-center" aria-hidden={hidden || undefined}>
      {items.map((it, i) => (
        <Fragment key={`${it.id}-${i}`}>
          {i > 0 && (
            <span className="shrink-0 text-primary/40" aria-hidden>
              |
            </span>
          )}
          <button
            type="button"
            onClick={() => onSelect(it)}
            className="shrink-0 whitespace-nowrap px-5 text-sm transition-colors hover:text-primary"
          >
            <span className="font-bold text-primary">{it.title}:</span>{" "}
            <span className="text-foreground/85">{truncateDetails(it.content)}</span>
          </button>
        </Fragment>
      ))}
    </div>
  );
}

function Index() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative isolate overflow-hidden min-h-[90vh] py-14 md:h-[90vh] md:py-0">
        <img
          src={heroImg}
          alt=""
          width={1920}
          className="absolute inset-0 -z-10 w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-black/50" />
        <div className="h-full items-center grid w-full">
          <div>
            <div className="mx-auto max-w-6xl px-6 pb-8 text-center text-white">
              <h1 className="font-display text-4xl font-bold md:text-5xl">Assalam Alaykum!</h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm md:text-base text-white/90">
                Welcome to the Omole Community Mosque digital portal. Your hub for spiritual growth,
                community connection, and supporting our mission.
              </p>
            </div>
            <div className="mx-auto max-w-6xl px-6">
              <PrayerTimesCard />
            </div>
          </div>
        </div>
      </section>

      {/* Announcements strip */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <AnnouncementsStrip />
      </section>

      <AboutSection />

      <MediaLibraryFeature />

      <HomeFeature
        id="donation-heading"
        grayBackground
        image={donationImg}
        imageAlt="A Muslim man handing a food donation box to another Muslim man"
        illustration
        compactCaption
        imageRight
        icon={<Users aria-hidden="true" className="mb-2 h-5 w-5" />}
        caption="Give with purpose"
        captionBody="Your generosity helps our mosque and community grow together."
        label="Make a Donation"
        heading="A little kindness —"
        emphasis="a lasting difference."
        description="Support the place where we pray, learn, and come together. Your contributions help maintain our mosque, sustain community programs, and support those in need."
        points={[
          "Contribute through Zakat, membership dues, or a general donation.",
          "Help keep our shared spaces welcoming for everyone in the community.",
        ]}
        to="/donate"
        cta="Make a Donation"
      />

      <HomeFeature
        id="community-announcements-heading"
        image={communityImg}
        imageAlt="Muslim community members sharing updates at a mosque notice board"
        illustration
        compactCaption
        icon={<Megaphone aria-hidden="true" className="mb-2 h-5 w-5" />}
        caption="Stay connected"
        captionBody="The latest news and reminders from your mosque community, in one place."
        label="Community Announcements"
        heading="Keep up with"
        emphasis="your community."
        description="Be part of what is happening at Omole Community Mosque. Find the latest announcements, community news, and updates to help you stay informed and involved."
        points={[
          "Read updates about upcoming events and activities at the mosque.",
          "Stay informed about important notices and opportunities to take part.",
        ]}
        to="/announcements"
        cta="Read Announcements"
      />

      <ContactSection />
    </SiteLayout>
  );
}
