import type { CSSProperties } from "react";
import { menuUrl } from "@/lib/menu-filters";
import "@/styles/collections.css";

export type CollectionTheme = "teal" | "cream" | "forest";

export interface CollectionTileConfig {
  id: string;
  title: string;
  titleStyle: "normal" | "italic";
  slug: string;
  image: string;
  href: string;
  theme: CollectionTheme;
  objectPosition: string;
  rotation: string;
  alt: string;
  width: number;
  height: number;
  layout: "tall" | "wide";
}

// Single source of truth for the 3 Priince Jewellers Collections tiles
export const COLLECTIONS: CollectionTileConfig[] = [
  {
    id: "under-50k",
    title: "Under 50k",
    titleStyle: "normal",
    slug: "under-50k",
    image: "/site-assets/Priince Jewellers Collections Section/Under 50k Floral Diamond Pendant.png",
    href: menuUrl("Under 50K"),
    theme: "teal",
    objectPosition: "center",
    rotation: "0deg",
    alt: "Under 50k floral diamond pendant on gold chain",
    width: 1000,
    height: 1200,
    layout: "tall",
  },
  {
    id: "elegant-floral-studs",
    title: "Elegant Floral Studs",
    titleStyle: "normal",
    slug: "elegant-floral-studs",
    image: "/site-assets/Priince Jewellers Collections Section/Elegant Floral Gold Studs.png",
    href: menuUrl("Earrings"),
    theme: "cream",
    objectPosition: "center",
    rotation: "0deg",
    alt: "Elegant floral gold and diamond stud earrings",
    width: 1200,
    height: 700,
    layout: "wide",
  },
  {
    id: "gold-bangles",
    title: "Gold Bangles",
    titleStyle: "italic",
    slug: "gold-bangles",
    image: "/site-assets/Priince Jewellers Collections Section/Elegant Gold Bangles Advertisement.png",
    href: menuUrl("Bangles"),
    theme: "forest",
    objectPosition: "center",
    rotation: "0deg",
    alt: "Elegant handcrafted gold bangles",
    width: 1200,
    height: 700,
    layout: "wide",
  },
];

export function CollectionsSection() {
  return (
    <section className="pj-col" aria-labelledby="pj-collections-heading">
      <header className="pj-col-header">
        <h2 id="pj-collections-heading" className="pj-col-title">
          Priince Jewellers Collections
        </h2>
        <p className="pj-col-subtitle">Explore our newly launched collection</p>
      </header>

      <div className="pj-col-grid">
        {COLLECTIONS.map((item) => {
          const mediaStyle = {
            "--pj-col-rot": item.rotation,
          } as CSSProperties;

          return (
            <a
              key={item.id}
              href={item.href}
              aria-label={item.title}
              className={`pj-col-tile pj-col-tile--${item.layout} pj-col-tile--${item.theme}`}
              data-collection-slug={item.slug}
            >
              {/* Full-bleed collection banner image */}
              <span className="pj-col-media" style={mediaStyle}>
                <img
                  src={item.image}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  className="pj-col-img"
                  style={{ objectPosition: item.objectPosition }}
                />
              </span>

              {/* Subtle inset vignette */}
              <span className="pj-col-vignette" aria-hidden="true" />
            </a>
          );
        })}
      </div>
    </section>
  );
}
