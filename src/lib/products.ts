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

export const CATEGORIES = ["Rings", "Necklaces", "Earrings", "Bracelets", "Pendants"] as const;
export const METALS = ["Gold", "Rose Gold", "Diamond"] as const;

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
];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export type ProductFilters = { q: string; category: string; metal: string; sort: string; maxPrice: number };

export function filterProducts(list: Product[], f: ProductFilters) {
  const q = f.q.trim().toLowerCase();
  const out = list.filter(
    (p) =>
      (!q || `${p.name} ${p.category} ${p.metal} ${p.description}`.toLowerCase().includes(q)) &&
      (!f.category || p.category === f.category) &&
      (!f.metal || p.metal === f.metal) &&
      (!f.maxPrice || p.price <= f.maxPrice),
  );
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
