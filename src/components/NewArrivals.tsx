import { menuUrl } from "@/lib/menu-filters";
import "@/styles/new-arrivals.css";

/**
 * New Arrivals Section
 * Matches the reference layout: warm-taupe studio hero banner with diamond rings
 * on the right, and two overlapping white-framed cards ("Silver Idols" on deep
 * crimson pedestal backdrop, "Station Mangalsutra" on golden champagne silk).
 */
export function NewArrivals() {
  return (
    <section className="pj-arrivals" aria-label="New Arrivals">
      {/* Top warm-taupe studio banner */}
      <div className="pj-arrivals__hero">
        <div className="pj-arrivals__hero-inner">
          <div className="pj-arrivals__copy">
            <div className="pj-arrivals__heading-row">
              <h2 className="pj-arrivals__title">New Arrivals</h2>
              <span className="pj-arrivals__pill">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6 3h12l4 6-10 12L2 9l4-6zm1.1 2L4.7 8.5h14.6L16.9 5H7.1zm11.2 5.5H5.7L12 18l6.3-7.5z" />
                </svg>
                <span>500+ New Items</span>
              </span>
            </div>
            <p className="pj-arrivals__subtitle">
              New Arrivals Dropping Daily, Monday through Friday. Explore the Latest Launches Now!
            </p>
          </div>

          <img
            src="/site-assets/Diamond Rings/Twin Gold Halo Diamond Rings.png"
            alt="New Arrival Diamond Rings"
            width={718}
            height={720}
            loading="lazy"
            className="pj-arrivals__hero-rings"
          />
        </div>
      </div>

      {/* 2 overlapping white-framed cards */}
      <div className="pj-arrivals__cards-wrap">
        <div className="pj-arrivals__cards">
          <a className="pj-arrivals__card" href={menuUrl("Silver Idols")}>
            <div className="pj-arrivals__scene pj-arrivals__scene--crimson">
              <img
                src="/site-assets/New Arrivals/Silver Krishna and Hanuman Shrine.png"
                alt="Silver Idols"
                width={1200}
                height={675}
                loading="lazy"
                className="pj-arrivals__card-img pj-arrivals__card-img--cover"
              />
              <p className="pj-arrivals__card-label">Silver Idols</p>
            </div>
          </a>

          <a className="pj-arrivals__card" href={menuUrl("Station Mangalsutra")} aria-label="Station Mangalsutra">
            <div className="pj-arrivals__scene pj-arrivals__scene--silk">
              <img
                src="/site-assets/New Arrivals/Elegant Station Mangalsutra Display.png"
                alt="Station Mangalsutra"
                width={1200}
                height={675}
                loading="lazy"
                className="pj-arrivals__card-img pj-arrivals__card-img--cover"
              />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
