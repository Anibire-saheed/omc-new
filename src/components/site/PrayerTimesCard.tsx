import { Sunrise, Sun, CloudSun, Moon, Star, AlertCircle } from "lucide-react";
import { usePrayerTimes, type PrayerName } from "@/hooks/usePrayerTimes";
import { cn } from "@/lib/utils";

const ICONS: Record<PrayerName, React.ComponentType<{ className?: string }>> = {
  Fajr: Sunrise,
  Dhuhr: Sun,
  Asr: CloudSun,
  Maghrib: Moon,
  Isha: Star,
};

export function PrayerTimesCard() {
  const { data, loading, error } = usePrayerTimes();
  const now = new Date();
  const clock = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="rounded-2xl bg-brand-cream p-6 shadow-xl">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-md bg-background text-primary">
            <Star className="h-4 w-4" />
          </div>
          <h2 className="font-display text-xl font-bold text-foreground">Prayer Times</h2>
          {loading && <p className="text-sm text-muted-foreground">Loading dates…</p>}
          {data && (
            <p className="text-sm text-muted-foreground">
              {data.hijri.formatted}{" "}
              <span className="text-foreground/60">({data.gregorianFormatted})</span>
            </p>
          )}
        </div>
        <div className="text-sm text-muted-foreground">{clock}</div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-lg bg-background p-4 text-sm text-destructive">
          <AlertCircle className="h-4 w-4" /> {error}
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {loading && !data
          ? Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-24 animate-pulse rounded-xl bg-background/60" />
            ))
          : data?.prayers.map((p) => {
              const Icon = ICONS[p.name];
              const active = data.active === p.name;
              return (
                <div
                  key={p.name}
                  className={cn(
                    "rounded-xl border p-4 transition-all duration-300",
                    active
                      ? "border-primary bg-primary text-primary-foreground shadow-lg scale-[1.02]"
                      : "border-transparent bg-background",
                  )}
                  aria-current={active ? "true" : undefined}
                >
                  <Icon className={cn("mb-2 h-5 w-5", active ? "text-primary-foreground" : "text-primary")} />
                  <div className="font-semibold">{p.name}</div>
                  <div className="text-lg font-bold">{p.display}</div>
                  <div className={cn("text-xs", active ? "text-primary-foreground/80" : "text-muted-foreground")}>
                    {active ? "Current prayer" : "Upcoming"}
                  </div>
                </div>
              );
            })}
      </div>

      {data?.timezone && (
        <p className="mt-3 text-right text-xs text-muted-foreground">Times for {data.timezone}</p>
      )}
    </div>
  );
}
