import { useStoreInfo } from "./StoreProvider";
import { Link, useNavigate } from "@tanstack/react-router";
import { MapPin, Menu, Search, ShoppingBag } from "lucide-react";
import { useState, type FormEvent } from "react";
import brandLogo from "@/assets/priince-jewellers-logo.png";
import { useCart } from "@/lib/cart";
import { STORE } from "@/lib/store-info";

export function SiteHeader({ onToggleMenu }: { onToggleMenu?: () => void }) {
  const STORE = useStoreInfo();
  const navigate = useNavigate();
  const cart = useCart();
  const count = cart.reduce((n, l) => n + l.qty, 0);
  const [q, setQ] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    navigate({ to: "/products", search: { q, category: "", metal: "", sort: "", page: 1 } });
  };
  return (
    <header className="pj-header sticky top-0 z-[1000] border-b border-site-import-border bg-site-import-background">
      <div className="mx-auto flex max-w-[1300px] items-center gap-3 px-3 py-2 md:gap-6 md:px-6">
        {onToggleMenu && (
          <button type="button" aria-label="Open menu" onClick={onToggleMenu} className="flex h-10 w-10 items-center justify-center text-site-import-primary lg:hidden" style={{ background: 'transparent', boxShadow: 'none' }}>
            <Menu className="h-6 w-6" strokeWidth={1.5} />
          </button>
        )}
        <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="Priince Jewellers home">
          <img src={brandLogo} alt="Priince Jewellers, A Unit Of SBSKK" width={56} height={56} className="h-11 w-11 rounded object-contain md:h-14 md:w-14 pj-header-logo" />
          <span className="leading-tight">
            <span className="block text-sm font-bold text-site-import-primary md:text-base">{STORE.name}</span>
            <span className="hidden text-[11px] uppercase tracking-widest text-site-import-muted-foreground sm:block">{STORE.unit}</span>
          </span>
        </Link>
        <form onSubmit={submit} role="search" className="order-last flex min-w-0 w-full basis-full items-center gap-2 rounded-full border border-site-import-border px-4 py-2 md:order-none md:basis-auto md:flex-1">
          <Search className="h-4 w-4 shrink-0 text-site-import-primary" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search rings, necklaces, earrings..."
            aria-label="Search products"
            className="w-full bg-transparent text-sm text-site-import-foreground outline-none"
          />
        </form>
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <a href={STORE.mapUrl} target="_blank" rel="noopener noreferrer" aria-label="Store location" className="flex h-10 w-10 items-center justify-center text-gold">
            <MapPin className="h-6 w-6" />
          </a>
          <Link to="/cart" aria-label={`Cart, ${count} items`} className="relative flex h-10 w-10 items-center justify-center text-site-import-primary">
            <ShoppingBag className="h-6 w-6" />
            {count > 0 && (
              <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-site-import-primary px-1 text-[11px] text-site-import-primary-foreground">{count}</span>
            )}
          </Link>
        </div>
      </div>
      <style>{".pj-header{flex-wrap:wrap}.pj-header>div{flex-wrap:wrap}@media(min-width:768px){.pj-header>div{flex-wrap:nowrap}}.pj-header-logo{mix-blend-mode:multiply;background:white !important;filter:contrast(1.2) brightness(1.1);border-radius:50%;padding:2px}"}</style>
    </header>
  );
}
