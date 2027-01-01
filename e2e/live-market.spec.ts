import { expect, test } from "@playwright/test";

test("live market recovers from an API error on desktop and mobile", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const requestCountKey = "__marketRequestCount";
    window.sessionStorage.setItem(requestCountKey, "0");
    const nativeFetch = window.fetch.bind(window);

    window.fetch = async (input, init) => {
      if (!String(input).startsWith("https://api.coingecko.com/")) {
        return nativeFetch(input, init);
      }

      const requestCount =
        Number(window.sessionStorage.getItem(requestCountKey)) + 1;
      window.sessionStorage.setItem(requestCountKey, String(requestCount));

      if (requestCount === 1) {
        return new Response("unavailable", { status: 503 });
      }

      return new Response(
        JSON.stringify({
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
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      );
    };
  });

  await page.goto("/");

  const market = page.locator('section[aria-label="Live CeloHT market data"]');
  await expect(
    market.getByText(
      "Market data is temporarily unavailable. Please try again later.",
    ),
  ).toBeVisible();
  await market.getByRole("button", { name: "Retry" }).click();

  await expect(market.locator(".celoht-market-card")).toHaveCount(2);
  await expect(market.getByText("$0.065")).toBeVisible();
  await expect(
    market.getByText(
      "Market data is temporarily unavailable. Please try again later.",
    ),
  ).toHaveCount(0);
  expect(
    await page.evaluate(() =>
      Number(window.sessionStorage.getItem("__marketRequestCount")),
    ),
  ).toBe(2);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});
