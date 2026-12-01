import { storeQuery } from "@/lib/store-query";
import { useStore } from "@/components/StoreProvider";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { ProductActions } from "@/components/ProductActions";
import { getProduct, PRODUCTS } from "@/lib/products";
import { formatPrice } from "@/lib/store-info";

const allSearch = { q: "", category: "", metal: "", sort: "", page: 1 };

export const Route = createFileRoute("/products/$slug")({
  loader: async ({ params, context }) => {
    const data = await context.queryClient.ensureQueryData(storeQuery);
    const product = data.products.find(p => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} | Priince Jewellers` },
          { name: "description", content: loaderData.product.description },
          { property: "og:title", content: `${loaderData.product.name} | Priince Jewellers` },
          { property: "og:description", content: loaderData.product.description },
          { property: "og:type", content: "product" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Product unavailable | Priince Jewellers" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <PageShell>
      <p className="py-16 text-center">This product could not be found. <Link to="/products" search={allSearch} className="text-site-import-primary underline">See all products</Link></p>
    </PageShell>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { products } = useStore();
  const currentProduct = products.find(p => p.slug === product.slug);
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);
  return (
    <PageShell>
      <Link to="/products" search={allSearch} className="text-sm text-site-import-primary">← All products</Link>
      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-lg bg-site-import-card">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-site-import-muted-foreground">{product.category} · {product.metal}</p>
          <h1 className="mt-2 text-3xl font-semibold">{product.name}</h1>
          <p className="mt-3 text-2xl font-semibold text-site-import-primary">{formatPrice(product.price)}</p>
          <p className="mt-4 text-site-import-muted-foreground">{product.description}</p>
          <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
            <dt className="text-site-import-muted-foreground">Metal</dt><dd>{product.metal}</dd>
            <dt className="text-site-import-muted-foreground">Weight</dt><dd>{product.weight}</dd>
          </dl>
          <div className="mt-6"><ProductActions product={currentProduct ?? product} showCart /></div>
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold">You may also like</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {related.map((p) => (
              <Link key={p.slug} to="/products/$slug" params={{ slug: p.slug }} className="overflow-hidden rounded-lg border border-site-import-border">
                <img src={p.image} alt={p.name} loading="lazy" className="aspect-square w-full object-cover" />
                <p className="p-3 font-medium">{p.name}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}
