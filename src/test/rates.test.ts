import { describe, expect, it } from "vitest";
import {
  formatIndianRupee,
  formatPurityLabel,
  formatRatesTimestamp,
  metalRatesInputSchema,
  metalRatesSchema,
  shouldShowRatesPopup,
  type MetalRates,
} from "@/lib/rates-schema";
import { settingsSchema } from "@/lib/store-schema";

const SAMPLE_RATES: MetalRates = {
  heading: "Today's Rates",
  gold: {
    price: 135000,
    unit: "Per 10 Grams",
    purity: "999",
    dailyChange: 850,
    changeDirection: "increased",
    isEnabled: true,
  },
  silver: {
    price: 245000,
    unit: "Per 1 Kilogram",
    purity: "999 Fine",
    dailyChange: 1500,
    changeDirection: "decreased",
    isEnabled: true,
  },
  isPopupEnabled: true,
  autoDisplay: true,
  lastUpdatedAt: "2026-12-12T14:56:00.000Z",
};

describe("Gold & Silver daily rates validation", () => {
  it("accepts valid Gold & Silver rate payloads", () => {
    const result = metalRatesInputSchema.safeParse({
      heading: "Today's Rates",
      gold: SAMPLE_RATES.gold,
      silver: SAMPLE_RATES.silver,
      isPopupEnabled: true,
      autoDisplay: true,
    });
    expect(result.success).toBe(true);
  });

  it("rejects zero or negative gold and silver prices", () => {
    expect(
      metalRatesInputSchema.safeParse({
        ...SAMPLE_RATES,
        gold: { ...SAMPLE_RATES.gold, price: 0 },
      }).success,
    ).toBe(false);

    expect(
      metalRatesInputSchema.safeParse({
        ...SAMPLE_RATES,
        silver: { ...SAMPLE_RATES.silver, price: -500 },
      }).success,
    ).toBe(false);
  });

  it("allows zero daily change and rejects negative daily change", () => {
    expect(
      metalRatesInputSchema.safeParse({
        ...SAMPLE_RATES,
        gold: { ...SAMPLE_RATES.gold, dailyChange: 0 },
      }).success,
    ).toBe(true);

    expect(
      metalRatesInputSchema.safeParse({
        ...SAMPLE_RATES,
        silver: { ...SAMPLE_RATES.silver, dailyChange: -10 },
      }).success,
    ).toBe(false);
  });

  it("supports only increased and decreased price directions", () => {
    expect(
      metalRatesInputSchema.safeParse({
        ...SAMPLE_RATES,
        gold: { ...SAMPLE_RATES.gold, changeDirection: "unchanged" },
      }).success,
    ).toBe(false);
  });

  it("requires non-empty heading, unit, and purity fields", () => {
    expect(
      metalRatesInputSchema.safeParse({
        ...SAMPLE_RATES,
        heading: "   ",
      }).success,
    ).toBe(false);

    expect(
      metalRatesInputSchema.safeParse({
        ...SAMPLE_RATES,
        gold: { ...SAMPLE_RATES.gold, unit: "" },
      }).success,
    ).toBe(false);

    expect(
      metalRatesInputSchema.safeParse({
        ...SAMPLE_RATES,
        silver: { ...SAMPLE_RATES.silver, purity: "" },
      }).success,
    ).toBe(false);
  });
});

describe("Indian Rupee, purity, and timestamp formatting", () => {
  it("formats currency values using Indian digit grouping", () => {
    expect(formatIndianRupee(135000)).toBe("₹1,35,000");
    expect(formatIndianRupee(245000)).toBe("₹2,45,000");
    expect(formatIndianRupee(850)).toBe("₹850");
    expect(formatIndianRupee(1500)).toBe("₹1,500");
  });

  it("formats numeric gold purity as '999 Purity' while preserving explicit text", () => {
    expect(formatPurityLabel("999", "gold")).toBe("999 Purity");
    expect(formatPurityLabel("999 Purity", "gold")).toBe("999 Purity");
    expect(formatPurityLabel("999 Fine", "silver")).toBe("999 Fine");
    expect(formatPurityLabel("999", "silver")).toBe("999 Fine");
  });

  it("formats ISO timestamps into readable IST date and time", () => {
    const formatted = formatRatesTimestamp("2026-12-12T14:56:00.000Z");
    expect(formatted).toContain("12 December 2026");
    expect(formatted).toContain("·");
    expect(formatted).toMatch(/08:26\s*PM/);
    expect(formatRatesTimestamp("invalid-date")).toBe("");
  });
});

describe("Rates popup visibility and session behaviour", () => {
  it("shows when enabled, autoDisplay is on, not dismissed, and at least one metal is enabled", () => {
    expect(shouldShowRatesPopup(SAMPLE_RATES, false)).toBe(true);
    expect(
      shouldShowRatesPopup(
        { ...SAMPLE_RATES, silver: { ...SAMPLE_RATES.silver, isEnabled: false } },
        false,
      ),
    ).toBe(true);
    expect(
      shouldShowRatesPopup(
        { ...SAMPLE_RATES, gold: { ...SAMPLE_RATES.gold, isEnabled: false } },
        false,
      ),
    ).toBe(true);
  });

  it("hides when dismissed during the current browsing session", () => {
    expect(shouldShowRatesPopup(SAMPLE_RATES, true)).toBe(false);
  });

  it("hides when popup is disabled or autoDisplay is disabled", () => {
    expect(shouldShowRatesPopup({ ...SAMPLE_RATES, isPopupEnabled: false }, false)).toBe(false);
    expect(shouldShowRatesPopup({ ...SAMPLE_RATES, autoDisplay: false }, false)).toBe(false);
  });

  it("hides when both Gold and Silver sections are disabled or API returns null", () => {
    expect(
      shouldShowRatesPopup(
        {
          ...SAMPLE_RATES,
          gold: { ...SAMPLE_RATES.gold, isEnabled: false },
          silver: { ...SAMPLE_RATES.silver, isEnabled: false },
        },
        false,
      ),
    ).toBe(false);
    expect(shouldShowRatesPopup(null, false)).toBe(false);
    expect(shouldShowRatesPopup(undefined, false)).toBe(false);
  });
});

describe("Store settings compatibility", () => {
  it("preserves optional rates inside store_settings when saving other admin tabs", () => {
    const parsed = settingsSchema.safeParse({
      phone: "+91 98765 43210",
      email: "care@priincejewellers.com",
      whatsappNumber: "919876543210",
      instagram: "https://instagram.com/priince",
      facebook: "https://facebook.com/priince",
      mapUrl: "https://maps.google.com/?q=Priince",
      chatMessage: "Hello",
      offer: {
        enabled: false,
        title: "Festive",
        text: "Offer",
        image: "/site-assets/hero.jpg",
        link: "/products",
        version: "1",
      },
      slides: [],
      rates: metalRatesSchema.parse(SAMPLE_RATES),
    });

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.rates?.gold.price).toBe(135000);
      expect(parsed.data.rates?.silver.price).toBe(245000);
    }
  });
});
