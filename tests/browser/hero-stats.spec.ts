import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("khodrochare:welcome-seen:v2", "1"));
});

test("home presents the brand hero and eight service shortcuts", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator("#top h1")).toHaveText("برای هر مسیر، یک چاره");
  await expect(page.locator("#top .hero-primary-cta")).toBeVisible();
  await expect(page.getByTestId("home-request-card")).toHaveCount(0);
  await expect(page.getByTestId("service-categories").getByRole("link")).toHaveCount(8);
});

test("about page figures finish counting and reduced motion shows the final values", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/about");
  const values = page.locator("[data-stat-value]");
  await expect(values).toHaveText(["4.8", "50,000+", "1,000+"]);
});
