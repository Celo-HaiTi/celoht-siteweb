import { test, expect } from "@playwright/test";

const publicRoutes = [
  "/",
  "/about",
  "/accessibility",
  "/agent-network",
  "/agents",
  "/blog",
  "/blog/choosing-celo",
  "/blog/reforestation-as-infrastructure",
  "/blog/why-education-comes-first",
  "/brand-identity",
  "/code-of-conduct",
  "/community",
  "/contact",
  "/cookies",
  "/dapp",
  "/dapp/deployment",
  "/dapp/services",
  "/docs",
  "/documentation",
  "/donate",
  "/education",
  "/faq",
  "/funding",
  "/governance",
  "/history",
  "/impact",
  "/media-kit",
  "/mission",
  "/news",
  "/no-token-policy",
  "/open-source",
  "/projects",
  "/partners",
  "/privacy",
  "/project-vision",
  "/reforestation",
  "/en/reforestation/plant-a-tree",
  "/research",
  "/roadmap",
  "/reports/2026",
  "/fr/rapports/2026",
  "/ht/rapo/2026",
  "/es/informes/2026",
  "/pt/relatorios/2026",
  "/security",
  "/security/risks",
  "/support",
  "/technology",
  "/technology/architecture",
  "/technology/smart-contracts",
  "/terms",
  "/transparency",
  "/transparency/financial",
  "/transparency/on-chain",
  "/values",
  "/vision",
];

test.describe("Public route audit", () => {
  for (const route of publicRoutes) {
    test(`${route} is available`, async ({ page }) => {
      const response = await page.goto(route);
      expect(
        response?.status(),
        `${route} returned an invalid status`,
      ).toBeLessThan(400);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.locator("body")).not.toContainText(
        /Application error|Internal Server Error|Page not found/i,
      );
    });
  }

  test("the 2026 report images load without horizontal overflow", async ({
    page,
  }) => {
    await page.goto("/reports/2026");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "CeloHT 2026 Year-End Report: Building Digital Access, Education and Environmental Resilience from Haiti",
      }),
    ).toBeVisible();

    const gallery = page.getByRole("group", {
      name: "CeloHT nursery photo gallery",
    });
    await expect(gallery).toBeVisible();
    await gallery.scrollIntoViewIfNeeded();

    const images = gallery.locator('img[src*="nursery-"]');
    await expect(images).toHaveCount(4);
    await expect
      .poll(() =>
        images.evaluateAll((elements) =>
          elements.map(
            (element) =>
              (element as HTMLImageElement).complete &&
              (element as HTMLImageElement).naturalWidth > 0,
          ),
        ),
      )
      .toEqual([true, true, true, true]);

    const academyImage = page.locator('img[src*="celoht-academy.jpg"]');
    await expect(academyImage).toHaveCount(1);
    await academyImage.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        academyImage.evaluate(
          (element) =>
            (element as HTMLImageElement).complete &&
            (element as HTMLImageElement).naturalWidth > 0,
        ),
      )
      .toBe(true);

    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  });

  test("the home hero displays the Citadelle background image", async ({
    page,
  }) => {
    await page.goto("/");

    const hero = page.locator('section[aria-labelledby="hero-title"]');
    await expect(hero).toBeVisible();
    await expect(hero.getByRole("heading", { level: 1 })).toBeVisible();

    const background = hero.locator('img[src*="sitadel.webp"]');
    await expect(background).toHaveCount(1);
    await expect
      .poll(() =>
        background.evaluate(
          (element) =>
            (element as HTMLImageElement).complete &&
            (element as HTMLImageElement).naturalWidth > 0,
        ),
      )
      .toBe(true);

    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  });
});
