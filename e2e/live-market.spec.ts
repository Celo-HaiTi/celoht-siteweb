import { expect, test } from "@playwright/test";

test("live market recovers from an API error on desktop and mobile", async ({
  page,
}) => {
  let requestCount = 0;
  await page.route(
    "https://api.coingecko.com/api/v3/simple/price**",
    async (route) => {
      requestCount += 1;
      if (requestCount === 1) {
        await route.fulfill({
          status: 503,
          headers: { "access-control-allow-origin": "*" },
          body: "unavailable",
        });
        return;
      }

      await route.fulfill({
        status: 200,
        headers: {
          "access-control-allow-origin": "*",
          "content-type": "application/json",
        },
        body: JSON.stringify({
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
      });
    },
  );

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
  expect(requestCount).toBe(2);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});
