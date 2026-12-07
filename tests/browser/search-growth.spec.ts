import { test, expect } from "@playwright/test";

test("inquiry hub exposes three distinct indexable services and official app entry", async ({ page }) => {
  await page.goto("/vehicle-inquiries");
  for (const slug of ["traffic-fines", "freeway-tolls", "license-points"]) {
    await expect(page.locator(`main a[href="/vehicle-inquiries/${slug}"]`).first()).toBeVisible();
  }
  for (const slug of ["traffic-fines", "freeway-tolls", "license-points"]) {
    const path = `/vehicle-inquiries/${slug}`;
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://khodrochare.ir${path}`);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /^index, follow/);
    const expected = slug === "freeway-tolls" ? "https://app.khodrochare.ir/" : "/panel?next=" + encodeURIComponent("/panel/home?view=" + (slug === "license-points" ? "license" : "fines"));
    await expect(page.locator('[data-app-entry="customer"]')).toHaveAttribute("href", expected);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  }
});
test("manufacturer carousel has original logos without editorial overlay", async ({ page }) => {
  await page.goto("/");
  const carousel = page.getByTestId("home-brand-carousel");
  await expect(carousel.locator("img")).toHaveCount(16);
  await expect(carousel.locator(".branded-artwork")).toHaveCount(0);
  await expect(carousel.locator('a[href="/brands/toyota"]').first()).toBeAttached();
});
test("existing mechanic owner displays decision guidance with reachable supporting links", async ({ page }) => {
  await page.goto("/services/mobile-mechanic");
  const guide = page.getByTestId("search-opportunity-guide");
  await expect(guide).toBeVisible();
  await expect(guide.locator("tbody tr")).toHaveCount(3);
  for (const href of await guide.locator("a").evaluateAll(nodes => nodes.map(node => node.getAttribute("href")))) expect(href).toMatch(/^\//);
});
