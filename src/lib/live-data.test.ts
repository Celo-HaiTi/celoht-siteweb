import { afterEach, describe, expect, it, vi } from "vitest";
import {
  refreshLiveData,
  resetLiveDataCache,
  type LiveData,
} from "@/lib/live-data";

const marketResponse = {
  celo: {
    usd: 0.065,
    usd_24h_change: 2.8,
    last_updated_at: 1710000000,
  },
  "celo-dollar": {
    usd: 0.999,
    usd_24h_change: 0.2,
    last_updated_at: 1710000001,
  },
};

const expectedData: LiveData = {
  celo: { usd: 0.065, change: 2.8, updatedAt: 1710000000 },
  usdm: { usd: 0.999, change: 0.2, updatedAt: 1710000001 },
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status });
}

describe("live market data", () => {
  afterEach(() => {
    resetLiveDataCache();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("validates and normalizes the provider's market response", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => jsonResponse(marketResponse)),
    );

    await expect(refreshLiveData()).resolves.toEqual({
      data: expectedData,
      marketError: false,
    });
  });

  it.each([500, 503])(
    "uses the fallback for HTTP %i responses",
    async (status) => {
      vi.stubGlobal(
        "fetch",
        vi.fn(async () => new Response("provider error", { status })),
      );

      await expect(refreshLiveData()).resolves.toEqual({
        data: { celo: null, usdm: null },
        marketError: true,
      });
    },
  );

  it("uses the fallback for network errors and invalid JSON", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new Error("network error")),
    );
    await expect(refreshLiveData()).resolves.toMatchObject({
      marketError: true,
    });

    resetLiveDataCache();
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("{", { status: 200 })),
    );
    await expect(refreshLiveData()).resolves.toEqual({
      data: { celo: null, usdm: null },
      marketError: true,
    });
  });

  it.each([
    {},
    { celo: { usd: 0.065 } },
    { celo: { usd: "0.065" }, "celo-dollar": { usd: 1 } },
  ])("rejects empty or incomplete market data: %o", async (body) => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => jsonResponse(body)),
    );

    await expect(refreshLiveData()).resolves.toEqual({
      data: { celo: null, usdm: null },
      marketError: true,
    });
  });

  it("keeps valid prices when optional change and timestamp fields are absent", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        jsonResponse({
          celo: { usd: 0.065 },
          "celo-dollar": { usd: 0.999 },
        }),
      ),
    );

    await expect(refreshLiveData()).resolves.toEqual({
      data: {
        celo: { usd: 0.065, change: null, updatedAt: null },
        usdm: { usd: 0.999, change: null, updatedAt: null },
      },
      marketError: false,
    });
  });

  it("returns cached data after a failed refresh", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => jsonResponse(marketResponse)),
    );
    await refreshLiveData();

    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("unavailable", { status: 503 })),
    );
    await expect(refreshLiveData()).resolves.toEqual({
      data: expectedData,
      marketError: true,
    });
  });

  it("aborts a request and resolves the timeout even if fetch ignores abort", async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      void input;
      void init;
      return new Promise<Response>(() => {});
    });
    vi.stubGlobal("fetch", fetchMock);

    const resultPromise = refreshLiveData();
    await vi.advanceTimersByTimeAsync(8000);

    await expect(resultPromise).resolves.toEqual({
      data: { celo: null, usdm: null },
      marketError: true,
    });
    expect(fetchMock.mock.calls[0]?.[1]?.signal?.aborted).toBe(true);
  });

  it("shares an in-flight request instead of issuing duplicates", async () => {
    let resolveResponse: ((response: Response) => void) | undefined;
    const fetchMock = vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      void input;
      void init;
      return new Promise<Response>((resolve) => {
        resolveResponse = resolve;
      });
    });
    vi.stubGlobal("fetch", fetchMock);

    const first = refreshLiveData();
    const second = refreshLiveData();
    expect(second).toBe(first);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    resolveResponse?.(jsonResponse(marketResponse));
    await expect(first).resolves.toMatchObject({ marketError: false });
  });
});
