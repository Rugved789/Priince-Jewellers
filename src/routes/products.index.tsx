import { useStore } from "@/components/StoreProvider";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { ProductActions } from "@/components/ProductActions";
import { filterProducts, paginate } from "@/lib/products";
import { formatPrice } from "@/lib/store-info";

type Search = { q: string; category: string; metal: string; sort: string; page: number };

export const Route = createFileRoute("/products/")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    q: typeof s["q"] === "string" ? s["q"] : "",
    category: typeof s["category"] === "string" ? s["category"] : "",
    metal: typeof s["metal"] === "string" ? s["metal"] : "",
    sort: typeof s["sort"] === "string" ? s["sort"] : "",
    page: Number(s["page"]) > 0 ? Math.floor(Number(s["page"])) : 1,
  }),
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
  { label: "Any price", value: 0 },
  { label: "Under ₹30,000", value: 30000 },
  { label: "Under ₹50,000", value: 50000 },
  { label: "Under ₹1,00,000", value: 100000 },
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
  const categories = Array.from(new Set(products.map(p => p.category)));
  const metals = Array.from(new Set(products.map(p => p.metal)));
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/products/" });
  const [maxPrice, setMaxPrice] = useState(0);
  const [q, setQ] = useState(search.q);
  useEffect(() => setQ(search.q), [search.q]);

  const update = (patch: Partial<Search>) =>
    navigate({ search: (prev) => ({ ...prev, page: 1, ...patch }) });

  const results = filterProducts(products, { ...search, maxPrice });
  const { items, pages, current } = paginate(results, search.page);

  // Recommended products: shown only when there are no matching results.
  // Pick up to 6 random products from the full catalog, excluding nothing (they can't duplicate since there are no results).
  const recommended = useMemo(() => {
    if (results.length > 0) return [];
    // Use a seed based on the search query so it's stable across renders for the same query
    const seed = search.q.split("").reduce((acc, c) => acc + c.charCodeAt(0), 42);
    return seededShuffle(products, seed).slice(0, 6);
  }, [results.length, products, search.q]);

  const hasActiveFilter = search.q || search.category || search.metal || maxPrice > 0;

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
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select
          aria-label="Metal"
          value={search.metal}
          onChange={(e) => update({ metal: e.target.value })}
          className={select}
        >
          <option value="">All metals</option>
          {metals.map((m) => <option key={m}>{m}</option>)}
        </select>
        <div className="grid grid-cols-2 gap-2">
          <select
            aria-label="Price"
            value={maxPrice}
            onChange={(e) => { setMaxPrice(Number(e.target.value)); update({}); }}
            className={select}
          >
            {PRICE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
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
                onClick={() => { setMaxPrice(0); update({ q: "", category: "", metal: "", sort: "" }); }}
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
