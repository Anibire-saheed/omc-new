import { useEffect, useState } from "react";

export type PrayerName = "Fajr" | "Dhuhr" | "Asr" | "Maghrib" | "Isha";

export interface PrayerTime {
  name: PrayerName;
  time: string; // HH:mm 24h
  display: string; // 12h
  date: Date;
  iqamah: string; // 12h iqamah time
}

// Minutes added to athan to determine Iqamah time
const IQAMAH_OFFSETS: Record<PrayerName, number> = {
  Fajr: 15,
  Dhuhr: 15,
  Asr: 15,
  Maghrib: 5,
  Isha: 15,
};

function addMinutes(hhmm: string, mins: number): string {
  const [h, m] = hhmm.split(":").map((n) => parseInt(n, 10));
  const total = h * 60 + m + mins;
  const nh = Math.floor(total / 60) % 24;
  const nm = total % 60;
  return `${String(nh).padStart(2, "0")}:${String(nm).padStart(2, "0")}`;
}

export interface HijriDate {
  day: string;
  month: string; // english month name
  year: string;
  formatted: string; // e.g. "10 Dhu'l-Qi'dah 1447 AH"
}

export interface PrayerTimesData {
  prayers: PrayerTime[];
  hijri: HijriDate;
  gregorianFormatted: string;
  timezone: string;
  active: PrayerName | null;
  next: PrayerName | null;
}

interface Coords {
  latitude: number;
  longitude: number;
}

const FALLBACK: Coords = { latitude: 6.5244, longitude: 3.3792 }; // Lagos

function to12h(hhmm: string): string {
  const [hStr, mStr] = hhmm.split(":");
  let h = parseInt(hStr, 10);
  const m = mStr ?? "00";
  const period = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${String(h).padStart(2, "0")}:${m} ${period}`;
}

function parseTimeToDate(hhmm: string, base: Date): Date {
  const [h, m] = hhmm.split(":").map((n) => parseInt(n, 10));
  const d = new Date(base);
  d.setHours(h, m, 0, 0);
  return d;
}

function computeActive(prayers: PrayerTime[], now: Date): { active: PrayerName | null; next: PrayerName | null } {
  let active: PrayerName | null = null;
  let next: PrayerName | null = null;
  for (let i = 0; i < prayers.length; i++) {
    const p = prayers[i];
    const nextP = prayers[i + 1];
    if (now >= p.date && (!nextP || now < nextP.date)) {
      active = p.name;
      next = nextP?.name ?? null;
      break;
    }
    if (now < p.date && active === null) {
      next = p.name;
      break;
    }
  }
  return { active, next };
}

async function fetchCoords(): Promise<Coords> {
  if (typeof navigator === "undefined" || !navigator.geolocation) return FALLBACK;
  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
      () => resolve(FALLBACK),
      { timeout: 5000, maximumAge: 60 * 60 * 1000 },
    );
  });
}

export function usePrayerTimes() {
  const [data, setData] = useState<PrayerTimesData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  // refresh active prayer every minute
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 60_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const coords = await fetchCoords();
        const now = new Date();
        const dd = String(now.getDate()).padStart(2, "0");
        const mm = String(now.getMonth() + 1).padStart(2, "0");
        const yyyy = now.getFullYear();
        const url = `https://api.aladhan.com/v1/timings/${dd}-${mm}-${yyyy}?latitude=${coords.latitude}&longitude=${coords.longitude}&method=2`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Failed to load prayer times (${res.status})`);
        const json = await res.json();
        const t = json.data.timings as Record<string, string>;
        const hijri = json.data.date.hijri;
        const gregorian = json.data.date.gregorian;
        const tz = json.data.meta.timezone as string;

        const names: PrayerName[] = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
        const prayers: PrayerTime[] = names.map((n) => ({
          name: n,
          time: t[n],
          display: to12h(t[n]),
          date: parseTimeToDate(t[n], now),
          iqamah: to12h(addMinutes(t[n], IQAMAH_OFFSETS[n])),
        }));
        const { active, next } = computeActive(prayers, now);

        if (cancelled) return;
        setData({
          prayers,
          hijri: {
            day: hijri.day,
            month: hijri.month.en,
            year: hijri.year,
            formatted: `${hijri.day} ${hijri.month.en} ${hijri.year} AH`,
          },
          gregorianFormatted: `${gregorian.weekday.en}, ${gregorian.day} ${gregorian.month.en} ${gregorian.year}`,
          timezone: tz,
          active,
          next,
        });
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load prayer times");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // re-compute active locally on tick without re-fetching
  const active = data ? computeActive(data.prayers, new Date()).active : null;
  const next = data ? computeActive(data.prayers, new Date()).next : null;
  const merged = data ? { ...data, active, next } : null;
  void tick;

  return { data: merged, loading, error };
}
