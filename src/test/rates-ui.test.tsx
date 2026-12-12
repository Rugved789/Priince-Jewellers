import { beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RATES_POPUP_SESSION_KEY, type MetalRates } from "@/lib/rates-schema";

const mockPathname = vi.hoisted(() => ({ value: "/" }));
const mockReadMetalRates = vi.hoisted(() => vi.fn());
const mockReadAdminMetalRates = vi.hoisted(() => vi.fn());
const mockSaveMetalRates = vi.hoisted(() => vi.fn());

vi.mock("@tanstack/react-router", () => ({
  useRouterState: ({ select }: { select: (s: { location: { pathname: string } }) => unknown }) =>
    select({ location: { pathname: mockPathname.value } }),
}));

vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({
    middleware: () => ({
      validator: () => ({ handler: () => vi.fn() }),
      handler: () => vi.fn(),
    }),
    handler: () => vi.fn(),
  }),
  useServerFn: (fn: unknown) => fn,
}));

vi.mock("@/lib/rates.functions", () => ({
  readMetalRates: mockReadMetalRates,
  readAdminMetalRates: mockReadAdminMetalRates,
  saveMetalRates: mockSaveMetalRates,
}));

import { RatesPopup } from "@/components/RatesPopup";
import { AdminRatesSection } from "@/components/AdminRatesSection";

const ACTIVE_RATES: MetalRates = {
  heading: "Today's Rates",
  gold: {
    price: 135000,
    unit: "Per 10 Grams",
    purity: "999",
    dailyChange: 850,
    changeDirection: "increased",
    isEnabled: true,
  },
  silver: {
    price: 245000,
    unit: "Per 1 Kilogram",
    purity: "999 Fine",
    dailyChange: 1500,
    changeDirection: "decreased",
    isEnabled: true,
  },
  isPopupEnabled: true,
  autoDisplay: true,
  lastUpdatedAt: "2026-12-12T14:56:00.000Z",
};

function renderWithQuery(ui: React.ReactElement) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

beforeEach(() => {
  cleanup();
  sessionStorage.clear();
  mockPathname.value = "/";
  vi.clearAllMocks();

  // Polyfill jsdom HTMLDialogElement methods
  HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
    this.setAttribute("open", "");
  });
  HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  });

  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("prefers-reduced-motion"),
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
});

describe("RatesPopup UI behaviour", () => {
  it("renders dynamic Gold & Silver prices, movements, and timestamp from API", async () => {
    mockReadMetalRates.mockResolvedValue({ rates: ACTIVE_RATES });

    renderWithQuery(<RatesPopup />);

    expect(await screen.findByRole("heading", { level: 1, name: "Today's Rates" })).toBeTruthy();
    expect(screen.getByText("24 Karat")).toBeTruthy();
    expect(screen.getByText("999 Purity · Per 10 Grams")).toBeTruthy();
    expect(screen.getByText("1,35,000")).toBeTruthy();
    expect(screen.getByText("₹850")).toBeTruthy();

    expect(screen.getByText("Pure Silver")).toBeTruthy();
    expect(screen.getByText("999 Fine · Per 1 Kilogram")).toBeTruthy();
    expect(screen.getByText("2,45,000")).toBeTruthy();
    expect(screen.getByText("₹1,500")).toBeTruthy();

    expect(screen.getByText(/Updated on 12 December 2026/)).toBeTruthy();
  });

  it("shows neutral indicator when today's change is 0", async () => {
    mockReadMetalRates.mockResolvedValue({
      rates: {
        ...ACTIVE_RATES,
        gold: { ...ACTIVE_RATES.gold, dailyChange: 0 },
      },
    });

    renderWithQuery(<RatesPopup />);

    expect(await screen.findByText("No change today")).toBeTruthy();
  });

  it("dismisses popup on close button click and persists sessionStorage flag", async () => {
    mockReadMetalRates.mockResolvedValue({ rates: ACTIVE_RATES });

    renderWithQuery(<RatesPopup />);

    const closeBtn = await screen.findByRole("button", {
      name: /Close daily gold and silver rates/i,
    });
    fireEvent.click(closeBtn);

    await waitFor(() => {
      expect(sessionStorage.getItem(RATES_POPUP_SESSION_KEY)).toBe("1");
      expect(screen.queryByRole("heading", { level: 1, name: "Today's Rates" })).toBeNull();
    });
  });

  it("does not render when popup is disabled or API fails", async () => {
    mockReadMetalRates.mockResolvedValue({
      rates: { ...ACTIVE_RATES, isPopupEnabled: false },
    });

    renderWithQuery(<RatesPopup />);
    await waitFor(() => expect(mockReadMetalRates).toHaveBeenCalledTimes(1));
    expect(screen.queryByText("24 Karat")).toBeNull();

    cleanup();
    mockReadMetalRates.mockRejectedValue(new Error("Network offline"));
    renderWithQuery(<RatesPopup />);
    await waitFor(() => expect(mockReadMetalRates).toHaveBeenCalledTimes(2));
    expect(screen.queryByText("24 Karat")).toBeNull();
  });

  it("does not render on the /colortouch admin route", async () => {
    mockPathname.value = "/colortouch";
    mockReadMetalRates.mockResolvedValue({ rates: ACTIVE_RATES });

    renderWithQuery(<RatesPopup />);
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(mockReadMetalRates).not.toHaveBeenCalled();
    expect(screen.queryByText("24 Karat")).toBeNull();
  });
});

describe("AdminRatesSection UI behaviour", () => {
  it("loads saved rates into all three management cards and saves updated rates", async () => {
    mockReadAdminMetalRates.mockResolvedValue({ rates: ACTIVE_RATES });
    mockSaveMetalRates.mockImplementation(async ({ data }: { data: Omit<MetalRates, "lastUpdatedAt"> }) => ({
      ok: true,
      rates: { ...data, lastUpdatedAt: "2026-12-12T15:30:00.000Z" },
    }));

    renderWithQuery(<AdminRatesSection />);

    expect(await screen.findByText("Gold Rate Management")).toBeTruthy();
    expect(screen.getByText("Silver Rate Management")).toBeTruthy();
    expect(screen.getByText("Popup Display Settings")).toBeTruthy();

    const goldPriceInput = screen.getByLabelText(/Gold Price/i) as HTMLInputElement;
    expect(goldPriceInput.value).toBe("135000");

    fireEvent.change(goldPriceInput, { target: { value: "138500" } });
    fireEvent.click(screen.getByRole("button", { name: /Save Changes/i }));

    await waitFor(() => {
      expect(mockSaveMetalRates).toHaveBeenCalledWith({
        data: expect.objectContaining({
          heading: "Today's Rates",
          gold: expect.objectContaining({ price: 138500 }),
          silver: expect.objectContaining({ price: 245000 }),
        }),
      });
    });
  });

  it("blocks invalid zero/negative prices with a validation alert", async () => {
    mockReadAdminMetalRates.mockResolvedValue({ rates: ACTIVE_RATES });

    renderWithQuery(<AdminRatesSection />);

    const goldPriceInput = (await screen.findByLabelText(/Gold Price/i)) as HTMLInputElement;
    fireEvent.change(goldPriceInput, { target: { value: "0" } });
    fireEvent.click(screen.getByRole("button", { name: /Save Changes/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/valid positive number/i);
    expect(mockSaveMetalRates).not.toHaveBeenCalled();
  });
});
