import { test, expect } from "@playwright/test";

test.describe("Header navigation", () => {
  test("keeps the brand and header layout stable across languages", async ({
    page,
  }) => {
    const headerHeights = new Map<number, number[]>();

    for (const width of [360, 1280, 1536]) {
      await page.setViewportSize({ width, height: 900 });
      const heights: number[] = [];

      for (const locale of ["en", "fr", "ht", "es"]) {
        await page.goto(locale === "en" ? "/" : `/${locale}/`);
        const header = page.getByRole("banner");
        const brand = header.getByRole("link").first();
        const headerRow = header.locator(":scope > div");

        await expect(brand.getByText("CeloHT", { exact: true })).toBeVisible();
        expect(
          await headerRow.evaluate(
            (element) => element.scrollWidth <= element.clientWidth,
          ),
        ).toBe(true);
        heights.push(
          await header.evaluate(
            (element) => element.getBoundingClientRect().height,
          ),
        );

        if (width < 1280) {
          const menuButton = header.locator(
            'button[aria-controls="mobile-nav"]',
          );
          await expect(menuButton).toBeVisible();
          if (locale === "en") {
            await menuButton.click();
            await expect(
              header.locator("#mobile-nav").getByRole("link").last(),
            ).toHaveAttribute("href", "https://app.celoht.com");
            await menuButton.click();
          }
        } else {
          await expect(header.locator("nav").first()).toBeVisible();
        }
      }

      headerHeights.set(width, heights);
    }

    for (const heights of headerHeights.values()) {
      expect(new Set(heights).size).toBe(1);
    }
  });

  test("switches the site language from the header", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("combobox", { name: "Change language" })
      .first()
      .selectOption("ht");
    await expect(page).toHaveURL(/\/ht\/?$/);
  });

  test("keeps internal navigation and search results in the selected language", async ({
    page,
  }) => {
    await page.goto("/fr/a-propos/");
    await page
      .getByRole("main")
      .getByRole("link", { name: "Gouvernance" })
      .click();
    await expect(page).toHaveURL(/\/fr\/gouvernance\/?$/);

    await page
      .getByRole("banner")
      .getByRole("button", { name: /rechercher sur le site/i })
      .first()
      .click();
    await page
      .getByRole("textbox", { name: /rechercher des pages/i })
      .fill("mission");
    await page
      .getByRole("dialog")
      .getByRole("link", { name: "Mission" })
      .click();
    await expect(page).toHaveURL(/\/fr\/mission\/?$/);
  });

  test("opens search and navigates to a result", async ({ page }) => {
    await page.goto("/");
    const header = page.getByRole("banner");
    const menuButton = header.locator('button[aria-controls="mobile-nav"]');
    const dappLink = header.getByRole("link", { name: /open celoht dapp/i });
    if (await menuButton.isVisible()) {
      await menuButton.click();
      await expect(dappLink).toBeVisible();
      await menuButton.click();
    } else {
      await expect(dappLink).toBeVisible();
    }
    await expect(header.getByRole("button", { name: /search/i })).toBeVisible();
    await page
      .getByRole("banner")
      .getByRole("button", { name: /search the site/i })
      .first()
      .click();
    await expect(
      page.getByRole("dialog", { name: /search celoht/i }),
    ).toBeVisible();
    await page.getByRole("textbox", { name: /search pages/i }).fill("About");
    await page.getByRole("dialog").getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL(/\/about\/?$/);
  });

  test("searches page aliases in Haitian Creole", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("banner")
      .getByRole("button", { name: /search the site/i })
      .first()
      .click();
    await page.getByRole("dialog").getByRole("combobox").selectOption("ht");
    await page
      .getByRole("textbox", { name: /chèche paj yo/i })
      .fill("edukasyon");
    await expect(
      page.getByRole("dialog").getByRole("link", { name: "Education" }),
    ).toBeVisible();
  });
});
