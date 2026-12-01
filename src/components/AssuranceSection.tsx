import { useEffect, useRef, useState, type CSSProperties } from "react";
import "@/styles/assurance.css";

type AssuranceIconKey =
  | "craft"
  | "heart"
  | "diamond"
  | "exchange"
  | "purity"
  | "gem"
  | "maintenance";

interface AssuranceItemConfig {
  id: string;
  group: "primary" | "secondary";
  label: string;
  icon: AssuranceIconKey;
  /** Optional swappable image path (e.g. official BIS mark for "purity" later) */
  customIconSrc?: string | undefined;
}

/**
 * Single USP config array — add, reorder, or swap icons (e.g. official BIS mark) here.
 */
const ASSURANCE_ITEMS: AssuranceItemConfig[] = [
  // ── Primary USPs (Part B) ─────────────────────────────────────────────────
  {
    id: "quality-craftsmanship",
    group: "primary",
    label: "Quality Craftsmanship",
    icon: "craft",
  },
  {
    id: "ethically-sourced",
    group: "primary",
    label: "Ethically Sourced",
    icon: "heart",
  },
  {
    id: "transparency",
    group: "primary",
    label: "100% Transparency",
    icon: "diamond",
  },

  // ── Secondary USPs (Part C) ───────────────────────────────────────────────
  {
    id: "exchange",
    group: "secondary",
    label: "Priince Jewellers Exchange",
    icon: "exchange",
  },
  {
    id: "purity",
    group: "secondary",
    label: "The Purity Guarantee",
    icon: "purity",
    // Set customIconSrc: "/assets/bis-hallmark.svg" later if you have an official BIS license mark
  },
  {
    id: "trust",
    group: "secondary",
    label: "Complete Transparency and Trust",
    icon: "gem",
  },
  {
    id: "maintenance",
    group: "secondary",
    label: "Lifetime Maintenance",
    icon: "maintenance",
  },
];

function AssuranceSvgIcon({ icon, customIconSrc }: { icon: AssuranceIconKey; customIconSrc?: string | undefined }) {
  if (customIconSrc) {
    return <img src={customIconSrc} alt="" aria-hidden="true" className="pj-assure__icon-svg" />;
  }

  switch (icon) {
    /* Hammer / jeweller tool on a soft rounded square */
    case "craft":
      return (
        <svg viewBox="0 0 48 48" className="pj-assure__icon-svg" aria-hidden="true">
          <path
            fill="url(#goldGrad)"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 5h24a7 7 0 0 1 7 7v24a7 7 0 0 1-7 7H12a7 7 0 0 1-7-7V12a7 7 0 0 1 7-7zm6.2 9.4l-3.6 3.6c-.8.8-.8 2.1 0 2.9l1.8 1.8c.8.8 2.1.8 2.9 0l1.1-1.1 10.7 10.7c.9.9 2.3.9 3.2 0 .9-.9.9-2.3 0-3.2L23.6 18.4l2.7-2.7c.6-.6.7-1.6.1-2.3-1.4-1.6-3.7-2.2-5.9-1.3-.9.4-1.7 1-2.3 2.3z"
          />
        </svg>
      );

    /* Rounded heart with small notch cut-out */
    case "heart":
      return (
        <svg viewBox="0 0 48 48" className="pj-assure__icon-svg" aria-hidden="true">
          <path
            fill="url(#goldGrad)"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M24 41.5c-.7 0-1.4-.2-2-.7C14 34.4 6 27.6 6 18.3 6 12.1 10.8 7.5 16.7 7.5c3.2 0 5.9 1.5 7.3 3.7 1.4-2.2 4.1-3.7 7.3-3.7 5.9 0 10.7 4.6 10.7 10.8 0 9.3-8 16.1-16 22.5-.6.5-1.3.7-2 .7zm-8.5-27.8c-2.6.4-4.7 2.6-4.7 5.4 0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5c0-1.3.9-2.3 2.1-2.5.8-.1 1.4-.9 1.2-1.7-.1-.8-.8-1.3-1.6-1.2z"
          />
        </svg>
      );

    /* Faceted diamond with visible facet cuts */
    case "diamond":
      return (
        <svg viewBox="0 0 48 48" className="pj-assure__icon-svg" aria-hidden="true">
          <path
            fill="url(#goldGrad)"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M14.2 8.5h19.6c1 0 1.9.5 2.5 1.3l6.8 9.2c.8 1.1.7 2.6-.2 3.6L26.1 40.2c-1.1 1.2-3.1 1.2-4.2 0L5.1 22.6c-.9-1-1-2.5-.2-3.6l6.8-9.2c.6-.8 1.5-1.3 2.5-1.3zm-4.5 11.4h11.1L15 11.7l-5.3 8.2zm14.3 15.6l-6.4-13.2h12.8L24 35.5zm3.2-15.6h11.1L33 11.7l-5.8 8.2z"
          />
        </svg>
      );

    /* Arched badge with two curved arrows circling it */
    case "exchange":
      return (
        <svg viewBox="0 0 48 48" className="pj-assure__icon-svg" aria-hidden="true">
          <path
            fill="url(#goldGrad)"
            d="M24 12.5a11.5 11.5 0 1 0 0 23 11.5 11.5 0 0 0 0-23zm0 5.2a6.3 6.3 0 1 1 0 12.6 6.3 6.3 0 0 1 0-12.6z"
          />
          <path
            fill="url(#goldGrad)"
            d="M9.6 18.6A15.8 15.8 0 0 1 35.2 12l2.1-2.1c.7-.7 1.9-.2 1.9.8v6.7c0 .8-.6 1.4-1.4 1.4h-6.7c-1 0-1.5-1.2-.8-1.9l2-2A12.2 12.2 0 0 0 13 20.4c-.3.9-1.3 1.4-2.2 1.1-.9-.3-1.4-1.3-1.2-2.2v-.7zm28.8 10.8A15.8 15.8 0 0 1 12.8 36l-2.1 2.1c-.7.7-1.9.2-1.9-.8v-6.7c0-.8.6-1.4 1.4-1.4h6.7c1 0 1.5 1.2.8 1.9l-2 2A12.2 12.2 0 0 0 35 27.6c.3-.9 1.3-1.4 2.2-1.1.9.3 1.4 1.3 1.2 2.2v.7z"
          />
        </svg>
      );

    /* Generic shield / triangular badge with check mark cut out (swappable slot) */
    case "purity":
      return (
        <svg viewBox="0 0 48 48" className="pj-assure__icon-svg" aria-hidden="true">
          <path
            fill="url(#goldGrad)"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M24 5.5c.8 0 1.6.2 2.3.5l13.2 5.6c1.5.6 2.5 2.1 2.5 3.7v8.9c0 9.6-6.2 16.7-16.6 19.6-.9.3-1.9.3-2.8 0C12.2 40.9 6 33.8 6 24.2v-8.9c0-1.6 1-3.1 2.5-3.7L21.7 6c.7-.3 1.5-.5 2.3-.5zm7.8 14.3a2 2 0 0 0-2.8 0l-6.9 6.9-3.1-3.1a2 2 0 1 0-2.8 2.8l4.5 4.5a2 2 0 0 0 2.8 0l8.3-8.3a2 2 0 0 0 0-2.8z"
          />
        </svg>
      );

    /* Faceted gem seen from above with light-ray lines from center */
    case "gem":
      return (
        <svg viewBox="0 0 48 48" className="pj-assure__icon-svg" aria-hidden="true">
          <path
            fill="url(#goldGrad)"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M24 5.5L39.5 14.5v19L24 42.5 8.5 33.5v-19L24 5.5zm0 5.3l-9.2 5.3v11.8L24 33.2l9.2-5.3V16.1L24 10.8z"
          />
          <path
            fill="url(#goldGrad)"
            d="M24 15.2l5.6 3.2v6.5L24 28.2l-5.6-3.3v-6.5L24 15.2z"
          />
        </svg>
      );

    /* Shield with small wrench and sparkle cut out */
    case "maintenance":
      return (
        <svg viewBox="0 0 48 48" className="pj-assure__icon-svg" aria-hidden="true">
          <path
            fill="url(#goldGrad)"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M24 5.5c.8 0 1.6.2 2.3.5l13.2 5.6c1.5.6 2.5 2.1 2.5 3.7v8.9c0 9.6-6.2 16.7-16.6 19.6-.9.3-1.9.3-2.8 0C12.2 40.9 6 33.8 6 24.2v-8.9c0-1.6 1-3.1 2.5-3.7L21.7 6c.7-.3 1.5-.5 2.3-.5zm3.4 10.7a5 5 0 0 0-6.2 6.2l-5.6 5.6a2 2 0 1 0 2.8 2.8l5.6-5.6a5 5 0 0 0 6.2-6.2l-2.7 2.7-2.8-2.8 2.7-2.7zm4.9 10.3l1.1 2.4 2.4 1.1-2.4 1.1-1.1 2.4-1.1-2.4-2.4-1.1 2.4-1.1 1.1-2.4z"
          />
        </svg>
      );
  }
}

export function AssuranceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const primaryItems = ASSURANCE_ITEMS.filter((item) => item.group === "primary");
  const secondaryItems = ASSURANCE_ITEMS.filter((item) => item.group === "secondary");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`pj-assure${isVisible ? " is-visible" : ""}`}
      aria-labelledby="pj-assurance-heading"
    >
      {/* Shared gold gradient definition used by all 7 icons */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--pj-assure-gold-1, #E6C089)" />
            <stop offset="55%" stopColor="var(--pj-assure-gold-2, #C99A5B)" />
            <stop offset="100%" stopColor="var(--pj-assure-gold-3, #A8742F)" />
          </linearGradient>
        </defs>
      </svg>

      {/* Part A + B: Heading block & 3 Primary USPs */}
      <div className="pj-assure__top">
        <div className="pj-assure__head">
          <h2 id="pj-assurance-heading" className="pj-assure__title">
            Priince Jewellers{" "}
            <span className="pj-assure__title-accent">Assurance</span>
          </h2>
          <p className="pj-assure__subtitle">Crafted by experts, cherished by you</p>
        </div>

        <div className="pj-assure__vdivider" aria-hidden="true" />

        <div className="pj-assure__primary-wrap">
          <ul className="pj-assure__primary-list">
            {primaryItems.map((item, idx) => (
              <li
                key={item.id}
                className="pj-assure__item"
                style={{ "--pj-assure-delay": `${idx * 0.08}s` } as CSSProperties}
              >
                <span className="pj-assure__icon-wrap">
                  <AssuranceSvgIcon icon={item.icon} customIconSrc={item.customIconSrc} />
                </span>
                <p className="pj-assure__label">{item.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <hr className="pj-assure__hdivider" />

      {/* Part C: 4 Secondary USPs */}
      <div className="pj-assure__bottom">
        <ul className="pj-assure__secondary-list">
          {secondaryItems.map((item, idx) => (
            <li
              key={item.id}
              className="pj-assure__item"
              style={{ "--pj-assure-delay": `${(primaryItems.length + idx) * 0.08}s` } as CSSProperties}
            >
              <span className="pj-assure__icon-wrap">
                <AssuranceSvgIcon icon={item.icon} customIconSrc={item.customIconSrc} />
              </span>
              <p className="pj-assure__label">{item.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
