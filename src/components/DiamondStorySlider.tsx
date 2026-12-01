/**
 * DiamondStorySlider
 * Replaces the broken Firework (fw-storyblock) third-party widget.
 *
 * Layout: a fan/deck of portrait cards (like Stories).
 * - The active card is front-and-centre.
 * - Up to 2 "ghost" cards peek in from behind on each side.
 * - Clicking a ghost card or the chevron arrows advances the deck.
 * - Share button copies the page URL + product name to clipboard.
 * - Open Full button opens the product detail page.
 */

import { useState, useCallback } from "react";
import { Link } from "@tanstack/react-router";
import { Share2, Maximize2, ChevronLeft, ChevronRight } from "lucide-react";
import { PRODUCTS } from "@/lib/products";
import { formatPrice } from "@/lib/store-info";

const STORY_IMAGES = [
  "/site-assets/Diamond Rings/Twin Gold Halo Diamond Rings.png",
  "/site-assets/Pendants/Ornate Gold Filigree Pendant with Ruby Accents.png",
  "/site-assets/Diamond Rings/Layered Gold Diamond Band Ring.png",
  "/site-assets/Earrings/Ornate Gold Flower Earrings with Ruby Drops.png",
  "/site-assets/Mens Ring/Gold Baguette and Pavé Ring Duo.png",
];

// Use the diamond / gemstone products for this section, with updated showcase images
const STORY_PRODUCTS = PRODUCTS.filter(
  (p) => p.metal === "Diamond" || p.category === "Necklaces" || p.category === "Rings"
).slice(0, 5);

// Fallback: if fewer than 3 products, fill with all products
const CARDS = (STORY_PRODUCTS.length >= 3 ? STORY_PRODUCTS : PRODUCTS.slice(0, 5)).map((p, idx) => ({
  ...p,
  image: STORY_IMAGES[idx % STORY_IMAGES.length] ?? p.image,
}));

type CardPos = "far-left" | "left" | "center" | "right" | "far-right" | "hidden";

function getPosition(index: number, active: number, total: number): CardPos {
  const rel = ((index - active) % total + total) % total;
  if (rel === 0) return "center";
  if (rel === 1) return "right";
  if (rel === 2) return "far-right";
  if (rel === total - 1) return "left";
  if (rel === total - 2) return "far-left";
  return "hidden";
}

const posStyle: Record<CardPos, React.CSSProperties> = {
  "center":    { zIndex: 10, transform: "translateX(0) scale(1)",      opacity: 1,    filter: "none" },
  "right":     { zIndex: 7,  transform: "translateX(52%) scale(0.84)", opacity: 0.85, filter: "brightness(0.78)" },
  "far-right": { zIndex: 4,  transform: "translateX(80%) scale(0.68)", opacity: 0.6,  filter: "brightness(0.6)"  },
  "left":      { zIndex: 7,  transform: "translateX(-52%) scale(0.84)",opacity: 0.85, filter: "brightness(0.78)" },
  "far-left":  { zIndex: 4,  transform: "translateX(-80%) scale(0.68)",opacity: 0.6,  filter: "brightness(0.6)"  },
  "hidden":    { zIndex: 0,  transform: "translateX(0) scale(0.4)",    opacity: 0,    pointerEvents: "none"      },
};

export function DiamondStorySlider() {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const total = CARDS.length;

  const go = useCallback((next: number) => setActive(((next % total) + total) % total), [total]);
  const prev = () => go(active - 1);
  const next = () => go(active + 1);

  const card = CARDS[active]!;

  const handleShare = async () => {
    if (!card) return;
    const url = `${window.location.origin}/products/${card.slug}`;
    const text = `${card.name} — ${formatPrice(card.price)}\n${url}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: card.name, text: card.description, url });
      } else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      /* user cancelled */
    }
  };

  return (
    <section className="pj-story-section">
      {/* Card deck */}
      <div className="pj-story-deck" role="region" aria-label="Diamond styling stories">
        {CARDS.map((p, i) => {
          const pos = getPosition(i, active, total);
          const isCenter = pos === "center";
          const isClickable = pos === "left" || pos === "right" || pos === "far-left" || pos === "far-right";

          return (
            <div
              key={p.slug}
              className="pj-story-card"
              style={{ ...posStyle[pos], transition: "transform 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.4s, filter 0.4s" }}
              onClick={() => isClickable ? go(i) : undefined}
              aria-hidden={!isCenter}
              tabIndex={isCenter ? 0 : -1}
            >
              {/* Top bar */}
              {isCenter && (
                <div className="pj-story-topbar">
                  <span className="pj-story-title-text">{p.description.slice(0, 52)}{p.description.length > 52 ? "…" : ""}</span>
                  <div className="pj-story-actions">
                    <button
                      type="button"
                      className="pj-story-btn"
                      onClick={(e) => { e.stopPropagation(); handleShare(); }}
                      aria-label="Share this product"
                      title={copied ? "Link copied!" : "Share"}
                    >
                      <Share2 size={16} />
                    </button>
                    <Link
                      to="/products/$slug"
                      params={{ slug: p.slug }}
                      className="pj-story-btn"
                      aria-label="Open full product page"
                      title="Open full page"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Maximize2 size={16} />
                    </Link>
                  </div>
                </div>
              )}

              {/* Image */}
              <img
                src={p.image}
                alt={p.name}
                className="pj-story-img"
                loading={i === 0 ? "eager" : "lazy"}
              />

              {/* Bottom strip (active card only) */}
              {isCenter && (
                <div className="pj-story-bottom">
                  <div className="pj-story-products-row">
                    {CARDS.map((cp, ci) => (
                      <button
                        key={cp.slug}
                        type="button"
                        className={`pj-story-thumb${ci === active ? " pj-story-thumb--active" : ""}`}
                        onClick={(e) => { e.stopPropagation(); go(ci); }}
                        aria-label={`Go to ${cp.name}`}
                      >
                        <img src={cp.image} alt={cp.name} className="pj-story-thumb-img" />
                        <span className="pj-story-thumb-name">{cp.name}</span>
                      </button>
                    ))}
                  </div>
                  {/* Dot indicators */}
                  <div className="pj-story-dots">
                    {CARDS.map((_, di) => (
                      <button
                        key={di}
                        type="button"
                        className={`pj-story-dot${di === active ? " pj-story-dot--active" : ""}`}
                        onClick={(e) => { e.stopPropagation(); go(di); }}
                        aria-label={`Go to slide ${di + 1}`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* Chevron navigation */}
        <button type="button" className="pj-story-nav pj-story-nav--prev" onClick={prev} aria-label="Previous">
          <ChevronLeft size={22} />
        </button>
        <button type="button" className="pj-story-nav pj-story-nav--next" onClick={next} aria-label="Next">
          <ChevronRight size={22} />
        </button>
      </div>

      <style>{`
        .pj-story-section {
          position: relative;
          padding: 24px 0 48px;
          overflow: hidden;
        }

        /* Deck container — clipping so side cards don't overflow page */
        .pj-story-deck {
          position: relative;
          width: 100%;
          max-width: 700px;
          margin: 0 auto;
          height: 75vh;
          min-height: 420px;
          max-height: 700px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Each card is absolutely centred; transform moves it */
        .pj-story-card {
          position: absolute;
          width: 46%;
          max-width: 320px;
          min-width: 200px;
          height: 100%;
          border-radius: 18px;
          overflow: hidden;
          cursor: pointer;
          background: #1a1a2e;
          box-shadow: 0 8px 40px rgba(0,0,0,0.28);
          display: flex;
          flex-direction: column;
          will-change: transform, opacity;
        }

        /* Centre card: not clickable on the card itself, only on buttons inside */
        .pj-story-card:has(+ .pj-story-topbar) {
          cursor: default;
        }

        .pj-story-topbar {
          position: absolute;
          top: 0; left: 0; right: 0;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 12px;
          background: linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, transparent 100%);
          border-radius: 18px 18px 0 0;
        }

        .pj-story-title-text {
          font-size: 11px;
          color: rgba(255,255,255,0.9);
          line-height: 1.4;
          flex: 1;
          margin-right: 8px;
          letter-spacing: 0.01em;
        }

        .pj-story-actions {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
        }

        .pj-story-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(255,255,255,0.18);
          border: 1px solid rgba(255,255,255,0.3);
          color: #fff;
          cursor: pointer;
          text-decoration: none;
          transition: background 0.15s;
          flex-shrink: 0;
        }
        .pj-story-btn:hover {
          background: rgba(255,255,255,0.32);
        }

        .pj-story-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          z-index: 1;
          border-radius: 18px;
        }

        .pj-story-bottom {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          z-index: 3;
          background: linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 100%);
          padding: 12px 10px 14px;
          border-radius: 0 0 18px 18px;
        }

        /* Thumbnail strip */
        .pj-story-products-row {
          display: flex;
          gap: 6px;
          overflow-x: auto;
          scrollbar-width: none;
          padding-bottom: 10px;
        }
        .pj-story-products-row::-webkit-scrollbar { display: none; }

        .pj-story-thumb {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,0.12);
          border: 1.5px solid rgba(255,255,255,0.18);
          border-radius: 8px;
          padding: 4px 8px;
          cursor: pointer;
          transition: background 0.15s, border-color 0.15s;
          color: rgba(255,255,255,0.8);
        }
        .pj-story-thumb:hover, .pj-story-thumb--active {
          background: rgba(255,255,255,0.24);
          border-color: #c9a84c;
          color: #fff;
        }

        .pj-story-thumb-img {
          width: 32px;
          height: 32px;
          border-radius: 5px;
          object-fit: cover;
          flex-shrink: 0;
        }

        .pj-story-thumb-name {
          font-size: 10px;
          white-space: nowrap;
          max-width: 90px;
          overflow: hidden;
          text-overflow: ellipsis;
          font-weight: 500;
        }

        /* Dots */
        .pj-story-dots {
          display: flex;
          justify-content: center;
          gap: 6px;
        }

        .pj-story-dot {
          width: 20px;
          height: 3px;
          border-radius: 2px;
          background: rgba(255,255,255,0.35);
          border: none;
          cursor: pointer;
          padding: 0;
          transition: background 0.2s, width 0.2s;
        }
        .pj-story-dot--active {
          background: #c9a84c;
          width: 36px;
        }

        /* Chevron nav buttons */
        .pj-story-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 20;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: none;
          background: #fff;
          box-shadow: 0 2px 12px rgba(0,0,0,0.18);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #631517;
          transition: background 0.15s, box-shadow 0.15s;
        }
        .pj-story-nav:hover {
          background: #fdf5f5;
          box-shadow: 0 4px 16px rgba(0,0,0,0.22);
        }
        .pj-story-nav--prev { left: 4px; }
        .pj-story-nav--next { right: 4px; }

        /* ── Tablet (601px – 1024px) ── */
        @media (min-width: 601px) and (max-width: 1024px) {
          .pj-story-deck {
            max-width: 560px;
            height: 68vh;
            min-height: 380px;
            max-height: 600px;
          }
          .pj-story-card { width: 50%; max-width: 280px; }
          .pj-story-thumb-name { max-width: 72px; }
        }

        /* ── Mobile (≤ 600px) ── */
        @media (max-width: 600px) {
          .pj-story-section { padding: 16px 0 32px; }
          .pj-story-deck {
            height: 78vw;
            min-height: 300px;
            max-height: 480px;
            max-width: 100%;
          }
          .pj-story-card {
            width: 62%;
            min-width: 160px;
            border-radius: 14px;
          }
          .pj-story-topbar { padding: 8px 10px; }
          .pj-story-title-text { font-size: 10px; }
          .pj-story-btn { width: 28px; height: 28px; }
          .pj-story-nav { width: 32px; height: 32px; }
          .pj-story-nav--prev { left: 2px; }
          .pj-story-nav--next { right: 2px; }
          .pj-story-thumb { padding: 3px 6px; }
          .pj-story-thumb-img { width: 26px; height: 26px; }
          .pj-story-thumb-name { max-width: 64px; font-size: 9px; }
          .pj-story-bottom { padding: 8px 8px 10px; }
        }

        /* ── Very small phones (≤ 380px) ── */
        @media (max-width: 380px) {
          .pj-story-deck { height: 82vw; min-height: 260px; }
          .pj-story-card { width: 68%; }
          .pj-story-thumb-name { display: none; }
        }
      `}</style>
    </section>
  );
}
