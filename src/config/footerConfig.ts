/**
 * Footer & Floating Chat Widget Configuration
 *
 * All labels and destinations live in this single config object/array so you
 * can replace "#" with real URLs later by editing only this file.
 */

export type FooterLinkGroup =
  | "useful"
  | "information"
  | "contact"
  | "chat"
  | "social"
  | "payment"
  | "bottom";

export interface FooterLinkItem {
  id: string;
  label: string;
  href: string;
  group: FooterLinkGroup;
}

export const FOOTER_CONFIG = {
  /** Replace with your company name */
  companyName: "Priince Jewellers",
  /** Legal entity name used in copyright */
  companyLegalName: "Priince Jewellers Limited",
  copyrightYear: 2026,
  /** Replace with "/assets/logo-white.svg" if using an external SVG file */
  logoPathComment: "/assets/logo-white.svg",
  /** Replace with your real toll-free number */
  tollFreeNumber: "1800-266-0123",
  /** Replace with your real WhatsApp number */
  whatsappNumber: "+91 7709 154 907",
  /** Floating chat widget */
  chatPrompt: "How can I help you?",
  /** Replace with "/assets/agent.png" when your own image is in public/assets/ */
  agentImageSrc: "/site-assets/a36a09665c963a9a.jpg",

  links: [
    // ── Column 2: Useful Links ──────────────────────────────────────────────
    { id: "delivery-info", label: "Delivery Information", href: "#", group: "useful" },
    { id: "intl-shipping", label: "International Shipping", href: "#", group: "useful" },
    { id: "payment-options", label: "Payment Options", href: "#", group: "useful" },
    { id: "track-order", label: "Track your Order", href: "#", group: "useful" },
    { id: "returns", label: "Returns", href: "#", group: "useful" },
    { id: "find-store", label: "Find a Store", href: "#", group: "useful" },
    { id: "exercise-rights", label: "Exercise Your Rights", href: "#", group: "useful" },

    // ── Column 3: Information ───────────────────────────────────────────────
    { id: "blog", label: "Blog", href: "#", group: "information" },
    { id: "offers-contest", label: "Offers & Contest Details", href: "#", group: "information" },
    { id: "help-faqs", label: "Help & FAQs", href: "#", group: "information" },
    { id: "about-company", label: "About Priince Jewellers", href: "#", group: "information" },
    { id: "cookie-policy", label: "Cookie Policy", href: "#", group: "information" },
    { id: "cookie-settings", label: "Cookie Settings", href: "#", group: "information" },

    // ── Column 4: Contact & Chat ────────────────────────────────────────────
    {
      id: "toll-free",
      label: "1800-266-0123",
      // Switch to "tel:18002660123" when ready
      href: "#",
      group: "contact",
    },
    {
      id: "whatsapp-number",
      label: "+91 7709 154 907",
      // Switch to "https://wa.me/917709154907" when ready
      href: "#",
      group: "chat",
    },
    {
      id: "chat-whatsapp",
      label: "Chat on WhatsApp",
      // Switch to "https://wa.me/917709154907" when ready
      href: "#",
      group: "chat",
    },
    {
      id: "chat-email",
      label: "Email Us",
      // Switch to "mailto:hello@priincejewellers.example" when ready
      href: "#",
      group: "chat",
    },
    {
      id: "chat-bubbles",
      label: "Live Chat",
      href: "#",
      group: "chat",
    },

    // ── Social Row ──────────────────────────────────────────────────────────
    { id: "social-instagram", label: "Instagram", href: "#", group: "social" },
    { id: "social-x", label: "X (Twitter)", href: "#", group: "social" },
    { id: "social-facebook", label: "Facebook", href: "#", group: "social" },
    { id: "social-youtube", label: "YouTube", href: "#", group: "social" },

    // ── Payment Row (White monochrome SVG logos) ────────────────────────────
    { id: "pay-visa", label: "Visa", href: "#", group: "payment" },
    { id: "pay-mastercard", label: "Mastercard", href: "#", group: "payment" },
    { id: "pay-maestro", label: "Maestro", href: "#", group: "payment" },
    { id: "pay-paypal", label: "PayPal", href: "#", group: "payment" },
    { id: "pay-diners", label: "Diners Club", href: "#", group: "payment" },
    { id: "pay-amex", label: "American Express", href: "#", group: "payment" },

    // ── Bottom Bar Links ────────────────────────────────────────────────────
    { id: "cyber-security", label: "Cyber Security Policy", href: "#", group: "bottom" },
    { id: "terms-conditions", label: "Terms & Conditions", href: "#", group: "bottom" },
    { id: "privacy-notice", label: "Privacy Notice", href: "#", group: "bottom" },
    { id: "disclaimer", label: "Disclaimer", href: "#", group: "bottom" },
  ] satisfies FooterLinkItem[],
} as const;
