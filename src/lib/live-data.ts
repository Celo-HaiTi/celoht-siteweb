"use client";

const MARKET_ENDPOINT =
  "https://api.coingecko.com/api/v3/simple/price?ids=celo,celo-dollar&vs_currencies=usd&include_24hr_change=true&include_last_updated_at=true";
const REQUEST_TIMEOUT = 8000;
const CACHE_KEY = "celoht-live-data-v1";
const CACHE_MAX_AGE = 10 * 60 * 1000;
const EMPTY_LIVE_DATA: LiveData = { celo: null, usdm: null };

export type PriceEntry = {
  usd: number | null;
  change: number | null;
  updatedAt: number | null;
};

export type LiveData = {
  celo: PriceEntry | null;
  usdm: PriceEntry | null;
};

let cachedData: LiveData | null = null;
type RefreshResult = {
  data: LiveData;
  marketError: boolean;
};

let request: Promise<RefreshResult> | null = null;
let activeController: AbortController | null = null;
let activeTimeout: number | null = null;
let cacheGeneration = 0;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function parseCachedEntry(value: unknown): PriceEntry | null {
  if (!isRecord(value) || !isFiniteNumber(value.usd) || value.usd < 0) {
    return null;
  }

  return {
    usd: value.usd,
    change: isFiniteNumber(value.change) ? value.change : null,
    updatedAt:
      isFiniteNumber(value.updatedAt) && value.updatedAt > 0
        ? value.updatedAt
        : null,
  };
}

function parseMarketData(value: unknown): LiveData | null {
  if (!isRecord(value)) return null;
  const celo = parseApiEntry(value.celo);
  const usdm = parseApiEntry(value["celo-dollar"]);
  return celo && usdm ? { celo, usdm } : null;
}

function parseApiEntry(value: unknown): PriceEntry | null {
  if (!isRecord(value) || !isFiniteNumber(value.usd) || value.usd < 0) {
    return null;
  }

  return {
    usd: value.usd,
    change: isFiniteNumber(value.usd_24h_change) ? value.usd_24h_change : null,
    updatedAt:
      isFiniteNumber(value.last_updated_at) && value.last_updated_at > 0
        ? value.last_updated_at
        : null,
  };
}

function parseCachedData(value: unknown): LiveData | null {
  if (!isRecord(value)) return null;
  const celo = parseCachedEntry(value.celo);
  const usdm = parseCachedEntry(value.usdm);
  return celo && usdm ? { celo, usdm } : null;
}

function readCache(): LiveData | null {
  if (cachedData) return cachedData;
  if (typeof window === "undefined") return null;

  try {
    const stored = window.sessionStorage.getItem(CACHE_KEY);
    if (!stored) return null;

    cachedData = parseCachedData(JSON.parse(stored) as unknown);
    if (!cachedData) window.sessionStorage.removeItem(CACHE_KEY);
  } catch {
    // Storage is an optional performance enhancement.
  }

  return cachedData;
}

function writeCache(data: LiveData) {
  cachedData = data;
  if (typeof window === "undefined") return;

  try {
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    // Storage is an optional performance enhancement.
  }
}

async function fetchMarketData(signal: AbortSignal): Promise<LiveData> {
  const response = await fetch(MARKET_ENDPOINT, {
    headers: { accept: "application/json" },
    signal,
  });

  if (!response.ok) throw new Error("Market data request failed");

  const data = parseMarketData(await response.json());
  if (!data) throw new Error("Market data response was invalid");
  return data;
}

function fetchMarketDataWithTimeout() {
  const controller = new AbortController();
  activeController = controller;
  let timeout: number | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timeout = window.setTimeout(() => {
      controller.abort();
      reject(new Error("Market data request timed out"));
    }, REQUEST_TIMEOUT);
  });

  if (timeout !== undefined) activeTimeout = timeout;
  return Promise.race([
    fetchMarketData(controller.signal),
    timeoutPromise,
  ]).finally(() => {
    if (timeout !== undefined) window.clearTimeout(timeout);
    if (activeController === controller) {
      activeController = null;
      activeTimeout = null;
    }
  });
}

export function getCachedLiveData() {
  return readCache();
}

export function isLiveDataStale(data: LiveData | null) {
  const timestamps = [data?.celo?.updatedAt, data?.usdm?.updatedAt]
    .filter(
      (timestamp): timestamp is number =>
        isFiniteNumber(timestamp) && timestamp > 0,
    )
    .map((timestamp) => timestamp * 1000);

  if (timestamps.length === 0) return true;
  return Date.now() - Math.min(...timestamps) > CACHE_MAX_AGE;
}

export function refreshLiveData() {
  if (request) return request;

  const generation = cacheGeneration;
  const currentRequest = fetchMarketDataWithTimeout()
    .then((data) => {
      if (generation === cacheGeneration) writeCache(data);
      return { data, marketError: false };
    })
    .catch(() => ({
      data:
        generation === cacheGeneration
          ? (readCache() ?? EMPTY_LIVE_DATA)
          : EMPTY_LIVE_DATA,
      marketError: true,
    }))
    .finally(() => {
      if (generation === cacheGeneration) request = null;
    });

  request = currentRequest;
  return currentRequest;
}

export function resetLiveDataCache() {
  cacheGeneration += 1;
  if (activeTimeout !== null && typeof window !== "undefined") {
    window.clearTimeout(activeTimeout);
  }
  activeController?.abort();
  activeController = null;
  activeTimeout = null;
  request = null;
  cachedData = null;
  try {
    window.sessionStorage.removeItem(CACHE_KEY);
  } catch {
    // Storage is an optional performance enhancement.
  }
}
