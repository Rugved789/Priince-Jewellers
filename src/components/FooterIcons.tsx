/**
 * Pure White (currentColor) Inline SVG Logo, Chat Icons, Social Glyphs & Payment Logos
 * All icons inherit `currentColor` so hover/focus transitions smoothly to gold (#F5C84C).
 */
import brandLogoWhite from "@/assets/priince-jewellers-logo-white.png";

/** White Priince Jewellers brand logo lockup */
export function BrandWhiteLogo({ companyName }: { companyName: string }) {
  return (
    <span className="pj-footer-logo-lockup">
      <img
        src={brandLogoWhite}
        alt={companyName}
        width={58}
        height={60}
        className="pj-footer-logo-img"
      />
      <span className="pj-footer-logo-text">
        <span className="pj-footer-logo-name">{companyName.toUpperCase()}</span>
        <span className="pj-footer-logo-unit">A UNIT OF SBSKK</span>
      </span>
    </span>
  );
}

/* ── Chat Row Outline Icons (~24px) ──────────────────────────────────────── */

export function WhatsAppOutlineIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.14c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.37c0-4.54 3.7-8.23 8.25-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.54-3.69 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.14-1.18-.06-.1-.23-.17-.47-.29z"
        fill="currentColor"
      />
    </svg>
  );
}

export function EmailComposeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h7" />
      <path d="m2 7 8.97 5.7a1.94 1.94 0 0 0 2.06 0L20 7" />
      <path d="M18.4 13.6a1.5 1.5 0 0 1 2.12 2.12l-4.24 4.24-2.83.71.71-2.83 4.24-4.24z" />
    </svg>
  );
}

export function ChatBubblesIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z" />
      <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
    </svg>
  );
}

/* ── Social White Glyphs (inside #4A1F1F circles) ─────────────────────────── */

export function InstagramGlyph({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function XTwitterGlyph({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function FacebookGlyph({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z" />
    </svg>
  );
}

export function YouTubeGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.582 6.186a2.506 2.506 0 0 0-1.768-1.768C18.254 4 12 4 12 4s-6.254 0-7.814.418A2.506 2.506 0 0 0 2.418 6.186C2 7.746 2 12 2 12s0 4.254.418 5.814a2.506 2.506 0 0 0 1.768 1.768C5.746 20 12 20 12 20s6.254 0 7.814-.418a2.506 2.506 0 0 0 1.768-1.768C22 16.254 22 12 22 12s0-4.254-.418-5.814zM10 15.464V8.536L16 12z" />
    </svg>
  );
}

/* ── Monochrome White Payment Logos (~24px tall, fill="currentColor") ─────── */

export function VisaLogoSvg() {
  return (
    <svg height="24" viewBox="0 0 56 24" fill="currentColor" aria-hidden="true">
      <rect x="0.75" y="0.75" width="54.5" height="22.5" rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
      <text x="28" y="16" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="11.5" fontWeight="800" fontStyle="italic" letterSpacing="0.8">
        VISA
      </text>
    </svg>
  );
}

export function MastercardLogoSvg() {
  return (
    <svg height="24" viewBox="0 0 42 24" fill="currentColor" aria-hidden="true">
      <rect x="0.75" y="0.75" width="40.5" height="22.5" rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
      <circle cx="16.5" cy="12" r="6" opacity="0.85" />
      <circle cx="25.5" cy="12" r="6" opacity="0.55" />
    </svg>
  );
}

export function MaestroLogoSvg() {
  return (
    <svg height="24" viewBox="0 0 42 24" fill="currentColor" aria-hidden="true">
      <circle cx="15" cy="12" r="6.5" opacity="0.9" />
      <circle cx="24" cy="12" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.9" />
    </svg>
  );
}

export function PayPalLogoSvg() {
  return (
    <svg height="24" viewBox="0 0 58 24" fill="currentColor" aria-hidden="true">
      <rect x="0.75" y="0.75" width="56.5" height="22.5" rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
      <text x="29" y="15.5" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="9.5" fontWeight="700" fontStyle="italic">
        PayPal
      </text>
    </svg>
  );
}

export function DinersClubLogoSvg() {
  return (
    <svg height="24" viewBox="0 0 112 24" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 7.5v9M14 7.5v9" stroke="currentColor" strokeWidth="1.6" />
      <text x="26" y="12.5" fontFamily="'Cormorant Garamond', Georgia, serif" fontSize="11" fontWeight="600">
        Diners Club
      </text>
      <text x="26" y="19.5" fontFamily="'Inter', sans-serif" fontSize="5.2" letterSpacing="0.8" opacity="0.85">
        INTERNATIONAL
      </text>
    </svg>
  );
}

export function AmexLogoSvg() {
  return (
    <svg height="24" viewBox="0 0 48 24" fill="currentColor" aria-hidden="true">
      <rect x="0.75" y="0.75" width="46.5" height="22.5" rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
      <text x="24" y="11" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="5.5" fontWeight="700" letterSpacing="0.4">
        AMERICAN
      </text>
      <text x="24" y="18" textAnchor="middle" fontFamily="'Inter', sans-serif" fontSize="5.8" fontWeight="800" letterSpacing="0.5">
        EXPRESS
      </text>
    </svg>
  );
}
