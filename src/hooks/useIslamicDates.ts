import { useEffect, useState } from "react";

export interface IslamicHoliday {
  name: string;
  hijri: string; // e.g. "1 Shawwal 1447 AH"
  gregorian: string; // e.g. "March 30, 2026"
  date: Date;
}

const HOLIDAYS: { name: string; day: number; month: number }[] = [
  { name: "Islamic New Year", day: 1, month: 1 },
  { name: "Mawlid al-Nabi", day: 12, month: 3 },
  { name: "Isra & Mi'raj", day: 27, month: 7 },
  { name: "Ramadan Begins", day: 1, month: 9 },
  { name: "Laylat al-Qadr", day: 27, month: 9 },
  { name: "Eid al-Fitr", day: 1, month: 10 },
  { name: "Hajj", day: 8, month: 12 },
  { name: "Eid al-Adha", day: 10, month: 12 },
];

const HIJRI_MONTHS = [
  "Muharram", "Safar", "Rabi al-Awwal", "Rabi al-Thani",
  "Jumada al-Awwal", "Jumada al-Thani", "Rajab", "Shaban",
  "Ramadan", "Shawwal", "Dhu al-Qi'dah", "Dhu al-Hijjah",
];

async function hToG(day: number, month: number, year: number): Promise<Date | null> {
  const dd = String(day).padStart(2, "0");
  const mm = String(month).padStart(2, "0");
  try {
    const res = await fetch(`https://api.aladhan.com/v1/hToG/${dd}-${mm}-${year}`);
    if (!res.ok) return null;
    const json = await res.json();
    const g = json.data.gregorian;
    // g.date is DD-MM-YYYY
    const [gd, gm, gy] = String(g.date).split("-").map((n: string) => parseInt(n, 10));
    return new Date(gy, gm - 1, gd);
  } catch {
    return null;
  }
}

async function getCurrentHijriYear(): Promise<number | null> {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  try {
    const res = await fetch(`https://api.aladhan.com/v1/gToH/${dd}-${mm}-${now.getFullYear()}`);
    if (!res.ok) return null;
    const json = await res.json();
    return parseInt(json.data.hijri.year, 10);
  } catch {
    return null;
  }
}

function formatGregorian(d: Date): string {
  return d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
}

export function useIslamicDates(limit = 3) {
  const [data, setData] = useState<IslamicHoliday[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const hijriYear = await getCurrentHijriYear();
        if (hijriYear == null) throw new Error("Could not resolve Hijri year");

        const now = new Date();
        const years = [hijriYear, hijriYear + 1];
        const results: IslamicHoliday[] = [];

        for (const y of years) {
          const converted = await Promise.all(
            HOLIDAYS.map(async (h) => {
              const d = await hToG(h.day, h.month, y);
              if (!d) return null;
              return {
                name: h.name,
                hijri: `${h.day} ${HIJRI_MONTHS[h.month - 1]} ${y} AH`,
                gregorian: formatGregorian(d),
                date: d,
              } as IslamicHoliday;
            }),
          );
          for (const c of converted) if (c) results.push(c);
        }

        const upcoming = results
          .filter((h) => h.date.getTime() >= now.getTime() - 24 * 60 * 60 * 1000)
          .sort((a, b) => a.date.getTime() - b.date.getTime())
          .slice(0, limit);

        if (!cancelled) setData(upcoming);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load dates");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [limit]);

  return { data, loading, error };
}
