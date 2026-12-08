import type { CSSProperties } from "react";
import { menuUrl } from "@/lib/menu-filters";
import "@/styles/categories.css";

interface CategoryTileConfig {
  name: string;
  slug: string;
  href: string;
  image: string;
  gradientVariant: string;
  rotation: string;
  hasShine?: boolean;
}

/**
 * Single category config array (edit hrefs, cutout images, gradient angles, and rotations here).
 * All 7 product tiles use transparent WebP cutouts generated from your original photos.
 */
const CATEGORY_TILES: CategoryTileConfig[] = [
  {
    name: "Earrings",
    slug: "earrings",
    href: menuUrl("Earrings"),
    image: "/site-assets/Find Your Perfect Match Section/Gold Filigree Earrings on Teal Velvet.png",
    gradientVariant: "130deg",
    rotation: "0deg",
    hasShine: true,
  },
  {
    name: "Finger Rings",
    slug: "finger-rings",
    href: menuUrl("Finger Rings"),
    image: "/site-assets/Find Your Perfect Match Section/Rose Gold Leaf Diamond Ring.png",
    gradientVariant: "138deg",
    rotation: "0deg",
  },
  {
    name: "Pendants",
    slug: "pendants",
    href: menuUrl("Pendants"),
    image: "/site-assets/Find Your Perfect Match Section/Diamond Floral Swirl Pendant on Teal Velvet.png",
    gradientVariant: "126deg",
    rotation: "0deg",
    hasShine: true,
  },
  {
    name: "Mangalsutra",
    slug: "mangalsutra",
    href: menuUrl("Mangalsutra"),
    image: "/site-assets/Find Your Perfect Match Section/Elegant Gold Lotus Mangalsutra on Teal.png",
    gradientVariant: "142deg",
    rotation: "0deg",
  },
  {
    name: "Bracelets",
    slug: "bracelets",
    href: menuUrl("Bracelets"),
    image: "/site-assets/Find Your Perfect Match Section/Elegant Infinity Gold Bracelet on Teal Texture.png",
    gradientVariant: "134deg",
    rotation: "0deg",
    hasShine: true,
  },
  {
    name: "Bangles",
    slug: "bangles",
    href: menuUrl("Bangles"),
    image: "/site-assets/Find Your Perfect Match Section/Floral Diamond Gold Bangle Set.png",
    gradientVariant: "128deg",
    rotation: "0deg",
  },
  {
    name: "Chains",
    slug: "chains",
    href: menuUrl("Chains"),
    image: "/site-assets/Find Your Perfect Match Section/Lustrous Gold Chains on Teal Velvet.png",
    gradientVariant: "140deg",
    rotation: "0deg",
    hasShine: true,
  },
];

/** Full category list used to compute the dynamic "10+" count on the View All tile */
const ALL_CATEGORY_SLUGS = [
  ...CATEGORY_TILES.map((c) => c.slug),
  "necklaces",
  "nose-pins",
  "coins",
];

const VIEW_ALL_HREF = menuUrl("All Jewellery");

export function ShopByCategories() {
  const totalCountLabel = `${ALL_CATEGORY_SLUGS.length}+`;

  const renderProductTile = (item: CategoryTileConfig) => (
    <a key={item.slug} href={item.href} className="pj-cat-item">
      <div
        className="pj-cat-card"
        style={
          {
            "--pj-tile-angle": item.gradientVariant,
          } as CSSProperties
        }
      >
        <img
          src={item.image}
          alt={item.name}
          width={600}
          height={750}
          loading="lazy"
          className="pj-cat-img"
        />
      </div>
      <span className="pj-cat-label">{item.name}</span>
    </a>
  );

  return (
    <section className="pj-cat-section" aria-labelledby="pj-cat-heading">
      {/* Shared SVG feTurbulence filter for draped fabric/satin texture */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <filter id="pj-cat-silk-noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.008"
              numOctaves="3"
              seed="7"
              result="noise"
            />
            <feColorMatrix type="saturate" values="0" in="noise" result="monoNoise" />
          </filter>
        </defs>
      </svg>

      <header className="pj-cat-header">
        <h1 id="pj-cat-heading" className="pj-cat-title">
          Find Your Perfect Match
        </h1>
        <p className="pj-cat-subtitle">Shop by Categories</p>
      </header>

      <div className="pj-cat-track" role="region" aria-label="Jewellery categories">
        {CATEGORY_TILES.map(renderProductTile)}

        <a href={VIEW_ALL_HREF} className="pj-cat-item">
          <div className="pj-cat-card pj-cat-card--viewall">
            <p className="pj-cat-viewall-count">{totalCountLabel}</p>
            <p className="pj-cat-viewall-text">Categories to choose from</p>
          </div>
          <span className="pj-cat-label">View All</span>
        </a>
      </div>
    </section>
  );
}
