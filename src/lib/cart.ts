import { useSyncExternalStore } from "react";

export type CartLine = { slug: string; qty: number };
const KEY = "priince-cart";
const listeners = new Set<() => void>();
let cache: CartLine[] | null = null;
const EMPTY: CartLine[] = [];

function read(): CartLine[] {
  if (cache) return cache;
  try {
    cache = JSON.parse(window.localStorage.getItem(KEY) || "[]");
  } catch {
    cache = [];
  }
  return cache!;
}
function write(lines: CartLine[]) {
  cache = lines;
  try { window.localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* storage unavailable */ }
  listeners.forEach((l) => l());
}
export function addToCart(slug: string) {
  const lines = read();
  const found = lines.find((l) => l.slug === slug);
  write(found ? lines.map((l) => (l.slug === slug ? { ...l, qty: l.qty + 1 } : l)) : [...lines, { slug, qty: 1 }]);
}
export function setQty(slug: string, qty: number) {
  write(qty <= 0 ? read().filter((l) => l.slug !== slug) : read().map((l) => (l.slug === slug ? { ...l, qty } : l)));
}
export function clearCart() { write([]); }
export function useCart() {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb); },
    read,
    () => EMPTY,
  );
}
