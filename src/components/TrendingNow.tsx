import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

// ═══════════════════════════════════════════════════════════════════════════
// CONFIGURATION: Collections with theme rotation
// ═══════════════════════════════════════════════════════════════════════════

type Theme = "olive" | "ruby" | "teal" | "navy";

interface TrendingItem {
  name: string;
  slug: string;
  image: string;
  theme: Theme;
  rotation: number; // degrees, between -6 and +6
}

const TRENDING_ITEMS: TrendingItem[] = [
  {
    name: "Auspicious Occasion",
    slug: "Auspicious Occasion",
    image: "/site-assets/trending/auspicious-occasion-cutout.webp",
    theme: "teal",
    rotation: -4,
  },
  {
    name: "Gifting Jewellery",
    slug: "Gifting Jewellery",
    image: "/site-assets/trending/gifting-jewellery-cutout.webp",
    theme: "teal",
    rotation: 3,
  },
  {
    name: "Origami Edit",
    slug: "Origami Edit",
    image: "/site-assets/trending/origami-edit-cutout.webp",
    theme: "teal",
    rotation: -5,
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// CSS VARIABLES: Theme gradients and spacing
// ═══════════════════════════════════════════════════════════════════════════

const THEME_GRADIENTS: Record<Theme, string> = {
  olive: "linear-gradient(160deg, #1F2A12 0%, #3C4A1E 55%, #121A0A 100%)",
  ruby: "linear-gradient(160deg, #5A0F18 0%, #8B1E2B 55%, #3A0810 100%)",
  teal: "linear-gradient(160deg, #123F3C 0%, #2F6F6C 55%, #0C2B29 100%)",
  navy: "linear-gradient(160deg, #101B3A 0%, #25356B 55%, #0A1128 100%)",
};

// ═══════════════════════════════════════════════════════════════════════════
// CARD COMPONENT: Styled product card with gradient + spotlight + texture
// ═══════════════════════════════════════════════════════════════════════════

function TrendingCard({ item }: { item: TrendingItem }) {
  const gradient = THEME_GRADIENTS[item.theme];

  return (
    <Link
      to="/products"
      search={{ category: item.slug, q: "", metal: "", sort: "", page: 1 }}
      className="pj-trending-card group"
      style={{ ["--card-gradient" as any]: gradient }}
    >
      {/* Card background: gradient + spotlight + texture + vignette */}
      <div className="pj-trending-card__scene">
        {/* Base gradient */}
        <div className="pj-trending-card__gradient" />
        {/* Spotlight */}
        <div className="pj-trending-card__spotlight" />
        {/* Fabric texture (SVG noise) */}
        <svg className="pj-trending-card__texture">
          <filter id={`texture-${item.theme}`}>
            <feTurbulence baseFrequency="0.008" numOctaves="4" seed="2" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#texture-${item.theme})`} />
        </svg>
        {/* Vignette overlay */}
        <div className="pj-trending-card__vignette" />
        {/* Product image */}
        <img
          src={item.image}
          alt={item.name}
          width={280}
          height={280}
          loading="lazy"
          className="pj-trending-card__product"
          style={{ ["--product-rotation" as any]: `${item.rotation}deg` }}
        />
      </div>
      {/* Label below card */}
      <p className="pj-trending-card__label">{item.name}</p>
    </Link>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT: Desktop grid + mobile horizontal scroll with dot indicators
// ═══════════════════════════════════════════════════════════════════════════

export function TrendingNow() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);

  // Sync active dot with scroll position (mobile only)
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const cardWidth = container.scrollWidth / TRENDING_ITEMS.length;
      const index = Math.round(scrollLeft / cardWidth);
      setActiveDot(Math.min(index, TRENDING_ITEMS.length - 1));
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToCard = (index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const cardWidth = container.scrollWidth / TRENDING_ITEMS.length;
    container.scrollTo({ left: cardWidth * index, behavior: "smooth" });
  };

  return (
    <section className="pj-trending">
      <div className="pj-trending__container">
        {/* Section header */}
        <div className="pj-trending__header">
          <h2 className="pj-trending__title">Trending Now</h2>
          <p className="pj-trending__subtitle">Jewellery pieces everyone's eyeing right now</p>
        </div>

        {/* Desktop: static grid | Mobile: horizontal scroll */}
        <div ref={scrollRef} className="pj-trending__grid">
          {TRENDING_ITEMS.map((item, index) => (
            <TrendingCard key={index} item={item} />
          ))}
        </div>

        {/* Mobile dot indicators (max 5 dots) */}
        <div className="pj-trending__dots">
          {TRENDING_ITEMS.slice(0, 5).map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to card ${index + 1}`}
              className={`pj-trending__dot ${index === activeDot ? "active" : ""}`}
              onClick={() => scrollToCard(index)}
            />
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          SCOPED STYLES: All CSS for the Trending Now section
          ═══════════════════════════════════════════════════════════════════ */}
      <style>{`
        .pj-trending {
          --pj-trend-olive: linear-gradient(160deg, #1F2A12 0%, #3C4A1E 55%, #121A0A 100%);
          --pj-trend-ruby: linear-gradient(160deg, #5A0F18 0%, #8B1E2B 55%, #3A0810 100%);
          --pj-trend-teal: linear-gradient(160deg, #123F3C 0%, #2F6F6C 55%, #0C2B29 100%);
          --pj-trend-navy: linear-gradient(160deg, #101B3A 0%, #25356B 55%, #0A1128 100%);
          --pj-trend-radius: 12px;
          --pj-trend-maroon: #8B1E1E;
          --pj-trend-gap: 22px;
          --pj-trend-row-gap: 48px;
          padding: 48px 0 64px;
          background: #fff;
        }
        
        .pj-trending__container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 16px;
        }

        /* ─── Section Header ────────────────────────────────────────────── */
        .pj-trending__header {
          text-align: center;
          margin-bottom: 40px;
        }

        .pj-trending__title {
          font-family: Fraunces, Georgia, serif;
          font-size: 24px;
          font-weight: 400;
          color: #1a1a1a;
          margin: 0 0 6px;
          letter-spacing: -0.02em;
        }

        .pj-trending__subtitle {
          font-family: Fraunces, Georgia, serif;
          font-size: 12px;
          font-weight: 400;
          color: #6B6B6B;
          margin: 0;
        }

        @media (min-width: 768px) {
          .pj-trending__title {
            font-size: 36px;
          }
          .pj-trending__subtitle {
            font-size: 16px;
          }
        }

        @media (min-width: 1024px) {
          .pj-trending__title {
            font-size: 40px;
          }
          .pj-trending__subtitle {
            font-size: 18px;
          }
        }

        /* ─── Grid Layout ───────────────────────────────────────────────── */
        
        /* Mobile: horizontal scroll */
        @media (max-width: 767px) {
          .pj-trending__grid {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            scroll-behavior: smooth;
            gap: 14px;
            padding: 0 14px 0 14px;
            margin: 0 -16px; /* Bleed to container edges */
            /* Hide scrollbar */
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          .pj-trending__grid::-webkit-scrollbar {
            display: none;
          }
          
          .pj-trending-card {
            flex: 0 0 72%;
            scroll-snap-align: start;
          }
        }

        /* Tablet: 3-column grid */
        @media (min-width: 768px) and (max-width: 1023px) {
          .pj-trending__grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            column-gap: var(--pj-trend-gap);
            row-gap: var(--pj-trend-row-gap);
          }
        }

        /* Desktop: centered 3-column grid so 3 cards align symmetrically */
        @media (min-width: 1024px) {
          .pj-trending__grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 300px));
            justify-content: center;
            column-gap: var(--pj-trend-gap);
            row-gap: var(--pj-trend-row-gap);
          }
        }

        /* ─── Card Component ────────────────────────────────────────────── */
        .pj-trending-card {
          position: relative;
          display: block;
          text-decoration: none;
          cursor: pointer;
          transition: transform 0.3s ease;
        }

        @media (prefers-reduced-motion: reduce) {
          .pj-trending-card {
            transition: none;
          }
        }

        /* Focus state */
        .pj-trending-card:focus-visible {
          outline: 2px solid #8B1E1E;
          outline-offset: 4px;
          border-radius: 12px;
        }

        /* Press state (mobile) */
        @media (max-width: 1023px) {
          .pj-trending-card:active .pj-trending-card__scene {
            transform: scale(0.98);
          }
        }

        /* Hover state (desktop) */
        @media (min-width: 1024px) {
          .pj-trending-card:hover {
            transform: translateY(-4px);
          }
          .pj-trending-card:hover .pj-trending-card__scene {
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);
          }
          .pj-trending-card:hover .pj-trending-card__product {
            transform: translate(-50%, -55%) scale(1.05) rotate(var(--product-rotation));
          }
          .pj-trending-card:hover .pj-trending-card__spotlight {
            opacity: 0.35;
          }
          .pj-trending-card:hover .pj-trending-card__label {
            color: #8B1E1E;
          }
        }

        /* ─── Card Scene (gradient background container) ────────────────── */
        .pj-trending-card__scene {
          position: relative;
          aspect-ratio: 0.72;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
          transition: box-shadow 0.3s ease, transform 0.2s ease;
        }

        /* Base gradient */
        .pj-trending-card__gradient {
          position: absolute;
          inset: 0;
          background: var(--card-gradient);
        }

        /* Spotlight (soft lighting effect behind product) */
        .pj-trending-card__spotlight {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            circle at 50% 35%,
            rgba(255, 235, 180, 0.28) 0%,
            transparent 60%
          );
          opacity: 0.28;
          transition: opacity 0.3s ease;
        }

        /* Fabric texture (SVG noise overlay) */
        .pj-trending-card__texture {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          opacity: 0.2;
          mix-blend-mode: soft-light;
          pointer-events: none;
        }

        /* Vignette (edge darkening) */
        .pj-trending-card__vignette {
          position: absolute;
          inset: 0;
          box-shadow: inset 0 0 60px rgba(0, 0, 0, 0.35);
          pointer-events: none;
        }

        /* Product image (transparent cutout) */
        .pj-trending-card__product {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -55%) rotate(var(--product-rotation));
          width: 74%;
          max-height: 76%;
          height: auto;
          object-fit: contain;
          filter: drop-shadow(10px 18px 14px rgba(0, 0, 0, 0.45));
          transition: transform 0.3s ease;
          z-index: 1;
        }

        @media (prefers-reduced-motion: reduce) {
          .pj-trending__grid {
            scroll-behavior: auto !important;
          }
          .pj-trending-card,
          .pj-trending-card__scene,
          .pj-trending-card__spotlight,
          .pj-trending-card__product,
          .pj-trending-card__label {
            transition: none !important;
          }
          .pj-trending-card:hover {
            transform: none !important;
          }
          .pj-trending-card:hover .pj-trending-card__product {
            transform: translate(-50%, -55%) rotate(var(--product-rotation)) !important;
          }
        }

        /* ─── Card Label ────────────────────────────────────────────────── */
        .pj-trending-card__label {
          font-family: Fraunces, Georgia, serif;
          font-size: 14px;
          font-weight: 400;
          color: #1a1a1a;
          text-align: center;
          margin: 12px 0 0;
          transition: color 0.3s ease;
        }

        @media (min-width: 1024px) {
          .pj-trending-card__label {
            font-size: 16px;
          }
        }

        /* ─── Dot Indicators (mobile only) ──────────────────────────────── */
        .pj-trending__dots {
          display: flex;
          justify-content: center;
          gap: 8px;
          margin-top: 20px;
        }

        @media (min-width: 768px) {
          .pj-trending__dots {
            display: none;
          }
        }

        .pj-trending__dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          border: none;
          background: #d0d0d0;
          cursor: pointer;
          transition: background 0.3s ease, transform 0.2s ease;
          padding: 0;
        }

        .pj-trending__dot.active {
          background: #8B1E1E;
          transform: scale(1.2);
        }

        .pj-trending__dot:hover {
          background: #a0a0a0;
        }

        .pj-trending__dot:focus-visible {
          outline: 2px solid #8B1E1E;
          outline-offset: 2px;
        }
      `}</style>
    </section>
  );
}
