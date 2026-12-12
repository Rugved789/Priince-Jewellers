import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useQueryClient } from "@tanstack/react-query";
import { CalendarDays, Coins, RefreshCw, Save, Settings2, TrendingDown, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { readAdminMetalRates, saveMetalRates } from "@/lib/rates.functions";
import {
  EMPTY_METAL_RATES_FORM,
  formatIndianRupee,
  formatPurityLabel,
  formatRatesTimestamp,
  metalRatesInputSchema,
  type MetalRates,
  type PriceDirection,
} from "@/lib/rates-schema";

interface MetalFormFields {
  price: string;
  unit: string;
  purity: string;
  dailyChange: string;
  changeDirection: PriceDirection;
  isEnabled: boolean;
}

interface RatesFormState {
  heading: string;
  gold: MetalFormFields;
  silver: MetalFormFields;
  isPopupEnabled: boolean;
  autoDisplay: boolean;
}

const fieldClass = "admin-field";

function toFormState(rates: MetalRates | null): RatesFormState {
  if (!rates) {
    return {
      heading: EMPTY_METAL_RATES_FORM.heading,
      gold: {
        price: "",
        unit: EMPTY_METAL_RATES_FORM.gold.unit,
        purity: "999",
        dailyChange: "0",
        changeDirection: EMPTY_METAL_RATES_FORM.gold.changeDirection,
        isEnabled: EMPTY_METAL_RATES_FORM.gold.isEnabled,
      },
      silver: {
        price: "",
        unit: EMPTY_METAL_RATES_FORM.silver.unit,
        purity: EMPTY_METAL_RATES_FORM.silver.purity,
        dailyChange: "0",
        changeDirection: EMPTY_METAL_RATES_FORM.silver.changeDirection,
        isEnabled: EMPTY_METAL_RATES_FORM.silver.isEnabled,
      },
      isPopupEnabled: EMPTY_METAL_RATES_FORM.isPopupEnabled,
      autoDisplay: EMPTY_METAL_RATES_FORM.autoDisplay,
    };
  }

  return {
    heading: rates.heading,
    gold: {
      price: String(rates.gold.price),
      unit: rates.gold.unit,
      purity: rates.gold.purity,
      dailyChange: String(rates.gold.dailyChange),
      changeDirection: rates.gold.changeDirection,
      isEnabled: rates.gold.isEnabled,
    },
    silver: {
      price: String(rates.silver.price),
      unit: rates.silver.unit,
      purity: rates.silver.purity,
      dailyChange: String(rates.silver.dailyChange),
      changeDirection: rates.silver.changeDirection,
      isEnabled: rates.silver.isEnabled,
    },
    isPopupEnabled: rates.isPopupEnabled,
    autoDisplay: rates.autoDisplay,
  };
}

function parsePreviewNumber(raw: string): number | null {
  if (!raw.trim()) return null;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : null;
}

export function AdminRatesSection() {
  const queryClient = useQueryClient();
  const fetchRates = useServerFn(readAdminMetalRates);
  const persistRates = useServerFn(saveMetalRates);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [lastUpdatedAt, setLastUpdatedAt] = useState<string | null>(null);
  const [form, setForm] = useState<RatesFormState>(() => toFormState(null));
  const [validationError, setValidationError] = useState<string | null>(null);

  const loadSavedRates = async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const response = await fetchRates();
      setForm(toFormState(response.rates));
      setLastUpdatedAt(response.rates?.lastUpdatedAt ?? null);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to load Gold & Silver rates";
      setLoadError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadSavedRates();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateMetal = <K extends keyof MetalFormFields>(
    metal: "gold" | "silver",
    key: K,
    value: MetalFormFields[K],
  ) => {
    setValidationError(null);
    setForm((prev) => ({
      ...prev,
      [metal]: {
        ...prev[metal],
        [key]: value,
      },
    }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setValidationError(null);

    const goldPriceNum = Number(form.gold.price);
    const goldChangeNum = form.gold.dailyChange.trim() === "" ? 0 : Number(form.gold.dailyChange);
    const silverPriceNum = Number(form.silver.price);
    const silverChangeNum = form.silver.dailyChange.trim() === "" ? 0 : Number(form.silver.dailyChange);

    if (!form.gold.price.trim() || !Number.isFinite(goldPriceNum) || goldPriceNum <= 0) {
      const msg = "Gold price must be a valid positive number.";
      setValidationError(msg);
      toast.error(msg);
      return;
    }

    if (!Number.isFinite(goldChangeNum) || goldChangeNum < 0) {
      const msg = "Gold daily change must be 0 or a positive number.";
      setValidationError(msg);
      toast.error(msg);
      return;
    }

    if (!form.silver.price.trim() || !Number.isFinite(silverPriceNum) || silverPriceNum <= 0) {
      const msg = "Silver price must be a valid positive number.";
      setValidationError(msg);
      toast.error(msg);
      return;
    }

    if (!Number.isFinite(silverChangeNum) || silverChangeNum < 0) {
      const msg = "Silver daily change must be 0 or a positive number.";
      setValidationError(msg);
      toast.error(msg);
      return;
    }

    const parsed = metalRatesInputSchema.safeParse({
      heading: form.heading,
      gold: {
        price: goldPriceNum,
        unit: form.gold.unit,
        purity: form.gold.purity,
        dailyChange: goldChangeNum,
        changeDirection: form.gold.changeDirection,
        isEnabled: form.gold.isEnabled,
      },
      silver: {
        price: silverPriceNum,
        unit: form.silver.unit,
        purity: form.silver.purity,
        dailyChange: silverChangeNum,
        changeDirection: form.silver.changeDirection,
        isEnabled: form.silver.isEnabled,
      },
      isPopupEnabled: form.isPopupEnabled,
      autoDisplay: form.autoDisplay,
    });

    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message ?? "Please review the rate values.";
      setValidationError(message);
      toast.error(message);
      return;
    }

    setSaving(true);
    try {
      const response = await persistRates({ data: parsed.data });
      setForm(toFormState(response.rates));
      setLastUpdatedAt(response.rates.lastUpdatedAt);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["metal-rates"] }),
        queryClient.invalidateQueries({ queryKey: ["store"] }),
      ]);
      toast.success("Gold & Silver rates saved");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to save rates";
      setValidationError(message);
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <section className="py-10 text-sm text-muted-foreground">
        Loading Gold &amp; Silver rates…
      </section>
    );
  }

  if (loadError) {
    return (
      <section className="max-w-xl rounded-md border border-border bg-background p-6">
        <h2 className="text-lg font-semibold text-primary">Gold &amp; Silver Rates</h2>
        <p className="mt-2 text-sm text-muted-foreground">{loadError}</p>
        <Button type="button" variant="outline" className="mt-4" onClick={() => void loadSavedRates()}>
          <RefreshCw /> Retry
        </Button>
      </section>
    );
  }

  const goldPricePreview = parsePreviewNumber(form.gold.price);
  const goldChangePreview = parsePreviewNumber(form.gold.dailyChange);
  const silverPricePreview = parsePreviewNumber(form.silver.price);
  const silverChangePreview = parsePreviewNumber(form.silver.dailyChange);
  const formattedLastUpdated = lastUpdatedAt ? formatRatesTimestamp(lastUpdatedAt) : null;
  const bothMetalsHidden = !form.gold.isEnabled && !form.silver.isEnabled;

  return (
    <form className="space-y-6" onSubmit={handleSubmit} noValidate>
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Gold &amp; Silver Rates</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage daily showroom rates and control how the rates popup appears to visitors.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <CalendarDays size={15} aria-hidden="true" />
          <span>
            {formattedLastUpdated
              ? `Last updated: ${formattedLastUpdated}`
              : "No saved rates yet"}
          </span>
        </div>
      </div>

      {validationError && (
        <div
          role="alert"
          className="rounded-md border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          {validationError}
        </div>
      )}

      {form.isPopupEnabled && bothMetalsHidden && (
        <div
          role="status"
          className="rounded-md border border-gold/60 bg-gold/10 px-4 py-3 text-sm text-gold-foreground"
        >
          Both Gold and Silver displays are currently disabled. Enable at least one metal for the popup to appear on the website.
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Card A: Gold Rate Management */}
        <section className="rounded-lg border border-border bg-background p-6 shadow-xs">
          <div className="mb-5 flex items-start justify-between gap-3 border-b border-border pb-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-amber-100/80 text-amber-800">
                <Coins size={18} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-foreground">Gold Rate Management</h3>
                <p className="text-xs text-muted-foreground">24 Karat showroom rate</p>
              </div>
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-foreground">
              <input
                type="checkbox"
                checked={form.gold.isEnabled}
                onChange={(event) => updateMetal("gold", "isEnabled", event.target.checked)}
              />
              Enable Gold Display
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium sm:col-span-2">
              Gold Price (₹)
              <input
                type="number"
                inputMode="decimal"
                min="1"
                step="any"
                required
                placeholder="e.g. 135000"
                className={fieldClass}
                value={form.gold.price}
                onChange={(event) => updateMetal("gold", "price", event.target.value)}
              />
              {goldPricePreview !== null && goldPricePreview > 0 && (
                <span className="mt-1 block text-xs font-normal text-muted-foreground">
                  Displays as <strong className="font-medium text-foreground">{formatIndianRupee(goldPricePreview)}</strong>
                </span>
              )}
            </label>

            <label className="block text-sm font-medium">
              Price Unit
              <input
                type="text"
                required
                placeholder="Per 10 Grams"
                className={fieldClass}
                value={form.gold.unit}
                onChange={(event) => updateMetal("gold", "unit", event.target.value)}
              />
            </label>

            <label className="block text-sm font-medium">
              Purity
              <input
                type="text"
                required
                placeholder="999"
                className={fieldClass}
                value={form.gold.purity}
                onChange={(event) => updateMetal("gold", "purity", event.target.value)}
              />
              {form.gold.purity.trim() && (
                <span className="mt-1 block text-xs font-normal text-muted-foreground">
                  Label: {formatPurityLabel(form.gold.purity, "gold")}
                </span>
              )}
            </label>

            <label className="block text-sm font-medium">
              Today&apos;s Change (₹)
              <input
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                placeholder="e.g. 850"
                className={fieldClass}
                value={form.gold.dailyChange}
                onChange={(event) => updateMetal("gold", "dailyChange", event.target.value)}
              />
            </label>

            <label className="block text-sm font-medium">
              Price Direction
              <select
                className={fieldClass}
                value={form.gold.changeDirection}
                onChange={(event) =>
                  updateMetal("gold", "changeDirection", event.target.value as PriceDirection)
                }
              >
                <option value="increased">Increased</option>
                <option value="decreased">Decreased</option>
              </select>
            </label>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-md bg-card px-3 py-2 text-xs text-muted-foreground">
            {goldChangePreview === null || goldChangePreview <= 0 ? (
              <span>Movement preview: — No change today</span>
            ) : form.gold.changeDirection === "increased" ? (
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
                <TrendingUp size={14} aria-hidden="true" />
                ▲ {formatIndianRupee(goldChangePreview)} today
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 font-medium text-rose-700">
                <TrendingDown size={14} aria-hidden="true" />
                ▼ {formatIndianRupee(goldChangePreview)} today
              </span>
            )}
          </div>
        </section>

        {/* Card B: Silver Rate Management */}
        <section className="rounded-lg border border-border bg-background p-6 shadow-xs">
          <div className="mb-5 flex items-start justify-between gap-3 border-b border-border pb-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-slate-200/80 text-slate-700">
                <Coins size={18} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-foreground">Silver Rate Management</h3>
                <p className="text-xs text-muted-foreground">Pure Silver showroom rate</p>
              </div>
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-foreground">
              <input
                type="checkbox"
                checked={form.silver.isEnabled}
                onChange={(event) => updateMetal("silver", "isEnabled", event.target.checked)}
              />
              Enable Silver Display
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium sm:col-span-2">
              Silver Price (₹)
              <input
                type="number"
                inputMode="decimal"
                min="1"
                step="any"
                required
                placeholder="e.g. 245000"
                className={fieldClass}
                value={form.silver.price}
                onChange={(event) => updateMetal("silver", "price", event.target.value)}
              />
              {silverPricePreview !== null && silverPricePreview > 0 && (
                <span className="mt-1 block text-xs font-normal text-muted-foreground">
                  Displays as <strong className="font-medium text-foreground">{formatIndianRupee(silverPricePreview)}</strong>
                </span>
              )}
            </label>

            <label className="block text-sm font-medium">
              Price Unit
              <input
                type="text"
                required
                placeholder="Per 1 Kilogram"
                className={fieldClass}
                value={form.silver.unit}
                onChange={(event) => updateMetal("silver", "unit", event.target.value)}
              />
            </label>

            <label className="block text-sm font-medium">
              Purity
              <input
                type="text"
                required
                placeholder="999 Fine"
                className={fieldClass}
                value={form.silver.purity}
                onChange={(event) => updateMetal("silver", "purity", event.target.value)}
              />
              {form.silver.purity.trim() && (
                <span className="mt-1 block text-xs font-normal text-muted-foreground">
                  Label: {formatPurityLabel(form.silver.purity, "silver")}
                </span>
              )}
            </label>

            <label className="block text-sm font-medium">
              Today&apos;s Change (₹)
              <input
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                placeholder="e.g. 1500"
                className={fieldClass}
                value={form.silver.dailyChange}
                onChange={(event) => updateMetal("silver", "dailyChange", event.target.value)}
              />
            </label>

            <label className="block text-sm font-medium">
              Price Direction
              <select
                className={fieldClass}
                value={form.silver.changeDirection}
                onChange={(event) =>
                  updateMetal("silver", "changeDirection", event.target.value as PriceDirection)
                }
              >
                <option value="increased">Increased</option>
                <option value="decreased">Decreased</option>
              </select>
            </label>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-md bg-card px-3 py-2 text-xs text-muted-foreground">
            {silverChangePreview === null || silverChangePreview <= 0 ? (
              <span>Movement preview: — No change today</span>
            ) : form.silver.changeDirection === "increased" ? (
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
                <TrendingUp size={14} aria-hidden="true" />
                ▲ {formatIndianRupee(silverChangePreview)} today
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 font-medium text-rose-700">
                <TrendingDown size={14} aria-hidden="true" />
                ▼ {formatIndianRupee(silverChangePreview)} today
              </span>
            )}
          </div>
        </section>
      </div>

      {/* Card C: Popup Display Settings */}
      <section className="rounded-lg border border-border bg-background p-6 shadow-xs">
        <div className="mb-5 flex items-center gap-2.5 border-b border-border pb-4">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
            <Settings2 size={18} aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-base font-semibold text-foreground">Popup Display Settings</h3>
            <p className="text-xs text-muted-foreground">
              Control visibility, heading text, and automatic display on visitor sessions.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <label className="block text-sm font-medium">
            Popup Heading
            <input
              type="text"
              required
              maxLength={60}
              placeholder="Today's Rates"
              className={fieldClass}
              value={form.heading}
              onChange={(event) => {
                setValidationError(null);
                setForm((prev) => ({ ...prev, heading: event.target.value }));
              }}
            />
          </label>

          <div className="flex flex-col justify-center gap-3 pt-1">
            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-foreground">
              <input
                type="checkbox"
                checked={form.isPopupEnabled}
                onChange={(event) => {
                  setValidationError(null);
                  setForm((prev) => ({ ...prev, isPopupEnabled: event.target.checked }));
                }}
              />
              Enable Gold &amp; Silver popup on website
            </label>

            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-foreground">
              <input
                type="checkbox"
                checked={form.autoDisplay}
                disabled={!form.isPopupEnabled}
                onChange={(event) => {
                  setValidationError(null);
                  setForm((prev) => ({ ...prev, autoDisplay: event.target.checked }));
                }}
              />
              <span className={form.isPopupEnabled ? "" : "text-muted-foreground"}>
                Automatically show popup when a visitor opens the website
              </span>
            </label>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
          <p className="text-xs text-muted-foreground">
            {formattedLastUpdated
              ? `Updated on ${formattedLastUpdated}`
              : "Timestamp will be generated automatically when you save."}
          </p>
          <Button type="submit" disabled={saving}>
            <Save /> {saving ? "Saving…" : "Save Changes"}
          </Button>
        </div>
      </section>
    </form>
  );
}
