"use client";

import Image from "next/image";
import { Activity, AlertTriangle, ArrowUpRight, RefreshCw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { assetPath } from "@/lib/constants";
import { getLocaleFromPathname, localeHtml, translateText } from "@/lib/i18n";
import {
  getCachedLiveData,
  isLiveDataStale,
  refreshLiveData,
  type LiveData,
} from "@/lib/live-data";

type LiveState = LiveData & {
  loading: boolean;
  marketError: boolean;
  showingCachedData: boolean;
};

function formatPrice(value: number | null, locale: keyof typeof localeHtml) {
  if (value === null || !Number.isFinite(value) || value < 0)
    return translateText("Price data unavailable", locale);
  return new Intl.NumberFormat(localeHtml[locale], {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: value < 1 ? 3 : 2,
    maximumFractionDigits: value < 1 ? 4 : 2,
  }).format(value);
}

function formatChange(value: number | null, locale: keyof typeof localeHtml) {
  if (value === null || !Number.isFinite(value))
    return translateText("Change data unavailable", locale);
  return new Intl.NumberFormat(localeHtml[locale], {
    style: "percent",
    signDisplay: "always",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value / 100);
}

export function formatRelativeTime(
  timestamp: number | null,
  locale: keyof typeof localeHtml,
) {
  if (timestamp === null || !Number.isFinite(timestamp) || timestamp <= 0) {
    return translateText("Timestamp unavailable", locale);
  }

  const diff = Math.max(0, Date.now() / 1000 - timestamp);
  if (locale === "ht") {
    const time =
      diff < 60
        ? "kounye a"
        : diff < 3600
          ? `sa gen ${Math.round(diff / 60)} minit`
          : diff < 86400
            ? `sa gen ${Math.round(diff / 3600)} èdtan`
            : `sa gen ${Math.round(diff / 86400)} jou`;
    return translateText("Updated {time}", locale).replace("{time}", time);
  }

  const relativeTime = new Intl.RelativeTimeFormat(localeHtml[locale], {
    numeric: "auto",
  });
  let time: string;

  if (diff < 60) time = relativeTime.format(0, "second");
  else if (diff < 3600)
    time = relativeTime.format(-Math.round(diff / 60), "minute");
  else if (diff < 86400)
    time = relativeTime.format(-Math.round(diff / 3600), "hour");
  else time = relativeTime.format(-Math.round(diff / 86400), "day");

  return translateText("Updated {time}", locale).replace("{time}", time);
}

function AssetTile({
  label,
  symbol,
  value,
  change,
  updatedAt,
  state,
  logo,
}: {
  label: string;
  symbol: string;
  value: string;
  change: string;
  updatedAt: string;
  state: "up" | "down" | "neutral";
  logo: "celo" | "usdm";
}) {
  const accentClass =
    state === "up"
      ? "bg-forest-500/10 text-gold-300 ring-forest-500/20"
      : state === "down"
        ? "bg-gold-500/10 text-gold-300 ring-gold-500/20"
        : "bg-parchment-100/10 text-parchment-100/80 ring-parchment-100/20";

  return (
    <article className="celoht-market-card rounded-2xl border border-parchment-100/15 p-3.5 shadow-[0_18px_40px_rgba(2,8,20,0.2)] sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-parchment-100/55">
            {label}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <span
              className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-navy-950 text-gold-300 sm:h-9 sm:w-9"
              aria-hidden="true"
            >
              <Image
                src={assetPath(
                  logo === "celo" ? "/celo-logo.png" : "/usdm-logo.svg",
                )}
                alt=""
                width={36}
                height={36}
                sizes="(min-width: 640px) 36px, 32px"
                className="h-full w-full rounded-full object-cover"
              />
            </span>
            <span className="font-display text-lg font-semibold text-parchment-50 sm:text-xl">
              {symbol}
            </span>
          </div>
        </div>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[0.62rem] font-semibold ring-1 ${accentClass}`}
        >
          {state === "down" ? (
            <ArrowUpRight size={10} aria-hidden="true" className="rotate-90" />
          ) : (
            <ArrowUpRight size={10} aria-hidden="true" />
          )}
          {change}
        </span>
      </div>

      <div className="mt-5">
        <p className="break-words text-xl font-semibold leading-tight tracking-tight text-parchment-50 sm:text-3xl">
          {value}
        </p>
        <p className="mt-3 text-[0.7rem] uppercase tracking-[0.14em] text-parchment-100/55">
          {updatedAt}
        </p>
      </div>
    </article>
  );
}

type MarketTile = {
  label: string;
  symbol: string;
  value: string;
  change: string;
  updatedAt: string;
  state: "up" | "down" | "neutral";
  logo: "celo" | "usdm";
};

export function LiveInfoBar() {
  const locale = getLocaleFromPathname(usePathname());
  const [retryCount, setRetryCount] = useState(0);
  const [state, setState] = useState<LiveState>({
    loading: true,
    marketError: false,
    showingCachedData: false,
    celo: null,
    usdm: null,
  });

  useEffect(() => {
    let isMounted = true;
    let cacheTimer: number | undefined;
    let refreshTimer: number | undefined;
    let isRefreshing = false;

    const load = async () => {
      if (isRefreshing) return;
      isRefreshing = true;
      const result = await refreshLiveData();
      isRefreshing = false;
      if (isMounted) {
        const hasCachedData =
          result.data.celo !== null && result.data.usdm !== null;
        setState({
          loading: false,
          marketError: result.marketError,
          showingCachedData: result.marketError && hasCachedData,
          ...result.data,
        });
      }
    };

    const scheduleRefresh = () => {
      if (!isMounted) return;
      window.clearTimeout(refreshTimer);
      if (document.visibilityState === "hidden") return;
      refreshTimer = window.setTimeout(() => {
        void load().finally(scheduleRefresh);
      }, 60000);
    };

    const initialData = retryCount === 0 ? getCachedLiveData() : null;
    if (retryCount === 0 && initialData) {
      cacheTimer = window.setTimeout(() => {
        if (!isMounted) return;
        setState((current) =>
          current.loading
            ? {
                loading: false,
                marketError: false,
                showingCachedData: true,
                ...initialData,
              }
            : current,
        );
      }, 0);
    }

    if (retryCount > 0 || isLiveDataStale(initialData)) {
      void load().finally(scheduleRefresh);
    } else {
      scheduleRefresh();
    }

    const handleVisibilityChange = () => {
      if (
        document.visibilityState === "visible" &&
        isLiveDataStale(getCachedLiveData())
      ) {
        void load();
      }
      scheduleRefresh();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      isMounted = false;
      window.clearTimeout(cacheTimer);
      window.clearTimeout(refreshTimer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [retryCount]);

  const marketData = useMemo<MarketTile[]>(() => {
    const tileState = (value: number | null): "up" | "down" | "neutral" => {
      if (value === null) return "neutral";
      return value >= 0 ? "up" : "down";
    };

    return [
      {
        label: "CELO",
        symbol: "CELO",
        value: formatPrice(state.celo?.usd ?? null, locale),
        change: formatChange(state.celo?.change ?? null, locale),
        updatedAt: formatRelativeTime(state.celo?.updatedAt ?? null, locale),
        state: tileState(state.celo?.change ?? null),
        logo: "celo",
      },
      {
        label: "USDm",
        symbol: "USDm",
        value: formatPrice(state.usdm?.usd ?? null, locale),
        change: formatChange(state.usdm?.change ?? null, locale),
        updatedAt: formatRelativeTime(state.usdm?.updatedAt ?? null, locale),
        state: tileState(state.usdm?.change ?? null),
        logo: "usdm",
      },
    ];
  }, [state, locale]);

  const hasMarketData = state.celo !== null && state.usdm !== null;
  const showError = state.marketError || !hasMarketData;

  const handleRetry = () => {
    setState((current) => ({ ...current, loading: true }));
    setRetryCount((current) => current + 1);
  };

  return (
    <section
      aria-label={translateText("Live CeloHT market data", locale)}
      aria-live="polite"
      className="border-b border-parchment-100/10 bg-navy-950/95 text-parchment-50"
    >
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-parchment-100/70">
            <Activity size={10} aria-hidden="true" className="text-gold-300" />
            {translateText("Live market", locale)}
          </div>
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-parchment-100/45">
            {translateText("Celo ecosystem market data", locale)}
          </p>
        </div>

        {state.loading && !state.celo && !state.usdm ? (
          <div
            role="status"
            aria-live="polite"
            aria-label={translateText("Loading live market data", locale)}
            className="grid grid-cols-2 gap-2 sm:gap-3"
          >
            <span className="sr-only">
              {translateText("Loading live market data", locale)}
            </span>
            {Array.from({ length: 2 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse rounded-2xl border border-parchment-100/15 bg-navy-900/80 p-3.5 sm:p-5"
              >
                <div className="h-3 w-20 rounded bg-parchment-100/15" />
                <div className="mt-4 h-8 w-28 rounded bg-parchment-100/15" />
                <div className="mt-5 h-4 w-32 rounded bg-parchment-100/15" />
              </div>
            ))}
          </div>
        ) : null}

        {state.loading && hasMarketData ? (
          <p
            role="status"
            aria-live="polite"
            className="mb-3 flex items-center gap-2 text-xs text-parchment-100/60"
          >
            <RefreshCw size={12} aria-hidden="true" className="animate-spin" />
            {translateText("Loading live market data", locale)}
          </p>
        ) : null}

        {!state.loading && showError ? (
          <div
            className="mb-3 flex flex-col items-start justify-between gap-3 rounded-xl border border-gold-500/20 bg-gold-500/10 px-3 py-2 text-sm text-parchment-100/80 sm:flex-row sm:items-center"
            role="status"
            aria-live="polite"
          >
            <div className="flex items-start gap-2">
              <AlertTriangle
                size={16}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-gold-300"
              />
              <div>
                <p>
                  {translateText(
                    "Market data is temporarily unavailable. Please try again later.",
                    locale,
                  )}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRetry}
              disabled={state.loading}
              aria-busy={state.loading}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-gold-300 transition-colors hover:bg-gold-300/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300 disabled:cursor-wait disabled:opacity-70"
            >
              <RefreshCw
                size={12}
                aria-hidden="true"
                className={state.loading ? "animate-spin" : ""}
              />
              {translateText("Retry", locale)}
            </button>
          </div>
        ) : null}

        {hasMarketData ? (
          <>
            {state.showingCachedData ? (
              <p className="mb-3 text-xs text-parchment-100/60">
                {translateText("Showing cached market data", locale)}
              </p>
            ) : null}

            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {marketData.map((tile) => (
                <AssetTile
                  key={tile.label}
                  label={tile.label}
                  symbol={tile.symbol}
                  value={tile.value}
                  change={tile.change}
                  updatedAt={tile.updatedAt}
                  state={tile.state}
                  logo={tile.logo}
                />
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-parchment-100/10 pt-3 text-[0.65rem] uppercase tracking-[0.14em] text-parchment-100/45">
              <span>{translateText("Market data source", locale)}</span>
              <span>CoinGecko</span>
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
