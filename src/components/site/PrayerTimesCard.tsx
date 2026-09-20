import {
  RiSunFoggyLine as Sunrise,
  RiSunLine as Sun,
  RiSunCloudyLine as CloudSun,
  RiMoonClearLine as Moon,
  RiStarLine as Star,
  RiErrorWarningLine as AlertCircle,
} from "@remixicon/react";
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
    <div className="rounded-xl bg-brand-cream p-6">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h2 className="font-display text-[12px] font-extrabold text-foreground">Prayer Times</h2>
          {loading && <p className="text-sm text-muted-foreground">Loading dates…</p>}
          {data && (
            <p className="text-sm text-muted-foreground">
              {data.hijri.formatted}{" "}
              <span className="text-foreground/60">({data.gregorianFormatted})</span>
            </p>
          )}
        </div>
        <div className="min-w-0 text-right">
          <div className="whitespace-nowrap text-sm text-muted-foreground">{clock}</div>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-lg bg-background p-4 text-sm text-destructive">
          <AlertCircle className="h-4 w-4" /> {error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {loading && !data
          ? Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-24 animate-pulse rounded-xl bg-background/60" />
            ))
          : data?.prayers.map((p, i) => {
              const Icon = ICONS[p.name];
              const active = data.active === p.name;
              const last = i === data.prayers.length - 1;
              return (
                <div
                  key={p.name}
                  className={cn(
                    "rounded-xl border-2 bg-background p-4 transition-all duration-300",
                    active
                      ? "border-primary"
                      : "border-transparent",
                    last && "col-span-2 lg:col-span-1",
                  )}
                  aria-current={active ? "true" : undefined}
                >
                  <Icon className="mb-2 h-5 w-5 text-primary" />
                  <div className="font-semibold text-foreground">{p.name}</div>
                  <div className="text-lg font-bold text-foreground">{p.display}</div>
                  <div className="text-xs text-muted-foreground">Iqamah: {p.iqamah}</div>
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
