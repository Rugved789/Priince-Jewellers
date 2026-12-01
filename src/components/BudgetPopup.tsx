import { useState, useEffect, useRef, useCallback } from "react";

const P = "pjPop"; // unique class prefix — cannot clash with anything else

const BUDGETS = [
  { label: "Less than \u20B925k" },
  { label: "Less than \u20B930k" },
  { label: "Less than \u20B950k" },
  { label: "Less than \u20B91 Lakh" },
  { label: "More than \u20B91 Lakh" },
];

export function BudgetPopup() {
  const [visible, setVisible]   = useState(false);   // controls mount
  const [animIn, setAnimIn]     = useState(false);   // controls CSS transition
  const dialogRef               = useRef<HTMLDivElement>(null);
  const triggerRef              = useRef<Element | null>(null);

  /* ── Open after 1s, only once per session ── */
  useEffect(() => {
    if (typeof sessionStorage !== "undefined" && sessionStorage.getItem("pjPopSeen")) return;
    const t = setTimeout(() => setVisible(true), 1000);
    return () => clearTimeout(t);
  }, []);

  /* ── Animate in on mount ── */
  useEffect(() => {
    if (!visible) return;
    const raf = requestAnimationFrame(() => setAnimIn(true));
    return () => cancelAnimationFrame(raf);
  }, [visible]);

  /* ── Close handler ── */
  const close = useCallback(() => {
    setAnimIn(false);
    if (typeof sessionStorage !== "undefined") sessionStorage.setItem("pjPopSeen", "1");
    setTimeout(() => {
      setVisible(false);
      (triggerRef.current as HTMLElement | null)?.focus();
    }, 260);
  }, []);

  /* ── Esc key ── */
  useEffect(() => {
    if (!visible) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [visible, close]);

  /* ── Focus trap ── */
  useEffect(() => {
    if (!visible || !dialogRef.current) return;
    triggerRef.current = document.activeElement;
    const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    ));
    if (nodes.length === 0) return;
    const firstNode = nodes[0];
    if (firstNode) {
      firstNode.focus();
    }

    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const firstNode = nodes[0];
      const lastNode = nodes[nodes.length - 1];
      if (!firstNode || !lastNode) return;
      
      if (e.shiftKey) {
        if (document.activeElement === firstNode) {
          e.preventDefault();
          lastNode.focus();
        }
      } else {
        if (document.activeElement === lastNode) {
          e.preventDefault();
          firstNode.focus();
        }
      }
    };
    document.addEventListener("keydown", trap);
    return () => document.removeEventListener("keydown", trap);
  }, [visible]);

  if (!visible) return null;

  return (
    <>
      {/* ── Backdrop ── */}
      <div
        className={`${P}__backdrop ${animIn ? `${P}__backdrop--in` : ""}`}
        aria-hidden="true"
        onClick={close}
      />

      {/* ── Dialog ── */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${P}-title`}
        className={`${P}__card ${animIn ? `${P}__card--in` : ""}`}
      >
        {/* Close button */}
        <button className={`${P}__close`} onClick={close} aria-label="Close popup">
          ×
        </button>

        {/* Decorative cards — left */}
        <div className={`${P}__deco ${P}__deco--left`} aria-hidden="true">
          <div className={`${P}__decoRect ${P}__decoRect--a`} />
          <div className={`${P}__decoRect ${P}__decoRect--b`} />
        </div>

        {/* Decorative cards — right */}
        <div className={`${P}__deco ${P}__deco--right`} aria-hidden="true">
          <div className={`${P}__decoRect ${P}__decoRect--c`} />
          <div className={`${P}__decoRect ${P}__decoRect--d`} />
        </div>

        {/* Content */}
        <div className={`${P}__body`}>
          <h2 id={`${P}-title`} className={`${P}__title`}>
            Best Picks for Your Budget
          </h2>

          <p className={`${P}__sub`}>
            Choose your budget and be among the first to hear about our{" "}
            <span className={`${P}__pill`}>festive offer</span>
          </p>

          {/* Budget buttons — 3 + 2 */}
          <div className={`${P}__grid`}>
            {BUDGETS.map((b, idx) => (
              <button
                key={idx}
                className={`${P}__btn`}
                onClick={close}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Scoped styles ── */}
      <style>{`
        /* === Backdrop === */
        .${P}__backdrop {
          position: fixed;
          inset: 0;
          z-index: 3100;
          background: rgba(46, 7, 9, 0.55);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          opacity: 0;
          transition: opacity 250ms ease;
        }
        .${P}__backdrop--in { opacity: 1; }

        /* === Card === */
        .${P}__card {
          position: fixed;
          inset: 0;
          z-index: 3200;
          margin: auto;
          width: min(900px, 92vw);
          height: 550px;
          border-radius: 24px;
          background: linear-gradient(135deg, #FBF1DE 0%, #F4E1BE 100%);
          border: 1px solid rgba(216, 192, 138, 0.6);
          outline: none;
          box-shadow: 0 24px 80px rgba(0,0,0,0.30);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          /* inner inset border */
          position: fixed;
          opacity: 0;
          transform: scale(0.94);
          transition: opacity 250ms ease, transform 250ms ease;
        }
        .${P}__card--in { opacity: 1; transform: scale(1); }

        /* inner gold border ring */
        .${P}__card::before {
          content: "";
          position: absolute;
          inset: 9px;
          border: 1px solid rgba(216, 192, 138, 0.6);
          border-radius: 18px;
          pointer-events: none;
          z-index: 0;
        }

        /* === Close button === */
        .${P}__close {
          position: absolute;
          top: 18px;
          right: 18px;
          z-index: 10;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid rgba(216, 192, 138, 0.7);
          background: #FFF6E9;
          box-shadow: 0 2px 6px rgba(0,0,0,0.12);
          cursor: pointer;
          font-size: 20px;
          font-weight: 300;
          line-height: 1;
          color: #7A1F2B;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 150ms, box-shadow 150ms;
          padding: 0;
        }
        .${P}__close:hover {
          background: #FFF0D6;
          box-shadow: 0 3px 10px rgba(0,0,0,0.18);
        }

        /* === Decorative cards === */
        .${P}__deco {
          position: absolute;
          top: 50%;
          transform: translateY(-60%);
          width: 130px;
          height: 160px;
          pointer-events: none;
          z-index: 1;
        }
        .${P}__deco--left  { left: 55px; }
        .${P}__deco--right { right: 55px; }

        .${P}__decoRect {
          position: absolute;
          width: 100px;
          height: 125px;
          border-radius: 12px;
          background: rgba(255,255,255,0.45);
          border: 2px solid rgba(255,255,255,0.75);
          box-shadow: 0 6px 18px rgba(0,0,0,0.10);
        }
        .${P}__decoRect--a { transform: rotate(-10deg); top: 10px; left: 0; }
        .${P}__decoRect--b { transform: rotate(8deg);  top: 25px; left: 20px; }
        .${P}__decoRect--c { transform: rotate(10deg); top: 10px; left: 10px; }
        .${P}__decoRect--d { transform: rotate(-8deg); top: 25px; left: 0; }

        /* === Body content === */
        .${P}__body {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 0 60px;
          width: 100%;
        }

        /* === Title === */
        .${P}__title {
          font-family: "Times New Roman", Times, serif;
          font-weight: 400;
          font-size: 34px;
          color: #7A1F2B;
          margin: 0 0 22px;
          line-height: 1.2;
        }

        /* === Subtext === */
        .${P}__sub {
          font-family: "Times New Roman", Times, serif;
          font-weight: 400;
          font-size: 21px;
          color: #5A1A22;
          line-height: 1.55;
          max-width: 340px;
          margin: 0 0 44px;
        }

        /* === Festive offer pill === */
        .${P}__pill {
          display: inline-block;
          background: #F3DFAE;
          border: 1px solid #D9BC73;
          border-radius: 999px;
          padding: 2px 12px;
          letter-spacing: 0.03em;
          font-size: inherit;
          font-family: inherit;
          color: inherit;
        }

        /* === Budget buttons grid === */
        .${P}__grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 12px;
          width: 100%;
        }

        /* 3 on row 1, 2 on row 2 */
        .${P}__btn:nth-child(1),
        .${P}__btn:nth-child(2),
        .${P}__btn:nth-child(3) { order: 1; }
        .${P}__btn:nth-child(4),
        .${P}__btn:nth-child(5) { order: 2; }

        .${P}__btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 204px;
          height: 46px;
          border-radius: 999px;
          border: 1px solid #DCC3A5;
          background: linear-gradient(180deg, #FFFFFF 0%, #FBF0DC 100%);
          font-family: "Times New Roman", Times, serif;
          font-size: 17px;
          color: #7A1F2B;
          text-decoration: none;
          box-shadow: 0 1px 4px rgba(0,0,0,0.08);
          cursor: pointer;
          transition: border-color 150ms, background 150ms, transform 150ms, box-shadow 150ms;
          white-space: nowrap;
        }
        .${P}__btn:hover {
          border-color: #C8A84B;
          background: linear-gradient(180deg, #FFFBF0 0%, #F8E8C0 100%);
          transform: translateY(-1px);
          box-shadow: 0 3px 10px rgba(0,0,0,0.12);
        }

        /* === Responsive === */
        @media (max-height: 600px) {
          .${P}__card { height: auto; padding: 60px 0 36px; }
        }
        @media (max-width: 899px) {
          .${P}__card { height: auto; min-height: 0; padding: 60px 0 40px; }
          .${P}__body { padding: 0 24px; }
        }
        @media (max-width: 639px) {
          .${P}__title { font-size: 26px; }
          .${P}__sub   { font-size: 18px; }
          .${P}__deco  { display: none; }
          .${P}__btn   { width: 180px; font-size: 15px; }
        }
      `}</style>
    </>
  );
}
