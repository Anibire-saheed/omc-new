import { createFileRoute, Link } from "@tanstack/react-router";
import { Sunrise, Sun, CloudSun, Moon, Star, Users, PlayCircle, Megaphone, Calendar } from "lucide-react";
import heroImg from "@/assets/mosque-hero.jpg";
import lanternImg from "@/assets/announcement-lantern.jpg";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "OMC Portal — Omole Community Mosque" },
      { name: "description", content: "Prayer times, donations, announcements and media library for Omole Community Mosque." },
    ],
  }),
});

const prayers = [
  { name: "Fajr", time: "05:30 AM", iqamah: "05:45 AM", icon: Sunrise },
  { name: "Dhuhr", time: "01:15 PM", iqamah: "01:30 PM", icon: Sun },
  { name: "Asr", time: "04:30 PM", iqamah: "04:45 PM", icon: CloudSun },
  { name: "Maghrib", time: "07:00 PM", iqamah: "07:05 PM", icon: Moon },
  { name: "Isha", time: "08:15 PM", iqamah: "08:30 PM", icon: Star },
];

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
          <div className="rounded-2xl bg-brand-cream p-6 shadow-xl">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-md bg-background text-primary">
                  <Star className="h-4 w-4" />
                </div>
                <h2 className="font-display text-xl font-bold text-foreground">Prayer Times</h2>
                <p className="text-sm text-muted-foreground">
                  10 Dhu'l-Qi'dah 1447 AH <span className="text-foreground/60">(April 27, 2026)</span>
                </p>
              </div>
              <div className="text-sm text-muted-foreground">1:59 am</div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {prayers.map((p) => {
                const Icon = p.icon;
                const active = p.name === "Dhuhr";
                return (
                  <div key={p.name} className={`rounded-xl border bg-background p-4 ${active ? "border-primary ring-1 ring-primary" : "border-transparent"}`}>
                    <Icon className="mb-2 h-5 w-5 text-primary" />
                    <div className="font-semibold">{p.name}</div>
                    <div className="text-lg font-bold">{p.time}</div>
                    <div className="text-xs text-muted-foreground">Iqamah: {p.iqamah}</div>
                  </div>
                );
              })}
            </div>
          </div>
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
        <div className="rounded-2xl bg-brand-cream p-6 md:col-span-2">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md bg-background text-primary">
            <Megaphone className="h-4 w-4" />
          </div>
          <h3 className="font-display text-xl font-bold">Ramadan 2026 Schedule &amp; Taraweeh Programme</h3>
          <p className="mt-2 text-sm text-foreground/80">
            Taraweeh prayers begin on the night of Thursday 30 April. Daily iftar will be served at the mosque from Maghrib. A series of evening lectures on the spiritual dimensions of fasting …
          </p>
          <p className="mt-3 text-xs text-muted-foreground">Posted — April 25, 2026</p>
          <button className="mt-3 rounded-md bg-background px-3 py-1.5 text-sm text-primary hover:bg-background/70">Read more...</button>
          <img src={lanternImg} alt="Ramadan lantern" width={1280} height={720} loading="lazy" className="mt-5 w-full rounded-xl object-cover" />
          <div className="mt-4 flex justify-end">
            <Link to="/announcements" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
              View All Announcements
            </Link>
          </div>
        </div>
        <div className="rounded-2xl bg-card p-6">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md bg-background text-primary">
            <Calendar className="h-4 w-4" />
          </div>
          <h3 className="font-display text-xl font-bold">Important Dates</h3>
          <ul className="mt-4 space-y-4">
            {["Eid al-Fitr", "Hajj", "Eid ul-Adha"].map((label) => (
              <li key={label} className="border-b pb-3 last:border-0">
                <div className="font-semibold text-primary">{label}</div>
                <div className="text-xs text-muted-foreground">10 Dhu'l-Qi'dah 1447 AH (April 27, 2026)</div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteLayout>
  );
}

function FeatureCard({ icon, title, body, cta, to }: { icon: React.ReactNode; title: string; body: string; cta: string; to: string }) {
  return (
    <div className="rounded-2xl bg-brand-cream p-6">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-background text-primary">{icon}</div>
      <h3 className="font-display text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm text-foreground/80">{body}</p>
      <Link to={to} className="mt-4 inline-block rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
        {cta}
      </Link>
    </div>
  );
}
