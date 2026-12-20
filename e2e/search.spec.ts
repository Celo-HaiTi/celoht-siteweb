import { test, expect } from "@playwright/test";

test.describe("Header navigation", () => {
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
      .getByRole("banner")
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
    await expect(
      page.getByRole("banner").getByRole("link", { name: /open celoht dapp/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("banner").getByRole("button", { name: /search/i }),
    ).toBeVisible();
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
