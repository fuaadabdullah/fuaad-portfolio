import { expect, test } from "@playwright/test";

const routesToCheck = [
  "/",
  "/portfolio",
  "/resume",
  "/contact",
  "/cv",
  "/about",
  "/services",
  "/blog",
  "/blog/building-rizzk",
  "/portfolio/rizzk-calculator",
  "/portfolio/ayah-assistant",
  "/portfolio/elbey-projects",
  "/portfolio/gradem8",
  "/portfolio/shopmind-ai",
  "/portfolio/actuarial-loss-simulator",
  "/portfolio/personal-portfolio-site",
  "/blog/portfolio-v1-release",
  "/blog/ayah-assistant-release",
  "/blog/80-20-rule-student-projects",
  "/blog/performance-tips",
  "/lore",
  "/bookkeeping",
  "/profile",
  "/tools/rizzk",
];

test("legacy /fuaad edition redirects to the professional profile", async ({
  page,
}) => {
  await page.goto("/fuaad");
  await expect(page).toHaveURL(/\/profile$/);
  await expect(page.getByRole("heading", { level: 1, name: /Fuaad Abdullah/i })).toBeVisible();
});

test.describe("Core route smoke", () => {
  for (const route of routesToCheck) {
    test(`loads ${route}`, async ({ page }) => {
      await page.goto(route);
      await expect(page).toHaveTitle(/Fuaad Abdullah/);
      await expect(page.locator("main")).toBeVisible();
      await expect(page.locator("main")).toHaveCount(1);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
    });
  }
});
