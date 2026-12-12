import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouterState } from "@tanstack/react-router";
import { CalendarDays, X } from "lucide-react";
import { metalRatesQuery } from "@/lib/rates-query";
import {
  RATES_POPUP_SESSION_KEY,
  formatIndianRupee,
  formatPurityLabel,
  formatRatesTimestamp,
  shouldShowRatesPopup,
  type MetalRateItem,
} from "@/lib/rates-schema";

function formatNumberOnly(value: number): string {
  const formatted = formatIndianRupee(value);
  return formatted.startsWith("₹") ? formatted.slice(1) : formatted;
}

function MetalRateColumn({
  variant,
  eyebrow,
  title,
  item,
}: {
  variant: "gold" | "silver";
  eyebrow: string;
  title: string;
  item: MetalRateItem;
}) {
  const isNeutral = item.dailyChange === 0;
  const isIncreased = item.changeDirection === "increased";

  return (
    <section
      className={`rates-metal-col rates-metal-col--${variant}`}
      aria-label={`${eyebrow} daily rate`}
    >
      <p className={`rates-metal-eyebrow rates-metal-eyebrow--${variant}`}>
        <span>{eyebrow}</span>
        <span className="rates-metal-eyebrow-rule" aria-hidden="true" />
      </p>
      <h2 className={`rates-metal-name rates-metal-name--${variant}`}>{title}</h2>
      <p className="rates-metal-meta">
        {formatPurityLabel(item.purity, variant)} · {item.unit}
      </p>
      <p className={`rates-metal-price rates-metal-price--${variant}`}>
        <span className="rates-metal-currency" aria-hidden="true">
          ₹
        </span>
        <span aria-label={formatIndianRupee(item.price)}>
          {formatNumberOnly(item.price)}
        </span>
      </p>
      {isNeutral ? (
        <p className="rates-metal-change rates-metal-change--neutral">
          <span aria-hidden="true">—</span>
          <span>No change today</span>
        </p>
      ) : (
        <p
          className={`rates-metal-change ${
            isIncreased ? "rates-metal-change--up" : "rates-metal-change--down"
          }`}
        >
          <span className="rates-metal-change-arrow" aria-hidden="true">
            {isIncreased ? "▲" : "▼"}
          </span>
          <span>{formatIndianRupee(item.dailyChange)}</span>
          <span className="rates-metal-change-suffix">today</span>
        </p>
      )}
    </section>
  );
}

export function RatesPopup() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isAdminRoute = pathname.startsWith("/colortouch");
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closingRef = useRef(false);
  const pointerDownOutsideRef = useRef(false);

  const [hydrated, setHydrated] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      setDismissed(sessionStorage.getItem(RATES_POPUP_SESSION_KEY) === "1");
    } catch {
      setDismissed(false);
    }
    setHydrated(true);
  }, []);

  const { data, isError } = useQuery({
    ...metalRatesQuery,
    enabled: hydrated && !isAdminRoute && !dismissed,
  });

  const rates = isError ? null : (data?.rates ?? null);
  const shouldOpen = hydrated && !isAdminRoute && shouldShowRatesPopup(rates, dismissed);

  const markDismissed = useCallback(() => {
    try {
      sessionStorage.setItem(RATES_POPUP_SESSION_KEY, "1");
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
    setDismissed(true);
  }, []);

  const closeDialogAnimated = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open || closingRef.current) return;
    closingRef.current = true;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      dialog.close();
      closingRef.current = false;
      return;
    }

    dialog.setAttribute("data-closing", "");
    const animations =
      typeof dialog.getAnimations === "function" ? dialog.getAnimations() : [];

    if (animations.length === 0) {
      dialog.removeAttribute("data-closing");
      dialog.close();
      closingRef.current = false;
      return;
    }

    Promise.allSettled(animations.map((animation) => animation.finished)).finally(() => {
      dialog.removeAttribute("data-closing");
      if (dialog.open) dialog.close();
      closingRef.current = false;
    });
  }, []);

  // Open native modal dialog in the top layer when eligible
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (shouldOpen && !dialog.open) {
      try {
        dialog.showModal();
      } catch {
        // Ignore if already open or detached
      }
    } else if (!shouldOpen && dialog.open) {
      dialog.close();
    }
  }, [shouldOpen]);

  // Safari fallback for closedby="any" light dismiss (outside backdrop click)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !shouldOpen) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    const onPointerDown = (event: PointerEvent) => {
      pointerDownOutsideRef.current = event.target === dialog && isOutside(event);
    };

    const onPointerUp = (event: PointerEvent) => {
      if (pointerDownOutsideRef.current && event.target === dialog && isOutside(event)) {
        closeDialogAnimated();
      }
      pointerDownOutsideRef.current = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [shouldOpen, closeDialogAnimated]);

  if (!shouldOpen || !rates) return null;

  const showGold = rates.gold.isEnabled;
  const showSilver = rates.silver.isEnabled;
  const showBoth = showGold && showSilver;
  const formattedUpdated = formatRatesTimestamp(rates.lastUpdatedAt);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="rates-dialog"
      {...({ closedby: "any" } as Record<string, string>)}
      onCancel={(event) => {
        // Intercept native Esc only to play smooth close transition if motion is allowed
        if (
          typeof window !== "undefined" &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          event.preventDefault();
          closeDialogAnimated();
        }
      }}
      onClose={() => {
        closingRef.current = false;
        markDismissed();
      }}
    >
      <div className="rates-dialog-shell">
        {showGold && (
          <img
            src="/site-assets/rates/gold-bangle-left.jpg"
            alt=""
            aria-hidden="true"
            className="rates-dialog-photo rates-dialog-photo--gold"
          />
        )}
        {showSilver && (
          <img
            src="/site-assets/rates/silver-bowl-right.jpg"
            alt=""
            aria-hidden="true"
            className="rates-dialog-photo rates-dialog-photo--silver"
          />
        )}

        <button
          type="button"
          className="rates-dialog-close"
          aria-label="Close daily gold and silver rates"
          onClick={closeDialogAnimated}
        >
          <X size={19} strokeWidth={1.75} aria-hidden="true" />
        </button>

        <header className="rates-dialog-header">
          <span className="rates-dialog-header-line" aria-hidden="true" />
          <h1 id={titleId} className="rates-dialog-title">
            {rates.heading}
          </h1>
          <span className="rates-dialog-header-line" aria-hidden="true" />
        </header>

        <div
          className={`rates-dialog-body ${showBoth ? "" : "rates-dialog-body--single"}`}
        >
          {showGold && (
            <MetalRateColumn
              variant="gold"
              eyebrow="GOLD"
              title="24 Karat"
              item={rates.gold}
            />
          )}
          {showBoth && <div className="rates-dialog-divider" aria-hidden="true" />}
          {showSilver && (
            <MetalRateColumn
              variant="silver"
              eyebrow="SILVER"
              title="Pure Silver"
              item={rates.silver}
            />
          )}
        </div>

        {formattedUpdated && (
          <footer className="rates-dialog-footer">
            <CalendarDays aria-hidden="true" strokeWidth={1.6} />
            <span>Updated on {formattedUpdated}</span>
          </footer>
        )}
      </div>
    </dialog>
  );
}
