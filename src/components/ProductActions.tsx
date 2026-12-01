import { useStoreInfo } from "./StoreProvider";
import { canOrder } from "@/lib/store-schema";
import { MapPin, Share2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { addToCart } from "@/lib/cart";
import { buyNowMessage, type Product } from "@/lib/products";
import { whatsappLink } from "@/lib/store-info";
import { toast } from "sonner";

export function ProductActions({ product, showCart = false }: { product: Product; showCart?: boolean }) {
  const STORE = useStoreInfo();
  const available = canOrder(product);

  const buyNow = () => {
    if (!available) return;
    const url = `${window.location.origin}/products/${product.slug}`;
    window.open(whatsappLink(buyNowMessage(product, url), STORE.whatsappNumber), "_blank", "noopener,noreferrer");
  };

  const shareProduct = async () => {
    const url = `${window.location.origin}/products/${product.slug}`;
    const shareData = {
      title: product.name,
      text: `${product.name} — ${product.category} in ${product.metal}\n${product.description}`,
      url,
    };
    if (typeof navigator !== "undefined" && navigator.share && navigator.canShare?.(shareData)) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // User cancelled share — not an error worth reporting
        if (err instanceof Error && err.name !== "AbortError") {
          toast.error("Could not share product.");
        }
      }
    } else {
      // Fallback: copy product URL to clipboard
      try {
        await navigator.clipboard.writeText(url);
        toast.success("Product link copied to clipboard!");
      } catch {
        toast.error("Could not copy link. Please copy the URL manually.");
      }
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-2 gap-2">
        <Button asChild variant="outline" className="border-site-import-primary text-site-import-primary">
          <a href={STORE.mapUrl} target="_blank" rel="noopener noreferrer">
            <MapPin className="h-4 w-4" />Get Store Location
          </a>
        </Button>
        <Button
          disabled={!available}
          onClick={buyNow}
          className="bg-site-import-primary text-site-import-primary-foreground hover:bg-site-import-primary/90"
        >
          {available ? "Buy Now" : "Out of stock"}
        </Button>
      </div>
      {showCart && (
        <div className="grid grid-cols-2 gap-2">
          <Button
            disabled={!available}
            variant="secondary"
            onClick={() => { addToCart(product.slug); toast.success(`${product.name} added to cart`); }}
          >
            <ShoppingBag className="h-4 w-4" />Add to Cart
          </Button>
          <Button
            variant="outline"
            onClick={shareProduct}
            className="border-site-import-border text-site-import-muted-foreground hover:text-site-import-primary"
            aria-label="Share this product"
          >
            <Share2 className="h-4 w-4" />Share
          </Button>
        </div>
      )}
      {!showCart && (
        <Button
          variant="ghost"
          size="sm"
          onClick={shareProduct}
          className="w-full justify-center gap-1 text-xs text-site-import-muted-foreground hover:text-site-import-primary"
          aria-label="Share this product"
        >
          <Share2 className="h-3.5 w-3.5" />Share product
        </Button>
      )}
    </div>
  );
}
