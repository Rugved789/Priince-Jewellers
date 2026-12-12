import { z } from "zod";

export const priceDirectionSchema = z.enum(["increased", "decreased"]);
export type PriceDirection = z.infer<typeof priceDirectionSchema>;

export const metalRateItemSchema = z.object({
  price: z.coerce
    .number()
    .finite("Price must be a valid number")
    .positive("Price must be greater than 0"),
  unit: z.string().trim().min(1, "Price unit is required").max(60, "Price unit is too long"),
  purity: z.string().trim().min(1, "Purity is required").max(60, "Purity is too long"),
  dailyChange: z.coerce
    .number()
    .finite("Daily change must be a valid number")
    .min(0, "Daily change cannot be negative"),
  changeDirection: priceDirectionSchema,
  isEnabled: z.boolean(),
});

export type MetalRateItem = z.infer<typeof metalRateItemSchema>;

export const metalRatesInputSchema = z.object({
  heading: z.string().trim().min(1, "Popup heading is required").max(60, "Popup heading is too long"),
  gold: metalRateItemSchema,
  silver: metalRateItemSchema,
  isPopupEnabled: z.boolean(),
  autoDisplay: z.boolean(),
});

export type MetalRatesInput = z.infer<typeof metalRatesInputSchema>;

export const metalRatesSchema = metalRatesInputSchema.extend({
  lastUpdatedAt: z.string().min(1),
});

export type MetalRates = z.infer<typeof metalRatesSchema>;

export const EMPTY_METAL_RATES_FORM: MetalRatesInput = {
  heading: "Today's Rates",
  gold: {
    price: 0,
    unit: "Per 10 Grams",
    purity: "999 Purity",
    dailyChange: 0,
    changeDirection: "increased",
    isEnabled: true,
  },
  silver: {
    price: 0,
    unit: "Per 1 Kilogram",
    purity: "999 Fine",
    dailyChange: 0,
    changeDirection: "decreased",
    isEnabled: true,
  },
  isPopupEnabled: true,
  autoDisplay: true,
};

export const RATES_POPUP_SESSION_KEY = "priince-rates-popup-dismissed";

/** Formats a numeric INR amount with Indian digit grouping (e.g. 135000 -> "₹1,35,000"). */
export function formatIndianRupee(value: number): string {
  const safe = Number.isFinite(value) ? Math.round(value) : 0;
  return `₹${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(safe)}`;
}

/** Formats an ISO timestamp into "12 December 2026 · 08:26 PM" (IST / Asia/Kolkata). */
export function formatRatesTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const datePart = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);
  const timePart = new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  })
    .format(date)
    .toUpperCase();
  return `${datePart} · ${timePart}`;
}

/** Formats purity label cleanly (e.g. "999" -> "999 Purity" for gold, preserving text labels like "999 Fine"). */
export function formatPurityLabel(purity: string, metal: "gold" | "silver"): string {
  const trimmed = purity.trim();
  if (!trimmed) return "";
  if (/^\d+(?:\.\d+)?$/.test(trimmed)) {
    return metal === "gold" ? `${trimmed} Purity` : `${trimmed} Fine`;
  }
  return trimmed;
}

/** Determines whether the public Gold & Silver Rates popup should automatically appear. */
export function shouldShowRatesPopup(
  rates: MetalRates | null | undefined,
  dismissedInSession: boolean,
): boolean {
  if (!rates || dismissedInSession) return false;
  if (!rates.isPopupEnabled || !rates.autoDisplay) return false;
  return rates.gold.isEnabled || rates.silver.isEnabled;
}
