export type MenuFilterResult = {
  q: string;
  category: string;
  metal: string;
  minPrice?: number;
  maxPrice?: number;
};

export type MenuFilterContext = {
  category?: string;
  metal?: string;
};

const GENERIC_BROWSE_ALL = new Set([
  "all",
  "all jewellery",
  "jewellery",
  "view all",
  "explore now",
  "shop now",
  "collections",
  "category",
  "more",
  "best sellers",
  "new arrivals",
  "trending",
  "banner",
  "community",
  "women",
  "women jewellery",
  "her",
  "kids",
  "kids & teens",
  "office wear",
  "modern wear",
  "casual wear",
  "traditional wear",
  "auspicious",
  "auspicious occasion",
  "visit our store",
  "book an appointment",
  "blogs",
  "jewellery guide",
  "jewellery care guide",
  "ring size guide",
  "gold rate",
  "golden harvest",
  "digital gold",
  "digi gold",
  "gift card",
  "priince jewellers gift card",
  "priince jewellers e-gift card",
  "powered by onetrust",
  "go to usa website",
  "tata neupass",
  "mia",
  "zoya",
  "fastrack",
  "sonata",
  "taneira",
  "skinn",
  "irth",
  "elan",
  "glamdays",
  "joy of dressing",
  "konkonkotha",
  "maithili",
  "nav-raani",
  "unbound",
]);

function parsePriceBand(low: string): { minPrice?: number; maxPrice?: number } | null {
  const compact = low.replace(/[₹,\s]/g, "");
  if (/^(under10k|under10000|<10k|<10000)$/.test(compact)) return { maxPrice: 10000 };
  if (/^(under25k|under25000|<25k|<25000)$/.test(compact)) return { maxPrice: 25000 };
  if (/^(under30k|under30000|<30k|<30000)$/.test(compact)) return { maxPrice: 30000 };
  if (/^(under50k|under50000|<50k|<50000)$/.test(compact)) return { maxPrice: 50000 };
  if (/^(25k-50k|25000-50000)$/.test(compact)) return { minPrice: 25000, maxPrice: 50000 };
  if (/^(50k-1l|50000-100000)$/.test(compact)) return { minPrice: 50000, maxPrice: 100000 };
  if (/^(1l&above|1l\+|above1l|100000\+)$/.test(compact)) return { minPrice: 100000 };
  return null;
}

export function menuFilters(label: string, context?: MenuFilterContext): MenuFilterResult {
  const raw = label.trim();
  const rawLow = raw.toLowerCase();
  const text = raw.replace(/^All\s+/i, "").trim();
  const low = text.toLowerCase();

  const ctxCategory = context?.category ?? "";
  const ctxMetal = context?.metal ?? "";

  // 1. Check browse-all / generic labels BEFORE doing anything else
  if (GENERIC_BROWSE_ALL.has(rawLow) || GENERIC_BROWSE_ALL.has(low)) {
    return { q: "", category: ctxCategory, metal: ctxMetal };
  }

  // 2. Price bands (Under 10K, <25K, 25K-50K, 50K-1L, Under 50K, 1L & Above)
  const priceBand = parsePriceBand(low);
  if (priceBand) {
    const out: MenuFilterResult = { q: "", category: ctxCategory, metal: ctxMetal };
    if (priceBand.minPrice) out.minPrice = priceBand.minPrice;
    if (priceBand.maxPrice) out.maxPrice = priceBand.maxPrice;
    return out;
  }

  // 3. Category detection
  let category = ctxCategory;
  if (/pendants?\s*&\s*earring/.test(low)) {
    category = "Pendants";
  } else if (/ring/.test(low) && !/earring/.test(low)) {
    category = "Rings";
  } else if (/(earring|jhumka|studs?|drop\s*&\s*danglers?|hoop\s*&\s*huggies?)/.test(low)) {
    category = "Earrings";
  } else if (/pendant/.test(low)) {
    category = "Pendants";
  } else if (/bracelet/.test(low)) {
    category = "Bracelets";
  } else if (/necklace/.test(low)) {
    category = "Necklaces";
  } else if (/(bangle|kada)/.test(low)) {
    category = "Bangles";
  } else if (/mangalsutra/.test(low)) {
    category = "Mangalsutra";
  } else if (/chain/.test(low)) {
    category = "Chains";
  } else if (/nose\s*pin/.test(low)) {
    category = "Nose Pins";
  } else if (/silver\s*idol/.test(low)) {
    category = "Silver";
  }

  // 4. Metal detection (including colour/gram aliases)
  let metal = ctxMetal;
  if (/rose\s*gold|^rose$/.test(low)) {
    metal = "Rose Gold";
  } else if (/(diamond|^white$|platinum)/.test(low)) {
    metal = "Diamond";
  } else if (/(gold|^yellow$|\b\d+\s*gram\b)/.test(low)) {
    metal = "Gold";
  } else if (/^silver(\s+jewellery)?$/.test(low)) {
    metal = "Silver";
  }

  // 5. Curated themes / occasions / collections
  if (!category && !metal) {
    if (/^(daily\s*wear|dailywear|dailywear\s+jewellery)$/.test(low)) {
      return { q: "daily", category: "", metal: "" };
    }
    if (/(wedding|bridal|rivaah|bride\b|kundan|polki)/.test(low)) {
      return { q: "bridal", category: "", metal: "" };
    }
    if (/^(gemstone|emerald(\s+stone)?|ruby|sapphire)$/.test(low)) {
      const stone = /emerald/.test(low)
        ? "emerald"
        : /ruby/.test(low)
          ? "ruby"
          : /sapphire/.test(low)
            ? "sapphire"
            : "gemstone";
      return { q: stone, category: "", metal: "" };
    }
    if (/^(gifting|gifting\s+jewellery|birthday|anniversary)$/.test(low)) {
      return { q: "", category: "", metal: "", maxPrice: 100000 };
    }
    if (/^(men|men\s+jewellery|him)$/.test(low)) {
      return { q: "men", category: "", metal: "" };
    }
    if (/^origami\s+edit$/.test(low)) {
      return { q: "", category: "", metal: "Rose Gold" };
    }
  }

  // If metal or category was resolved (or matched via context), clear redundant q
  const resolved = Boolean(category || metal);
  return { q: resolved ? "" : text, category, metal };
}

export function menuUrl(label: string, context?: MenuFilterContext): string {
  const f = menuFilters(label, context);
  const params = new URLSearchParams();
  params.set("q", f.q);
  params.set("category", f.category);
  params.set("metal", f.metal);
  if (f.minPrice) params.set("minPrice", String(f.minPrice));
  if (f.maxPrice) params.set("maxPrice", String(f.maxPrice));
  params.set("sort", "");
  params.set("page", "1");
  return "/products?" + params.toString();
}
