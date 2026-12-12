import { useState } from "react";
import { FOOTER_CONFIG } from "@/config/footerConfig";
import { STORE, whatsappLink } from "@/lib/store-info";
import { useStore } from "./StoreProvider";

/**
 * Floating Chat Widget (fixed bottom-right, mobile + desktop)
 * - White pill bubble with "How can I help you?" (~13px) and "×" close button
 * - Circular avatar (~75px) with thin white border and soft shadow
 */
export function WhatsAppWidget() {
  const [bubbleVisible, setBubbleVisible] = useState(true);
  const { settings } = useStore();
  const chatHref = whatsappLink(
    settings.chatMessage || STORE.chatMessage,
    settings.whatsappNumber || STORE.whatsappNumber,
  );

  return (
    <div className="pj-chat-widget" aria-live="polite">
      {bubbleVisible && (
        <div className="pj-chat-bubble" role="status">
          <a
            href={chatHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "inherit", textDecoration: "none" }}
          >
            {FOOTER_CONFIG.chatPrompt}
          </a>
          <button
            type="button"
            className="pj-chat-bubble-close"
            aria-label="Dismiss chat prompt"
            onClick={() => setBubbleVisible(false)}
          >
            ×
          </button>
        </div>
      )}

      <a
        href={chatHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="pj-chat-avatar-btn"
      >
        {/* Replace FOOTER_CONFIG.agentImageSrc with "/assets/agent.png" when ready */}
        <img
          src={FOOTER_CONFIG.agentImageSrc}
          alt="Chat assistant"
          className="pj-chat-avatar-img"
        />
      </a>
    </div>
  );
}
