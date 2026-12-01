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
    id: "diamond-rings",
    title: "Diamond Rings",
    titleStyle: "normal",
    slug: "diamond-rings",
    image: "/site-assets/collections/diamond-rings-cutout.webp",
    href: menuUrl("banner"),
    theme: "teal",
    objectPosition: "center",
    rotation: "-3deg",
    alt: "Pear-shaped diamond halo ring crafted in 18k yellow gold",
    width: 977,
    height: 698,
    layout: "tall",
  },
  {
    id: "stacked-rings",
    title: "Stacked Rings",
    titleStyle: "normal",
    slug: "stacked-rings",
    image: "/site-assets/collections/stacked-rings-cutout.webp",
    href: menuUrl("banner"),
    theme: "cream",
    objectPosition: "center",
    rotation: "3deg",
    alt: "Layered three-band yellow gold and diamond stackable ring",
    width: 917,
    height: 472,
    layout: "wide",
  },
  {
    id: "gold-bracelets",
    title: "Gold Bracelets",
    titleStyle: "italic",
    slug: "gold-bracelets",
    image: "/site-assets/collections/gold-bracelets-cutout.webp",
    href: menuUrl("banner"),
    theme: "forest",
    objectPosition: "center",
    rotation: "-2deg",
    alt: "Ornate handcrafted yellow gold link bracelet",
    width: 1000,
    height: 626,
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
              className={`pj-col-tile pj-col-tile--${item.layout} pj-col-tile--${item.theme}`}
              data-collection-slug={item.slug}
            >
              {/* Themed spotlight / diagonal streaks */}
              <span className="pj-col-scene" aria-hidden="true" />

              {/* Subtle fine fabric grain for the teal scene */}
              {item.theme === "teal" && (
                <svg
                  className="pj-col-texture"
                  aria-hidden="true"
                  focusable="false"
                >
                  <filter id={`pj-col-fabric-${item.id}`}>
                    <feTurbulence
                      type="fractalNoise"
                      baseFrequency="0.9"
                      numOctaves="2"
                      stitchTiles="stitch"
                    />
                  </filter>
                  <rect
                    width="100%"
                    height="100%"
                    filter={`url(#pj-col-fabric-${item.id})`}
                  />
                </svg>
              )}

              {/* Transparent product cutout with cast shadow */}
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

              {/* Inset vignette */}
              <span className="pj-col-vignette" aria-hidden="true" />

              {/* Overlay title */}
              <span
                className={`pj-col-label${
                  item.titleStyle === "italic" ? " pj-col-label--italic" : ""
                }`}
              >
                {item.title}
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
