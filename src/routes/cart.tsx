import { useStore, useStoreInfo } from "@/components/StoreProvider";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/PageShell";
import { clearCart, setQty, useCart } from "@/lib/cart";
import { getProduct } from "@/lib/products";
import { formatPrice, whatsappLink } from "@/lib/store-info";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart | Priince Jewellers" },
      { name: "description", content: "Review the jewellery in your cart and order through WhatsApp." },
      { property: "og:title", content: "Your Cart | Priince Jewellers" },
      { property: "og:description", content: "Review the jewellery in your cart and order through WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { products } = useStore();
  const STORE = useStoreInfo();
  const lines = useCart().flatMap((l) => {
    const p = products.find(p => p.slug === l.slug);
    return p ? [{ ...l, product: p }] : [];
  });
  const total = lines.reduce((n, l) => n + l.product.price * l.qty, 0);
  const order = () => {
    const origin = window.location.origin;
    const text = `Hi Priince Jewellers, I want to order:\n\n${lines.map((l) => `${l.product.name} x${l.qty} – ₹${(l.product.price * l.qty).toLocaleString("en-IN")}\n${origin}/products/${l.slug}`).join("\n\n")}\n\nTotal: ₹${total.toLocaleString("en-IN")}`;
    window.open(whatsappLink(text, STORE.whatsappNumber), "_blank", "noopener,noreferrer");
  };
  return (
    <PageShell>
      <h1 className="text-3xl font-semibold text-site-import-primary">Your Cart</h1>
      {lines.length === 0 ? (
        <p className="py-12">Your cart is empty. <Link to="/products" search={{ q: "", category: "", metal: "", sort: "", page: 1 }} className="text-site-import-primary underline">Browse jewellery</Link></p>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <ul className="space-y-4 md:col-span-2">
            {lines.map((l) => (
              <li key={l.slug} className="flex gap-4 rounded-lg border border-site-import-border p-3">
                <img src={l.product.image} alt={l.product.name} className="h-24 w-24 rounded object-cover" />
                <div className="flex-1">
                  <Link to="/products/$slug" params={{ slug: l.slug }} className="font-semibold">{l.product.name}</Link>
                  <p className="text-site-import-primary">{formatPrice(l.product.price)}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <Button size="sm" variant="outline" aria-label="Decrease quantity" onClick={() => setQty(l.slug, l.qty - 1)}>−</Button>
                    <span aria-label="Quantity">{l.qty}</span>
                    <Button size="sm" variant="outline" aria-label="Increase quantity" onClick={() => setQty(l.slug, l.qty + 1)}>+</Button>
                    <Button size="sm" variant="ghost" onClick={() => setQty(l.slug, 0)}>Remove</Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <aside className="h-fit rounded-lg bg-site-import-card p-4">
            <p className="flex justify-between font-semibold"><span>Total</span><span>{formatPrice(total)}</span></p>
            <Button disabled={lines.some(l => l.product.in_stock === false)} onClick={order} className="mt-4 w-full bg-site-import-primary text-site-import-primary-foreground">Order on WhatsApp</Button>
            <Button variant="ghost" onClick={clearCart} className="mt-2 w-full">Clear cart</Button>
          </aside>
        </div>
      )}
    </PageShell>
  );
}
