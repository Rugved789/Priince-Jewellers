import { createServerFn } from "@tanstack/react-start";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database, Json, Tables } from "@/integrations/supabase/types";
import {
  metalRatesInputSchema,
  metalRatesSchema,
  type MetalRates,
  type MetalRatesInput,
} from "./rates-schema";

type MetalRatesRow = Tables<"metal_rates">;

function createPublicDb(): SupabaseClient<Database> {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Rates connection unavailable");
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

function isMissingMetalRatesTableError(
  error: { code?: string; message?: string; details?: string } | null | undefined,
): boolean {
  if (!error) return false;
  if (error.code === "42P01" || error.code === "PGRST205") return true;
  const text = `${error.message ?? ""} ${error.details ?? ""}`.toLowerCase();
  return text.includes("metal_rates") && (text.includes("does not exist") || text.includes("schema cache") || text.includes("not found"));
}

function rowToMetalRates(row: MetalRatesRow): MetalRates | null {
  const parsed = metalRatesSchema.safeParse({
    heading: row.heading,
    gold: {
      price: Number(row.gold_price),
      unit: row.gold_unit,
      purity: row.gold_purity,
      dailyChange: Number(row.gold_daily_change),
      changeDirection: row.gold_change_direction,
      isEnabled: row.gold_enabled,
    },
    silver: {
      price: Number(row.silver_price),
      unit: row.silver_unit,
      purity: row.silver_purity,
      dailyChange: Number(row.silver_daily_change),
      changeDirection: row.silver_change_direction,
      isEnabled: row.silver_enabled,
    },
    isPopupEnabled: row.is_popup_enabled,
    autoDisplay: row.auto_display,
    lastUpdatedAt: row.updated_at,
  });
  return parsed.success ? parsed.data : null;
}

function inputToRow(input: MetalRatesInput, updatedAt: string) {
  return {
    id: 1,
    heading: input.heading,
    gold_price: input.gold.price,
    gold_unit: input.gold.unit,
    gold_purity: input.gold.purity,
    gold_daily_change: input.gold.dailyChange,
    gold_change_direction: input.gold.changeDirection,
    gold_enabled: input.gold.isEnabled,
    silver_price: input.silver.price,
    silver_unit: input.silver.unit,
    silver_purity: input.silver.purity,
    silver_daily_change: input.silver.dailyChange,
    silver_change_direction: input.silver.changeDirection,
    silver_enabled: input.silver.isEnabled,
    is_popup_enabled: input.isPopupEnabled,
    auto_display: input.autoDisplay,
    updated_at: updatedAt,
  };
}

async function readRatesFromDb(db: SupabaseClient<Database>): Promise<MetalRates | null> {
  const primary = await db.from("metal_rates").select("*").eq("id", 1).maybeSingle();
  if (!primary.error) {
    return primary.data ? rowToMetalRates(primary.data) : null;
  }

  if (!isMissingMetalRatesTableError(primary.error)) {
    throw new Error("Unable to load metal rates");
  }

  const fallback = await db.from("store_settings").select("settings").eq("id", 1).maybeSingle();
  if (fallback.error) {
    throw new Error("Unable to load metal rates");
  }
  const settingsObj = fallback.data?.settings;
  if (!settingsObj || typeof settingsObj !== "object" || Array.isArray(settingsObj)) {
    return null;
  }
  const rawRates = (settingsObj as Record<string, Json | undefined>)["rates"];
  if (!rawRates) return null;
  const parsed = metalRatesSchema.safeParse(rawRates);
  return parsed.success ? parsed.data : null;
}

/** Public read-only API: returns the latest Gold & Silver rates and popup settings. */
export const readMetalRates = createServerFn({ method: "GET" }).handler(async () => {
  const db = createPublicDb();
  const rates = await readRatesFromDb(db);
  return { rates };
});

/** Admin-only API: retrieves currently saved Gold & Silver rates for the Admin Panel. */
export const readAdminMetalRates = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: allowed, error } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (error || !allowed) throw new Error("Administrator access required");
    const rates = await readRatesFromDb(context.supabase);
    return { rates };
  });

/** Admin-only API: validates and persists Gold & Silver rates and popup settings. */
export const saveMetalRates = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((value) => metalRatesInputSchema.parse(value))
  .handler(async ({ data, context }) => {
    const { data: allowed, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (roleError || !allowed) throw new Error("Administrator access required");

    const nowIso = new Date().toISOString();
    const saved: MetalRates = { ...data, lastUpdatedAt: nowIso };

    const primary = await context.supabase
      .from("metal_rates")
      .upsert(inputToRow(data, nowIso))
      .select("*")
      .single();

    if (!primary.error) {
      const normalized = primary.data ? rowToMetalRates(primary.data) : saved;
      return { ok: true as const, rates: normalized ?? saved };
    }

    if (!isMissingMetalRatesTableError(primary.error)) {
      throw new Error("Rates could not be saved");
    }

    const current = await context.supabase
      .from("store_settings")
      .select("settings")
      .eq("id", 1)
      .single();

    if (current.error || !current.data?.settings || typeof current.data.settings !== "object" || Array.isArray(current.data.settings)) {
      throw new Error("Rates could not be saved");
    }

    const mergedSettings = {
      ...(current.data.settings as Record<string, Json | undefined>),
      rates: saved as unknown as Json,
    };

    const updated = await context.supabase
      .from("store_settings")
      .update({ settings: mergedSettings })
      .eq("id", 1);

    if (updated.error) {
      throw new Error("Rates could not be saved");
    }

    return { ok: true as const, rates: saved };
  });
