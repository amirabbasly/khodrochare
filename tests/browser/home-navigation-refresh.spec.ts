import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("khodrochare:welcome-seen:v2", "1"));
});

test("service shortcuts use bespoke vector artwork and soft raised surfaces", async ({ page }, info) => {
  await page.goto("/");
  const cards = page.getByTestId("service-categories").getByRole("link");
  await expect(cards).toHaveCount(8);
  await expect(cards.locator("img")).toHaveCount(8);
  await expect(cards.locator("svg")).toHaveCount(0);
  const destinations = ["/services/tow-truck", "/services/mobile-mechanic", "/battery", "/store", "/services/mobile-carwash", "/car-market", "/vehicle-inquiries", "/services/catalog"];
  for (let index = 0; index < destinations.length; index++) {
    await expect(cards.nth(index)).toHaveAttribute("href", destinations[index]);
    await expect.poll(() => cards.nth(index).locator("img").evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    await expect(cards.nth(index).locator("img")).toHaveAttribute("src", /service-icons/);
  }
  const rows = await cards.evaluateAll(items => items.map(el => el.getBoundingClientRect().top));
  expect(Math.max(...rows.slice(0, 4)) - Math.min(...rows.slice(0, 4))).toBeLessThan(2);
  expect(Math.max(...rows.slice(4)) - Math.min(...rows.slice(4))).toBeLessThan(2);
  await cards.first().hover();
  await expect(cards.first().locator(".service-category-label")).toHaveCSS("color", "rgb(23, 63, 53)");
  expect(await cards.first().evaluate(el => getComputedStyle(el).backgroundImage)).toContain("gradient");
  await page.screenshot({ path: `coverage/browser/service-refresh-${info.project.name}.png`, fullPage: true });
  if (info.project.name === "mobile") {
    await page.setViewportSize({ width:320, height:780 });
    const narrow = await cards.evaluateAll(items => items.map(el => el.getBoundingClientRect().top));
    expect(Math.max(...narrow.slice(0, 4)) - Math.min(...narrow.slice(0, 4))).toBeLessThan(2);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});

test("brand logos sit on soft raised plinths with original links and moving ticker", async ({ page }) => {
  await page.goto("/");
  const showcase = page.getByTestId("home-brand-carousel");
  await expect(showcase.locator(".brand-logo-plinth")).toHaveCount(16);
  const first = showcase.locator(".brand-logo-plinth").first();
  expect(await first.evaluate(el => getComputedStyle(el).backgroundImage)).not.toContain("rgb(255, 255, 255)");
  await expect(first.locator("img")).toHaveClass(/brand-logo-silver/);
  await expect(showcase.locator('a[href="/brands/toyota"]').first()).toBeVisible();
  await expect(showcase.locator('ul[aria-hidden="true"] a')).toHaveCount(8);
  await expect(showcase.locator('.brand-marquee-track')).toHaveCSS("animation-iteration-count", "infinite");
});

test("mobile header stays in one row and exposes services from its menu", async ({ page }, info) => {
  await page.goto("/");
  if (info.project.name === "desktop") {
    await expect(page.locator(".mega-primary-nav")).toHaveCSS("display", "flex");
    await expect(page.getByRole("navigation", { name: "منوی اصلی" }).getByRole("button", { name: /خدمات خودرو چاره/ })).toBeVisible();
  } else {
    await expect(page.locator(".mega-primary-nav")).toHaveCSS("display", "none");
    const header = page.locator(".service-mega-header");
    expect((await header.boundingBox())!.height).toBeLessThan(90);
    await page.getByRole("button", { name: "باز کردن منوی سایت" }).click();
    await expect(page.locator("#important-pages-drawer")).toBeVisible();
    await expect(page.locator("#important-pages-drawer").getByRole("link", { name: "همه خدمات خودرو" })).toHaveAttribute("href", "/services");
  }
});
