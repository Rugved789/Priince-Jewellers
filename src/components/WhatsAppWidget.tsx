import { useState } from "react";
import { FOOTER_CONFIG } from "@/config/footerConfig";

/**
 * Floating Chat Widget (fixed bottom-right, mobile + desktop)
 * - White pill bubble with "How can I help you?" (~13px) and "×" close button
 * - Circular avatar (~75px) with thin white border and soft shadow
 */
export function WhatsAppWidget() {
  const [bubbleVisible, setBubbleVisible] = useState(true);

  const handleAvatarClick = () => {
    // Placeholder handler: connect live chat or WhatsApp URL here later
  };

  return (
    <div className="pj-chat-widget" aria-live="polite">
      {bubbleVisible && (
        <div className="pj-chat-bubble" role="status">
          <span>{FOOTER_CONFIG.chatPrompt}</span>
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

      <button
        type="button"
        onClick={handleAvatarClick}
        aria-label="Open chat assistant"
        className="pj-chat-avatar-btn"
      >
        {/* Replace FOOTER_CONFIG.agentImageSrc with "/assets/agent.png" when ready */}
        <img
          src={FOOTER_CONFIG.agentImageSrc}
          alt="Chat assistant"
          className="pj-chat-avatar-img"
        />
      </button>
    </div>
  );
}
