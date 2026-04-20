// Nepali festival calendar for flower demand planning.
// Delivery cutoffs matter: Dashain and Tihar orders close days early.

export type Festival = {
  name: string;
  year: number;
  adDate: string; // approximate Gregorian date
  peakDaysBefore: number;
  bestSellers: string[];
};

export const FESTIVALS: Festival[] = [
  { name: "Dashain", year: 2026, adDate: "2026-10-17", peakDaysBefore: 5, bestSellers: ["marigold garlands", "tataula bundles"] },
  { name: "Tihar", year: 2026, adDate: "2026-11-08", peakDaysBefore: 4, bestSellers: ["marigold garlands", "sayapatri sets", "genda haars"] },
  { name: "Valentine's Day", year: 2026, adDate: "2026-02-14", peakDaysBefore: 2, bestSellers: ["red roses", "mixed bouquets"] },
  { name: "Mother's Day (Mata Tirtha Aunsi)", year: 2026, adDate: "2026-04-22", peakDaysBefore: 2, bestSellers: ["carnation bunches", "mixed pastel bouquets"] },
  { name: "Teej", year: 2026, adDate: "2026-09-04", peakDaysBefore: 3, bestSellers: ["red rose boxes", "jewelry-and-flower hampers"] },
  { name: "Lhosar (Sonam)", year: 2026, adDate: "2026-01-29", peakDaysBefore: 2, bestSellers: ["marigold garlands", "khata and flower sets"] },
];

export function nextFestival(afterISO: string): Festival | null {
  const sorted = [...FESTIVALS].sort((a, b) => (a.adDate < b.adDate ? -1 : 1));
  return sorted.find((f) => f.adDate >= afterISO) || null;
}

export function orderCutoff(festival: Festival): string {
  const d = new Date(festival.adDate);
  d.setDate(d.getDate() - festival.peakDaysBefore - 1);
  return d.toISOString().slice(0, 10);
}

export function demandBanner(todayISO: string): { text: string; festival: string } | null {
  const d = new Date(todayISO);
  for (const f of FESTIVALS) {
    const cutoff = new Date(orderCutoff(f));
    const day = new Date(f.adDate);
    if (d >= cutoff && d <= day) {
      return { text: `Ordering for ${f.name} closes ${orderCutoff(f)} — book ${f.bestSellers[0]} early.`, festival: f.name };
    }
  }
  return null;
}

export function recommendFor(festivalName: string): string[] {
  return FESTIVALS.find((f) => f.name === festivalName)?.bestSellers || [];
}
