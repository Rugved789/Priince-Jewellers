import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { menuUrl } from "@/lib/menu-filters";
import { ChevronRight, ChevronDown, X } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type SubItem = { label: string; url: string };
type NavItemLeaf = { label: string; url: string; children?: never };
type NavItemGroup = { label: string; url?: never; children: SubItem[] };
type NavItem = NavItemLeaf | NavItemGroup;

// ─── Nav structure ────────────────────────────────────────────────────────────
const NAV_ITEMS: NavItem[] = [
  {
    label: "All Jewellery",
    children: [
      { label: "All Jewellery",          url: menuUrl("All Jewellery") },
      { label: "Earrings",               url: menuUrl("Earrings") },
      { label: "Finger Rings",           url: menuUrl("Finger Rings") },
      { label: "Pendants",               url: menuUrl("Pendants") },
      { label: "Necklaces",              url: menuUrl("Necklaces") },
      { label: "Mangalsutra",            url: menuUrl("Mangalsutra") },
      { label: "Bracelets",              url: menuUrl("Bracelets") },
      { label: "Bangles",                url: menuUrl("Bangles") },
      { label: "Chains",                 url: menuUrl("Chains") },
      { label: "Nose Pin",               url: menuUrl("Nose Pin") },
      { label: "Pendants & Earring Set", url: menuUrl("Pendants & Earring Set") },
    ],
  },
  {
    label: "Gold",
    children: [
      { label: "All Gold Jewellery", url: menuUrl("Gold") },
      { label: "Gold Rings",         url: menuUrl("Gold Rings") },
      { label: "Gold Necklaces",     url: menuUrl("Gold Necklaces") },
      { label: "Gold Earrings",      url: menuUrl("Gold Earrings") },
      { label: "Gold Bangles",       url: menuUrl("Gold Bangles") },
      { label: "Gold Chains",        url: menuUrl("Gold Chains") },
      { label: "Gold Bracelets",     url: menuUrl("Gold Bracelets") },
    ],
  },
  {
    label: "Diamond",
    children: [
      { label: "All Diamond Jewellery", url: menuUrl("Diamond") },
      { label: "Diamond Rings",         url: menuUrl("Diamond Rings") },
      { label: "Diamond Earrings",      url: menuUrl("Diamond Earrings") },
      { label: "Diamond Pendants",      url: menuUrl("Diamond Pendants") },
      { label: "Diamond Necklaces",     url: menuUrl("Diamond Necklaces") },
      { label: "Diamond Bracelets",     url: menuUrl("Diamond Bracelets") },
    ],
  },
  {
    label: "Earrings",
    children: [
      { label: "All Earrings",    url: menuUrl("Earrings") },
      { label: "Gold Earrings",   url: menuUrl("Gold Earrings") },
      { label: "Diamond Earrings",url: menuUrl("Diamond Earrings") },
      { label: "Jhumkas",         url: menuUrl("Jhumkas") },
      { label: "Studs",           url: menuUrl("Studs") },
      { label: "Drop Earrings",   url: menuUrl("Drop Earrings") },
    ],
  },
  {
    label: "Daily Wear",
    children: [
      { label: "All Daily Wear",        url: menuUrl("Dailywear") },
      { label: "Daily Wear Rings",      url: menuUrl("Finger Rings") },
      { label: "Daily Wear Earrings",   url: menuUrl("Earrings") },
      { label: "Daily Wear Necklaces",  url: menuUrl("Necklaces") },
      { label: "Daily Wear Bracelets",  url: menuUrl("Bracelets") },
    ],
  },
  {
    label: "Gemstone",
    children: [
      { label: "All Gemstone", url: menuUrl("Gemstone") },
      { label: "Emerald",      url: menuUrl("Emerald") },
      { label: "Ruby",         url: menuUrl("Ruby") },
      { label: "Sapphire",     url: menuUrl("Sapphire") },
    ],
  },
  {
    label: "Wedding",
    children: [
      { label: "All Wedding",  url: menuUrl("Wedding") },
      { label: "Bridal Sets",  url: menuUrl("Bridal Sets") },
      { label: "Mangalsutra",  url: menuUrl("Mangalsutra") },
    ],
  },
  {
    label: "Gifting",
    children: [
      { label: "All Gifting",       url: menuUrl("Gifting") },
      { label: "Gifting Jewellery", url: menuUrl("Gifting Jewellery") },
      { label: "Under ₹10,000",     url: menuUrl("Under 10K") },
      { label: "Under ₹25,000",     url: menuUrl("Under 25K") },
      { label: "Under ₹50,000",     url: menuUrl("Under 50K") },
    ],
  },
  {
    label: "Under ₹50K",
    children: [
      { label: "All Under ₹50K",    url: menuUrl("Under 50K") },
      { label: "Under ₹10,000",     url: menuUrl("Under 10K") },
      { label: "Under ₹25,000",     url: menuUrl("Under 25K") },
      { label: "Under ₹50,000",     url: menuUrl("Under 50K") },
    ],
  },
  {
    label: "More",
    children: [
      { label: "New Arrivals",      url: menuUrl("New Arrivals") },
      { label: "Trending",          url: menuUrl("Trending") },
      { label: "Best Sellers",      url: menuUrl("Best Sellers") },
      { label: "Silver Jewellery",  url: menuUrl("Silver") },
    ],
  },
];

// ─── Accordion item ───────────────────────────────────────────────────────────
function NavAccordion({ item, onClose }: { item: NavItemGroup; onClose: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <li style={styles.item}>
      <button
        type="button"
        style={{ ...styles.row, ...styles.rowParent }}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span style={styles.labelBold}>{item.label}</span>
        {open
          ? <ChevronDown style={styles.chevron} aria-hidden="true" />
          : <ChevronRight style={styles.chevron} aria-hidden="true" />}
      </button>
      {open && (
        <ul style={styles.subList} role="list">
          {item.children.map((sub) => (
            <li key={sub.label} style={styles.subItem}>
              <a href={sub.url} style={styles.subLink} onClick={onClose}>
                {sub.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

// ─── Leaf item ────────────────────────────────────────────────────────────────
function NavLeaf({ item, onClose }: { item: NavItemLeaf; onClose: () => void }) {
  return (
    <li style={styles.item}>
      <a href={item.url} style={{ ...styles.row, ...styles.rowLeaf }} onClick={onClose}>
        <span style={styles.labelNormal}>{item.label}</span>
        <ChevronRight style={{ ...styles.chevron, color: "#c9b8b8" }} aria-hidden="true" />
      </a>
    </li>
  );
}

// ─── Main exported component ──────────────────────────────────────────────────
export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Body scroll lock
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Only render portal after client mount so SSR and initial hydration both return null
  if (!mounted) return null;

  return createPortal(
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden={!open}
        style={{
          ...styles.backdrop,
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
        }}
      />

      {/* Drawer panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        style={{
          ...styles.panel,
          transform: open ? "translateX(0)" : "translateX(-100%)",
        }}
      >
        {/* Header */}
        <div style={styles.header}>
          <Link to="/" style={styles.brand} onClick={onClose}>
            Priince Jewellers
          </Link>
          <button
            type="button"
            style={styles.closeBtn}
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable nav list */}
        <div style={styles.scroll}>
          <ul style={styles.list} role="list">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <NavAccordion key={item.label} item={item} onClose={onClose} />
              ) : (
                <NavLeaf key={item.label} item={item as NavItemLeaf} onClose={onClose} />
              )
            )}
          </ul>
        </div>

        {/* Footer CTA buttons */}
        <div style={styles.footer}>
          <Link
            to="/products"
            search={{ q: "", category: "", metal: "", sort: "", page: 1 }}
            style={styles.footerBtn}
            onClick={onClose}
          >
            Shop All
          </Link>
          <Link to="/cart" style={styles.footerBtn} onClick={onClose}>
            Cart
          </Link>
        </div>
      </div>
    </>,
    document.body
  );
}

// ─── Inline styles (no CSS class dependency) ─────────────────────────────────
const PRIMARY = "#631517";
const HOVER_BG = "#fdf5f5";

const styles = {
  backdrop: {
    position: "fixed" as const,
    inset: 0,
    background: "rgba(0,0,0,0.48)",
    zIndex: 1099,
    transition: "opacity 0.25s ease",
  },
  panel: {
    position: "fixed" as const,
    top: 0,
    left: 0,
    bottom: 0,
    width: "min(85vw, 360px)",
    background: "#fff",
    zIndex: 1100,
    display: "flex",
    flexDirection: "column" as const,
    boxShadow: "4px 0 32px rgba(0,0,0,0.18)",
    transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1)",
    overflowY: "hidden" as const,
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px 18px",
    borderBottom: "1px solid #f0e8e8",
    flexShrink: 0,
  },
  brand: {
    fontSize: 15,
    fontWeight: 700,
    color: PRIMARY,
    textDecoration: "none",
    letterSpacing: "0.02em",
  },
  closeBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 34,
    height: 34,
    background: "#fdf0f0",
    border: "none",
    borderRadius: "50%",
    color: PRIMARY,
    cursor: "pointer",
    flexShrink: 0,
  },
  scroll: {
    flex: 1,
    overflowY: "auto" as const,
    WebkitOverflowScrolling: "touch" as const,
  },
  list: {
    listStyle: "none",
    margin: 0,
    padding: "6px 0",
  },
  item: {
    borderBottom: "1px solid #f7f0f0",
  },
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    padding: "15px 18px",
    background: "none",
    border: "none",
    textAlign: "left" as const,
    cursor: "pointer",
    textDecoration: "none",
    boxSizing: "border-box" as const,
    transition: "background 0.12s",
  },
  rowParent: {},
  rowLeaf: {},
  labelBold: {
    fontSize: 15,
    fontWeight: 600,
    color: PRIMARY,
  },
  labelNormal: {
    fontSize: 15,
    fontWeight: 400,
    color: "#2d1a1a",
  },
  chevron: {
    width: 16,
    height: 16,
    flexShrink: 0,
    color: PRIMARY,
  },
  subList: {
    listStyle: "none",
    margin: 0,
    padding: "0 0 4px",
    background: "#fdf8f8",
  },
  subItem: {},
  subLink: {
    display: "block",
    padding: "11px 18px 11px 30px",
    fontSize: 14,
    color: "#3d1c1c",
    textDecoration: "none",
    borderTop: "1px solid #f3eaea",
    transition: "background 0.12s",
  },
  footer: {
    display: "flex",
    gap: 10,
    padding: "14px 18px",
    borderTop: "2px solid #f0e8e8",
    flexShrink: 0,
  },
  footerBtn: {
    flex: 1,
    display: "block",
    padding: "10px 0",
    textAlign: "center" as const,
    fontSize: 14,
    fontWeight: 600,
    color: PRIMARY,
    border: `1px solid ${PRIMARY}`,
    borderRadius: 6,
    textDecoration: "none",
  },
} as const;
