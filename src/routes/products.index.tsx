import { useStore } from "@/components/StoreProvider";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { ProductActions } from "@/components/ProductActions";
import { filterProducts, paginate } from "@/lib/products";
import { formatPrice } from "@/lib/store-info";

type Search = {
  q: string;
  category: string;
  metal: string;
  minPrice?: number;
  maxPrice?: number;
  sort: string;
  page: number;
};

export const Route = createFileRoute("/products/")({
  validateSearch: (s: Record<string, unknown>): Search => {
    const minPrice = Number(s["minPrice"]) > 0 ? Math.floor(Number(s["minPrice"])) : 0;
    const maxPrice = Number(s["maxPrice"]) > 0 ? Math.floor(Number(s["maxPrice"])) : 0;
    return {
      q: typeof s["q"] === "string" ? s["q"] : "",
      category: typeof s["category"] === "string" ? s["category"] : "",
      metal: typeof s["metal"] === "string" ? s["metal"] : "",
      ...(minPrice > 0 ? { minPrice } : {}),
      ...(maxPrice > 0 ? { maxPrice } : {}),
      sort: typeof s["sort"] === "string" ? s["sort"] : "",
      page: Number(s["page"]) > 0 ? Math.floor(Number(s["page"])) : 1,
    };
  },
  head: () => ({
    meta: [
      { title: "Shop Jewellery | Priince Jewellers" },
      { name: "description", content: "Browse rings, necklaces, earrings, bracelets and pendants from Priince Jewellers, A Unit Of SBSKK." },
      { property: "og:title", content: "Shop Jewellery | Priince Jewellers" },
      { property: "og:description", content: "Browse rings, necklaces, earrings, bracelets and pendants from Priince Jewellers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});

const PRICE_OPTIONS = [
  { key: "0-0", label: "Any price", minPrice: 0, maxPrice: 0 },
  { key: "0-10000", label: "Under ₹10,000", minPrice: 0, maxPrice: 10000 },
  { key: "0-25000", label: "Under ₹25,000", minPrice: 0, maxPrice: 25000 },
  { key: "0-30000", label: "Under ₹30,000", minPrice: 0, maxPrice: 30000 },
  { key: "0-50000", label: "Under ₹50,000", minPrice: 0, maxPrice: 50000 },
  { key: "25000-50000", label: "₹25,000 – ₹50,000", minPrice: 25000, maxPrice: 50000 },
  { key: "50000-100000", label: "₹50,000 – ₹1,00,000", minPrice: 50000, maxPrice: 100000 },
  { key: "0-100000", label: "Under ₹1,00,000", minPrice: 0, maxPrice: 100000 },
  { key: "100000-0", label: "₹1,00,000 & Above", minPrice: 100000, maxPrice: 0 },
];

/** Deterministically shuffles a copy of an array using a seed so SSR and client produce the same order. */
function seededShuffle<T>(arr: T[], seed: number): T[] {
  const copy = [...arr];
  let s = seed;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    const j = Math.abs(s) % (i + 1);
    const tmp = copy[i] as T;
    copy[i] = copy[j] as T;
    copy[j] = tmp;
  }
  return copy;
}

function ProductCard({ p }: { p: ReturnType<typeof useStore>["products"][number] }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-site-import-border">
      <Link to="/products/$slug" params={{ slug: p.slug }} className="block aspect-square overflow-hidden bg-site-import-card">
        <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform hover:scale-105" />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex-1">
          <p className="text-xs uppercase tracking-widest text-site-import-muted-foreground">{p.category} · {p.metal}</p>
          <Link to="/products/$slug" params={{ slug: p.slug }} className="mt-1 block text-lg font-semibold hover:text-site-import-primary">{p.name}</Link>
          <p className="mt-1 font-semibold text-site-import-primary">{formatPrice(p.price)}</p>
        </div>
        <ProductActions product={p} />
      </div>
    </article>
  );
}

function ProductsPage() {
  const { products } = useStore();
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/products/" });

  const categories = useMemo(() => {
    const list = Array.from(new Set(products.map((p) => p.category)));
    if (search.category && !list.includes(search.category)) list.push(search.category);
    return list;
  }, [products, search.category]);

  const metals = useMemo(() => {
    const list = Array.from(new Set(products.map((p) => p.metal)));
    if (search.metal && !list.includes(search.metal)) list.push(search.metal);
    return list;
  }, [products, search.metal]);

  const [q, setQ] = useState(search.q);
  useEffect(() => setQ(search.q), [search.q]);

  const minPrice = search.minPrice ?? 0;
  const maxPrice = search.maxPrice ?? 0;

  const priceKey = `${minPrice}-${maxPrice}`;
  const priceOptions = useMemo(() => {
    if (PRICE_OPTIONS.some((o) => o.key === priceKey)) return PRICE_OPTIONS;
    const label =
      minPrice && maxPrice
        ? `${formatPrice(minPrice)} – ${formatPrice(maxPrice)}`
        : maxPrice
          ? `Under ${formatPrice(maxPrice)}`
          : `${formatPrice(minPrice)} & Above`;
    return [...PRICE_OPTIONS, { key: priceKey, label, minPrice, maxPrice }];
  }, [priceKey, minPrice, maxPrice]);

  const update = (patch: Partial<Search>) =>
    navigate({ search: (prev) => ({ ...prev, page: 1, ...patch }) });

  const results = filterProducts(products, { ...search, minPrice, maxPrice });
  const { items, pages, current } = paginate(results, search.page);

  // Recommended products: shown only when there are no matching results.
  const recommended = useMemo(() => {
    if (results.length > 0) return [];
    const seed = `${search.q}|${search.category}|${search.metal}|${minPrice}|${maxPrice}`
      .split("")
      .reduce((acc, c) => acc + c.charCodeAt(0), 42);
    return seededShuffle(products, seed).slice(0, 6);
  }, [results.length, products, search.q, search.category, search.metal, minPrice, maxPrice]);

  const hasActiveFilter = Boolean(
    search.q || search.category || search.metal || minPrice > 0 || maxPrice > 0,
  );

  const select = "w-full rounded-md border border-site-import-border bg-site-import-background px-3 py-2 text-sm";

  return (
    <PageShell>
      <h1 className="text-3xl font-semibold text-site-import-primary">Our Jewellery</h1>
      <p className="mt-1 text-site-import-muted-foreground">
        {results.length} Matching Result{results.length !== 1 ? "s" : ""}
      </p>

      <div className="mt-5 grid gap-3 rounded-lg bg-site-import-card p-4 md:grid-cols-5">
        <form className="md:col-span-2" onSubmit={(e) => { e.preventDefault(); update({ q }); }}>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products"
            aria-label="Search products"
            className={select}
          />
        </form>
        <select
          aria-label="Category"
          value={search.category}
          onChange={(e) => update({ category: e.target.value })}
          className={select}
        >
          <option value="">All categories</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select
          aria-label="Metal"
          value={search.metal}
          onChange={(e) => update({ metal: e.target.value })}
          className={select}
        >
          <option value="">All metals</option>
          {metals.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
        <div className="grid grid-cols-2 gap-2">
          <select
            aria-label="Price"
            value={priceKey}
            onChange={(e) => {
              const found = priceOptions.find((o) => o.key === e.target.value);
              if (found) update({ minPrice: found.minPrice, maxPrice: found.maxPrice });
            }}
            className={select}
          >
            {priceOptions.map((o) => <option key={o.key} value={o.key}>{o.label}</option>)}
          </select>
          <select
            aria-label="Sort"
            value={search.sort}
            onChange={(e) => update({ sort: e.target.value })}
            className={select}
          >
            <option value="">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name</option>
          </select>
        </div>
      </div>

      {items.length > 0 ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      ) : (
        <div className="mt-8">
          <div className="rounded-lg border border-site-import-border bg-site-import-card px-6 py-10 text-center">
            <p className="text-lg font-medium text-site-import-foreground">
              0 Matching Results
            </p>
            <p className="mt-2 text-sm text-site-import-muted-foreground">
              {hasActiveFilter
                ? "No products match your current filters. Try adjusting your search or browse our recommendations below."
                : "No products are available right now."}
            </p>
            {hasActiveFilter && (
              <button
                onClick={() => update({ q: "", category: "", metal: "", minPrice: 0, maxPrice: 0, sort: "" })}
                className="mt-4 rounded-md border border-site-import-border px-4 py-2 text-sm text-site-import-primary hover:bg-site-import-card"
              >
                Clear all filters
              </button>
            )}
          </div>

          {recommended.length > 0 && (
            <section className="mt-10" aria-label="Recommended products">
              <h2 className="text-xl font-semibold text-site-import-primary">You May Also Like</h2>
              <p className="mt-1 text-sm text-site-import-muted-foreground">Explore our recommended products from the full catalogue.</p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {recommended.map((p) => <ProductCard key={p.slug} p={p} />)}
              </div>
            </section>
          )}
        </div>
      )}

      {pages > 1 && items.length > 0 && (
        <nav aria-label="Pagination" className="mt-8 flex justify-center gap-2">
          <button
            disabled={current === 1}
            onClick={() => navigate({ search: (prev) => ({ ...prev, page: current - 1 }) })}
            className="rounded-md border border-site-import-border px-3 py-2 text-sm disabled:opacity-40"
          >
            Previous
          </button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              aria-current={n === current ? "page" : undefined}
              onClick={() => navigate({ search: (prev) => ({ ...prev, page: n }) })}
              className={`rounded-md px-3 py-2 text-sm ${n === current ? "bg-site-import-primary text-site-import-primary-foreground" : "border border-site-import-border"}`}
            >
              {n}
            </button>
          ))}
          <button
            disabled={current === pages}
            onClick={() => navigate({ search: (prev) => ({ ...prev, page: current + 1 }) })}
            className="rounded-md border border-site-import-border px-3 py-2 text-sm disabled:opacity-40"
          >
            Next
          </button>
        </nav>
      )}
    </PageShell>
  );
}
