import weddingHero from "@/assets/prince-wedding-hero.jpg";
import diamondHero from "@/assets/prince-diamond-hero.jpg";

export type Product = {
  slug: string;
  name: string;
  category: string;
  metal: string;
  in_stock?: boolean;
  price: number;
  weight: string;
  image: string;
  description: string;
};

export const CATEGORIES = [
  "Rings",
  "Necklaces",
  "Earrings",
  "Bracelets",
  "Pendants",
  "Bangles",
  "Chains",
  "Mangalsutra",
  "Nose Pins",
  "Silver",
] as const;
export const METALS = ["Gold", "Rose Gold", "Diamond", "Silver"] as const;

export const PRODUCTS: Product[] = [
  { slug: "leaf-vine-diamond-ring", name: "Leaf Vine Diamond Ring", category: "Rings", metal: "Rose Gold", price: 48500, weight: "3.2 g", image: "/site-assets/2efd015d36c9487c.jpg", description: "A sweeping vine of marquise diamonds set in 18KT rose gold." },
  { slug: "marquise-halo-pendant", name: "Marquise Halo Pendant", category: "Pendants", metal: "Diamond", price: 36900, weight: "2.4 g", image: "/site-assets/c80e52c2d02b4588.jpg", description: "A marquise centre framed by a sparkling diamond halo on a yellow gold chain." },
  { slug: "solitaire-cuff-bracelet", name: "Solitaire Cuff Bracelet", category: "Bracelets", metal: "Rose Gold", price: 72400, weight: "8.6 g", image: "/site-assets/e2ae71b85eebf941.jpg", description: "A pavé rose gold bangle bracelet with a square solitaire cluster." },
  { slug: "crossover-diamond-ring", name: "Crossover Diamond Ring", category: "Rings", metal: "Gold", price: 41200, weight: "3.8 g", image: "/site-assets/bd489986e613719f.webp", description: "Two diamond-studded bands intertwine around a brilliant centre stone." },
  { slug: "royal-kundan-bridal-set", name: "Royal Kundan Bridal Set", category: "Necklaces", metal: "Gold", price: 285000, weight: "62 g", image: weddingHero, description: "A grand 22KT gold bridal necklace with matching jhumkas for the wedding day." },
  { slug: "emerald-pearl-necklace", name: "Emerald Pearl Necklace", category: "Necklaces", metal: "Diamond", price: 198000, weight: "41 g", image: diamondHero, description: "Diamonds, emeralds and pearl drops set in a temple-inspired collar." },
  { slug: "blue-cascade-collection", name: "Blue Cascade Collection", category: "Necklaces", metal: "Rose Gold", price: 89900, weight: "14 g", image: "/site-assets/56c04a6582edfa00.jpg", description: "Delicate rose gold necklace and earring pieces for evening wear." },
  { slug: "diamond-hour-drop-earrings", name: "Diamond Hour Drop Earrings", category: "Earrings", metal: "Diamond", price: 56700, weight: "4.1 g", image: "/site-assets/58bc918b195e8dd1.webp", description: "Linear diamond drops that move gracefully with every turn." },
  { slug: "everyday-layered-chain", name: "Everyday Layered Chain", category: "Necklaces", metal: "Gold", price: 32500, weight: "6.3 g", image: "/site-assets/884158cbbb5d448f.jpg", description: "A fine layered gold chain made for daily styling." },
  { slug: "petal-glow-earrings", name: "Petal Glow Earrings", category: "Earrings", metal: "Gold", price: 27800, weight: "3.5 g", image: "/site-assets/fcf837a3c8cdcdfe.webp", description: "Light gold earrings with a petal motif and a soft polished finish." },
  { slug: "lotus-gold-mangalsutra", name: "Lotus Gold Mangalsutra", category: "Mangalsutra", metal: "Gold", price: 64500, weight: "9.4 g", image: "/site-assets/Find Your Perfect Match Section/Elegant Gold Lotus Mangalsutra on Teal.png", description: "Traditional 22KT gold lotus mangalsutra with fine black beads and diamond accents for daily and bridal wear." },
  { slug: "floral-diamond-gold-bangles", name: "Floral Diamond Gold Bangles", category: "Bangles", metal: "Gold", price: 142000, weight: "24.5 g", image: "/site-assets/Find Your Perfect Match Section/Floral Diamond Gold Bangle Set.png", description: "Handcrafted 22KT gold floral diamond bangles designed for weddings and festive occasions." },
  { slug: "lustrous-gold-chain", name: "Lustrous Gold Chain", category: "Chains", metal: "Gold", price: 46800, weight: "8.2 g", image: "/site-assets/Find Your Perfect Match Section/Lustrous Gold Chains on Teal Velvet.png", description: "Polished 22KT gold layered link chain crafted for men and women daily styling." },
  { slug: "floral-diamond-nose-pin", name: "Floral Diamond Nose Pin", category: "Nose Pins", metal: "Diamond", price: 14500, weight: "0.8 g", image: "/site-assets/Find Your Perfect Match Section/Diamond Floral Swirl Pendant on Teal Velvet.png", description: "Delicate 18KT gold and diamond floral nose pin for everyday elegance." },
  { slug: "silver-krishna-hanuman-idols", name: "Silver Krishna & Hanuman Idols", category: "Silver", metal: "Silver", price: 18500, weight: "120 g", image: "/site-assets/New Arrivals/Silver Krishna and Hanuman Shrine.png", description: "Pure hallmarked 999 silver Krishna and Hanuman idols crafted for auspicious gifting and home shrines." },
];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export type ProductFilters = {
  q: string;
  category: string;
  metal: string;
  sort: string;
  maxPrice: number;
  minPrice?: number;
};

const QUERY_SYNONYMS: Record<string, string[]> = {
  daily: ["daily", "everyday", "light", "delicate", "fine"],
  dailywear: ["daily", "everyday", "light", "delicate", "fine"],
  bridal: ["bridal", "wedding", "kundan", "temple", "mangalsutra", "bangle"],
  wedding: ["wedding", "bridal", "kundan", "temple", "mangalsutra", "bangle"],
  gemstone: ["gemstone", "emerald", "ruby", "sapphire", "pearl", "stone"],
  emerald: ["emerald", "gemstone", "pearl"],
  ruby: ["ruby", "gemstone", "kundan"],
  sapphire: ["sapphire", "gemstone", "blue"],
  men: ["men", "chain", "band", "cuff", "ring", "bracelet"],
  silver: ["silver", "idol", "shrine"],
};

function stemToken(token: string): string {
  if (token.length > 4 && token.endsWith("ies")) return token.slice(0, -3) + "y";
  if (token.length > 3 && token.endsWith("s") && !token.endsWith("ss")) return token.slice(0, -1);
  return token;
}

function matchesQuery(haystack: string, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  if (haystack.includes(q)) return true;

  const directSyns = QUERY_SYNONYMS[q];
  if (directSyns) {
    return directSyns.some((s) => haystack.includes(s));
  }

  const tokens = q
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1 && !["and", "for", "the", "with", "wear", "jewellery", "jewelry"].includes(t));

  if (tokens.length === 0) return true;

  return tokens.every((tok) => {
    const stem = stemToken(tok);
    const syns = QUERY_SYNONYMS[tok] ?? QUERY_SYNONYMS[stem];
    if (syns) return syns.some((s) => haystack.includes(s));
    return haystack.includes(tok) || haystack.includes(stem);
  });
}

export function filterProducts(list: Product[], f: ProductFilters) {
  const minPrice = f.minPrice ?? 0;
  const targetCat = f.category.trim().toLowerCase();
  const targetMetal = f.metal.trim().toLowerCase();

  // Check whether any item in the catalog actually carries this exact category.
  // If not (e.g. a live DB that hasn't added a "Chains" or "Bangles" category yet),
  // fall back to matching the category stem in name/description so relevant items still appear.
  const hasExactCategory =
    !targetCat || list.some((p) => p.category.toLowerCase() === targetCat);
  const catStem = stemToken(targetCat);

  const out = list.filter((p) => {
    const hay = `${p.name} ${p.category} ${p.metal} ${p.description}`.toLowerCase();
    const catMatch =
      !targetCat ||
      p.category.toLowerCase() === targetCat ||
      (!hasExactCategory && catStem.length > 2 && hay.includes(catStem));
    const metalMatch = !targetMetal || p.metal.toLowerCase() === targetMetal;

    return (
      matchesQuery(hay, f.q) &&
      catMatch &&
      metalMatch &&
      (!minPrice || p.price >= minPrice) &&
      (!f.maxPrice || p.price <= f.maxPrice)
    );
  });

  if (f.sort === "price-asc") out.sort((a, b) => a.price - b.price);
  if (f.sort === "price-desc") out.sort((a, b) => b.price - a.price);
  if (f.sort === "name") out.sort((a, b) => a.name.localeCompare(b.name));
  return out;
}

export const PAGE_SIZE = 6;

export function paginate<T>(list: T[], page: number) {
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pages);
  return { items: list.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE), pages, current };
}

export function buyNowMessage(p: Product, url: string) {
  return `Hi Priince Jewellers, I want to buy this product:\n\n${p.name}\nCategory: ${p.category}\nMetal: ${p.metal}\nWeight: ${p.weight}\nPrice: ₹${p.price.toLocaleString("en-IN")}\nLink: ${url}`;
}
