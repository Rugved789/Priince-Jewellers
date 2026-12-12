import type { MouseEvent } from "react";
import { FOOTER_CONFIG, type FooterLinkItem } from "@/config/footerConfig";
import {
  AmexLogoSvg,
  ChatBubblesIcon,
  DinersClubLogoSvg,
  EmailComposeIcon,
  FacebookGlyph,
  InstagramGlyph,
  MaestroLogoSvg,
  MastercardLogoSvg,
  PayPalLogoSvg,
  VisaLogoSvg,
  WhatsAppOutlineIcon,
  XTwitterGlyph,
  YouTubeGlyph,
} from "./FooterIcons";
import "@/styles/footer.css";

const usefulLinks = FOOTER_CONFIG.links.filter((item) => item.group === "useful");
const informationLinks = FOOTER_CONFIG.links.filter((item) => item.group === "information");
const tollFreeLink = FOOTER_CONFIG.links.find((item) => item.id === "toll-free")!;
const whatsappNumberLink = FOOTER_CONFIG.links.find((item) => item.id === "whatsapp-number")!;
const chatIcons = FOOTER_CONFIG.links.filter((item) =>
  ["chat-whatsapp", "chat-email", "chat-bubbles"].includes(item.id),
);
const socialLinks = FOOTER_CONFIG.links.filter((item) => item.group === "social");
const paymentLinks = FOOTER_CONFIG.links.filter((item) => item.group === "payment");
const bottomLinks = FOOTER_CONFIG.links.filter((item) => item.group === "bottom");

/**
 * Single shared click handler for all footer links, numbers, icons, and badges.
 * Prevents page navigation/jump while href="#" placeholders are in place.
 */
function handleFooterClick(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  event.currentTarget.blur();
}

function renderChatIcon(id: string) {
  switch (id) {
    case "chat-whatsapp":
      return <WhatsAppOutlineIcon size={24} />;
    case "chat-email":
      return <EmailComposeIcon size={24} />;
    case "chat-bubbles":
      return <ChatBubblesIcon size={24} />;
    default:
      return null;
  }
}

function renderSocialGlyph(id: string) {
  switch (id) {
    case "social-instagram":
      return <InstagramGlyph size={15} />;
    case "social-x":
      return <XTwitterGlyph size={14} />;
    case "social-facebook":
      return <FacebookGlyph size={15} />;
    case "social-youtube":
      return <YouTubeGlyph size={16} />;
    default:
      return null;
  }
}

function renderPaymentLogo(id: string) {
  switch (id) {
    case "pay-visa":
      return <VisaLogoSvg />;
    case "pay-mastercard":
      return <MastercardLogoSvg />;
    case "pay-maestro":
      return <MaestroLogoSvg />;
    case "pay-paypal":
      return <PayPalLogoSvg />;
    case "pay-diners":
      return <DinersClubLogoSvg />;
    case "pay-amex":
      return <AmexLogoSvg />;
    default:
      return null;
  }
}

function FooterLinkList({ items }: { items: FooterLinkItem[] }) {
  return (
    <ul className="pj-footer-list">
      {items.map((item) => (
        <li key={item.id}>
          <a href={item.href} onClick={handleFooterClick} className="pj-footer-link">
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function SiteFooter() {
  return (
    <div className="pj-footer-shell">
      <footer className="pj-footer-card" aria-label="Site footer">
        <div className="pj-footer-inner">
          {/* Top-left brand logo */}
          <div className="pj-footer-brand">
            <a
              href="/"
              className="pj-footer-logo-link"
              aria-label={`${FOOTER_CONFIG.companyName} home`}
            >
              <img 
                src="/site-assets/footer-logo.webp" 
                alt="Priince Jewellers - A Unit of SBSKK"
                className="pj-footer-logo-img"
                width="200"
                height="88"
              />
            </a>
          </div>

          {/* 4-column desktop grid (Col 1 intentionally empty) / 2-column mobile & tablet */}
          <div className="pj-footer-grid">
            <div className="pj-footer-col-empty" aria-hidden="true" />

            <nav className="pj-footer-col-useful" aria-label="Useful Links">
              <h2 className="pj-footer-heading">Useful Links</h2>
              <FooterLinkList items={usefulLinks} />
            </nav>

            <nav className="pj-footer-col-info" aria-label="Information">
              <h2 className="pj-footer-heading">Information</h2>
              <FooterLinkList items={informationLinks} />
            </nav>

            <div className="pj-footer-col-contact">
              <div className="pj-footer-contact-group">
                <h2 className="pj-footer-heading">Contact Us</h2>
                <a href={tollFreeLink.href} className="pj-footer-link">
                  {tollFreeLink.label}
                </a>
              </div>

              <div className="pj-footer-contact-group">
                <h2 className="pj-footer-heading">Chat With Us</h2>
                <a
                  href={whatsappNumberLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pj-footer-link"
                >
                  {whatsappNumberLink.label}
                </a>
              </div>

              <hr className="pj-footer-short-divider" />

              <div className="pj-footer-chat-icons" aria-label="Chat options">
                {chatIcons.map((item) => {
                  const isWhatsapp = item.id === "chat-whatsapp";
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={isWhatsapp ? undefined : handleFooterClick}
                      target={isWhatsapp ? "_blank" : undefined}
                      rel={isWhatsapp ? "noopener noreferrer" : undefined}
                      aria-label={item.label}
                      className="pj-footer-icon-btn"
                    >
                      {renderChatIcon(item.id)}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Lower section: spans columns 2 to 4 on desktop so dividers align cleanly */}
          <div className="pj-footer-desktop-span">
            <div className="pj-footer-lower">
              {/* 1. Social Row */}
              <hr className="pj-footer-divider" />
              <div className="pj-footer-social-row">
                <h2 className="pj-footer-heading">Social</h2>
                <div className="pj-footer-social-list" aria-label="Social media">
                  {socialLinks.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={handleFooterClick}
                      aria-label={item.label}
                      className="pj-footer-social-btn"
                    >
                      <span className="pj-footer-social-circle">{renderSocialGlyph(item.id)}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* 2. Payment Row */}
              <hr className="pj-footer-divider" />
              <div className="pj-footer-payment-row" aria-label="Accepted payment methods">
                {paymentLinks.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleFooterClick}
                    aria-label={item.label}
                    className="pj-footer-payment-link"
                  >
                    {renderPaymentLogo(item.id)}
                  </a>
                ))}
              </div>

              {/* 3. Bottom Bar */}
              <hr className="pj-footer-divider" />
              <div className="pj-footer-bottom">
                <p className="pj-footer-copyright">
                  © {FOOTER_CONFIG.copyrightYear} {FOOTER_CONFIG.companyLegalName}. All Rights Reserved.
                </p>

                <nav aria-label="Legal and policy links">
                  <ul className="pj-footer-legal-list">
                    {bottomLinks.map((item) => (
                      <li key={item.id}>
                        <a href={item.href} onClick={handleFooterClick} className="pj-footer-legal-link">
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
