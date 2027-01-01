import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { describe, expect, it, vi, afterEach } from "vitest";
import { LiveInfoBar, formatRelativeTime } from "@/components/LiveInfoBar";
import { resetLiveDataCache } from "@/lib/live-data";

describe("LiveInfoBar", () => {
  it("formats update times in Haitian Creole rather than the Intl English fallback", () => {
    expect(formatRelativeTime(Date.now() / 1000 - 300, "ht")).toBe(
      "Mizajou sa gen 5 minit",
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
    resetLiveDataCache();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("shows a localized placeholder when the provider omits an update timestamp", () => {
    expect(formatRelativeTime(null, "ht")).toBe("Lè mizajou a pa disponib");
  });

  it("renders live CELO and USDm market cards without the technical network status", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        const body = typeof init?.body === "string" ? init.body : "";

        if (url.includes("api.coingecko.com")) {
          return {
            ok: true,
            json: async () => ({
              celo: {
                usd: 0.0502,
                usd_24h_change: -2.15,
                last_updated_at: Math.floor(Date.now() / 1000),
              },
              "celo-dollar": {
                usd: 1,
                usd_24h_change: 0.46,
                last_updated_at: Math.floor(Date.now() / 1000),
              },
            }),
          } as unknown as Response;
        }

        if (body.includes("eth_chainId") || body.includes("eth_blockNumber")) {
          return {
            ok: true,
            json: async () => ({ result: "0xa4ec" }),
          } as unknown as Response;
        }

        return Promise.reject(new Error("Unexpected fetch target"));
      }),
    );

    render(<LiveInfoBar />);

    expect(screen.getByText(/loading/i)).toBeInTheDocument();

    await waitFor(() =>
      expect(screen.getAllByText("CELO").length).toBeGreaterThan(0),
    );
    expect(screen.getByText("-2.15%")).toBeInTheDocument();
    expect(screen.getByText("$0.0502")).toBeInTheDocument();
    expect(screen.getAllByText("USDm").length).toBeGreaterThan(0);
    expect(screen.getByText("+0.46%")).toBeInTheDocument();
    expect(screen.getByText("$1.00")).toBeInTheDocument();
    expect(screen.getAllByText("Updated now")).toHaveLength(2);
    const marketLogos = Array.from(
      document.querySelectorAll<HTMLImageElement>(".celoht-market-card img"),
    );
    const celoLogo = marketLogos.find((logo) =>
      logo.getAttribute("src")?.includes("celo-logo.png"),
    );
    const usdmLogo = marketLogos.find((logo) =>
      logo.getAttribute("src")?.includes("usdm-logo.svg"),
    );
    expect(celoLogo?.classList.contains("rounded-full")).toBe(true);
    expect(usdmLogo).toBeDefined();
    expect(celoLogo?.classList.contains("h-full")).toBe(true);
    expect(celoLogo?.classList.contains("w-full")).toBe(true);
    expect(usdmLogo?.classList.contains("h-full")).toBe(true);
    expect(usdmLogo?.classList.contains("w-full")).toBe(true);
    expect(screen.getByText(/live market/i)).toBeInTheDocument();
    expect(screen.queryByText(/Market data source/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/CoinGecko/i)).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Showing cached market data/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Celo ecosystem market data/i),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/Celo Network/i)).not.toBeInTheDocument();
  });

  it("does not label cached prices when showing cached market data", async () => {
    const updatedAt = Math.floor(Date.now() / 1000);
    window.sessionStorage.setItem(
      "celoht-live-data-v1",
      JSON.stringify({
        celo: { usd: 0.0502, change: -2.15, updatedAt },
        usdm: { usd: 1, change: 0.46, updatedAt },
      }),
    );

    render(<LiveInfoBar />);

    expect(await screen.findByText("$0.0502")).toBeInTheDocument();
    expect(
      screen.queryByText(/Showing cached market data/i),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/CoinGecko/i)).not.toBeInTheDocument();
  });

  it("surfaces a concise market error state without exposing technical network details", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);

        if (url.includes("api.coingecko.com")) {
          throw new Error("CoinGecko unavailable");
        }

        return Promise.reject(new Error("Unexpected fetch target"));
      }),
    );

    render(<LiveInfoBar />);

    expect(
      await screen.findByText(
        "Market data is temporarily unavailable. Please try again later.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
    expect(screen.queryByText(/Celo Network/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Latest block/i)).not.toBeInTheDocument();
  });

  it("recovers after retrying a failed request", async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new Error("provider unavailable"))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            celo: {
              usd: 0.065,
              usd_24h_change: 2.8,
              last_updated_at: Math.floor(Date.now() / 1000),
            },
            "celo-dollar": {
              usd: 0.999,
              usd_24h_change: 0.2,
              last_updated_at: Math.floor(Date.now() / 1000),
            },
          }),
          { status: 200 },
        ),
      );
    vi.stubGlobal("fetch", fetchMock);

    render(<LiveInfoBar />);
    fireEvent.click(await screen.findByRole("button", { name: "Retry" }));

    await waitFor(() => expect(screen.getByText("$0.065")).toBeInTheDocument());
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(screen.queryByRole("button", { name: "Retry" })).toBeNull();
    expect(
      screen.queryByText(
        "Market data is temporarily unavailable. Please try again later.",
      ),
    ).toBeNull();
    expect(
      screen.queryByText("Celo ecosystem market data"),
    ).not.toBeInTheDocument();
  });

  it("exits loading and shows the fallback when the request times out", async () => {
    vi.useFakeTimers();
    vi.stubGlobal(
      "fetch",
      vi.fn(() => new Promise<Response>(() => {})),
    );

    render(<LiveInfoBar />);
    expect(
      screen.getByRole("status", { name: "Loading live market data" }),
    ).toBeInTheDocument();

    await act(async () => {
      await vi.advanceTimersByTimeAsync(8000);
    });

    expect(
      screen.getByText(
        "Market data is temporarily unavailable. Please try again later.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
    expect(
      screen.queryByRole("status", { name: "Loading live market data" }),
    ).toBeNull();
  });
});
