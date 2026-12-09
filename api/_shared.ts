// Shared helpers for the serverless API. Files starting with "_" are not routes.

export type Lang = "ru" | "en" | "de" | "tr";

export interface ApiResult {
  status: number;
  body: Record<string, unknown>;
}

export function toLang(value: unknown): Lang {
  return value === "en" || value === "de" || value === "tr" ? value : "ru";
}

export function pick(lang: Lang, texts: Record<Lang, string>): string {
  return texts[lang];
}

export async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    return {};
  }
}

export function toResponse(result: ApiResult): Response {
  return Response.json(result.body, { status: result.status });
}

// Server-side price list: the amount charged never comes from the browser.
// Keep in sync with ROOM_TYPES in src/data/hotelData.ts.
export const ROOM_PRICES: Record<string, { eur: number; name: Record<Lang, string> }> = {
  "standard-land": {
    eur: 185,
    name: { ru: "Standard Room", en: "Standard Room", de: "Standardzimmer", tr: "Standart Oda" },
  },
  "standard-sea": {
    eur: 215,
    name: {
      ru: "Standard Sea View",
      en: "Standard Sea View",
      de: "Standardzimmer Meerblick",
      tr: "Standart Deniz Manzaralı Oda",
    },
  },
  "family-duplex": {
    eur: 340,
    name: {
      ru: "Family Duplex Suite",
      en: "Family Duplex Suite",
      de: "Familien-Duplex-Suite",
      tr: "Aile Dubleks Süit",
    },
  },
  "deluxe-family": {
    eur: 295,
    name: {
      ru: "Family Deluxe Sea View",
      en: "Family Deluxe Sea View",
      de: "Familien-Deluxe Meerblick",
      tr: "Aile Deluxe Deniz Manzaralı",
    },
  },
  "jacuzzi-suite": {
    eur: 410,
    name: {
      ru: "Jacuzzi Deluxe Suite",
      en: "Jacuzzi Deluxe Suite",
      de: "Jacuzzi Deluxe Suite",
      tr: "Jakuzili Deluxe Süit",
    },
  },
  "king-suite": {
    eur: 640,
    name: {
      ru: "King & Princess Suite",
      en: "King & Princess Suite",
      de: "King & Princess Suite",
      tr: "King & Princess Süit",
    },
  },
};

export const EXTRA_TRANSFER_EUR = 95;
export const EXTRA_GAZEBO_EUR = 120;
export const MAX_NIGHTS = 30;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Number of nights between two YYYY-MM-DD dates, or 0 if invalid. */
export function nightsBetween(checkIn: string, checkOut: string): number {
  if (!DATE_RE.test(checkIn) || !DATE_RE.test(checkOut)) return 0;
  const a = Date.parse(`${checkIn}T00:00:00Z`);
  const b = Date.parse(`${checkOut}T00:00:00Z`);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 0;
  const n = Math.round((b - a) / 86_400_000);
  return n > 0 ? n : 0;
}

export function todayUtc(): string {
  return new Date().toISOString().slice(0, 10);
}
