import { test, expect } from "@playwright/test";

test.describe("Primary navigation", () => {
  test("home page loads with the expected title and hero", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(
      "CeloHT | Advancing Digital Access Through Open Technology",
    );
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Building the Future of Digital Access.",
    );
  });

  test("non-home page section backgrounds match the site canvas", async ({
    page,
  }) => {
    await page.goto("/open-source");
    const openSourceBand = page.locator("main section.bg-forest-700");
    await expect(openSourceBand).toHaveCount(1);
    await expect
      .poll(() =>
        openSourceBand.evaluate(
          (element) => getComputedStyle(element).backgroundColor,
        ),
      )
      .toBe("rgb(7, 21, 37)");

    await page.goto("/");
    const homeBand = page
      .locator("main > .celoht-home-page section.bg-white")
      .first();
    await expect
      .poll(() =>
        homeBand.evaluate(
          (element) => getComputedStyle(element).backgroundColor,
        ),
      )
      .toBe("rgb(13, 33, 55)");
  });

  test("report section labels and contents are unnumbered in every language", async ({
    page,
  }) => {
    const reportRoutes = [
      ["/reports/2026", "Executive Summary"],
      ["/fr/rapports/2026", "Résumé exécutif"],
      ["/ht/rapo/2026", "Rezime Egzekitif"],
      ["/es/informes/2026", "Resumen ejecutivo"],
      ["/pt/relatorios/2026", "Resumo executivo"],
    ];

    for (const [route, heading] of reportRoutes) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      await expect(
        page.getByRole("heading", { name: heading, level: 2 }),
      ).toBeVisible();
      await expect(
        page.getByText(/^(Section|Seksyon|Sección|Seção)\s+\d+$/),
      ).toHaveCount(0);

      const contentsLinks = await page
        .locator("aside nav ol a")
        .allTextContents();
      expect(contentsLinks).toHaveLength(15);
      expect(contentsLinks.every((text) => !/^\d+\.\s/.test(text.trim()))).toBe(
        true,
      );

      if (route === "/reports/2026") {
        await expect(
          page.getByText(
            /The initial Agent Network cohort included 38 participants: 23 in Haiti and 15 in the diaspora\./,
          ),
        ).toBeVisible();
        await expect(
          page.getByText(
            /Year-end internal participation tracking identified 9 active contributors: 1 in Haiti, 1 in Brazil, 3 in Chile, and 4 in the United States\./,
          ),
        ).toBeVisible();
      }
    }
  });

  test("Launch dApp button is visible and points to the dApp", async ({
    page,
  }) => {
    await page.goto("/");
    const launchButtons = page.getByRole("link", {
      name: /open celoht dapp/i,
    });
    await expect(launchButtons.first()).toBeVisible();
    const href = await launchButtons.first().getAttribute("href");
    expect(href).toMatch(/^https?:\/\//);
  });

  test("primary nav links navigate to the correct pages", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("link", { name: "About", exact: true })
      .first()
      .click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("Open Source page exposes its public ecosystem", async ({ page }) => {
    await page.goto("/open-source");
    await expect(page).toHaveTitle(/CeloHT Open Source/);
    await expect(
      page.getByRole("heading", { name: /Open by design/ }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "The CeloHT ecosystem", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Explore Public Resources/ }).first(),
    ).toHaveAttribute("href", "#public-resources");
  });

  test("Contributing route no longer exists", async ({ page }) => {
    const response = await page.goto("/contributing");
    expect(response?.status()).toBe(404);
  });

  test("reforestation guide is English on both supported routes", async ({
    page,
  }) => {
    await page.goto("/en/reforestation/plant-a-tree");
    await expect(
      page.getByRole("heading", { name: "How to Plant and Grow a Tree" }),
    ).toBeVisible();

    await page.goto("/en/reforestation/plant-a-tree");
    await expect(
      page.getByRole("heading", { name: "How to Plant and Grow a Tree" }),
    ).toBeVisible();
  });

  test("404 page renders for an unknown route", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByText(/hasn.t taken root yet/i)).toBeVisible();
  });
});
