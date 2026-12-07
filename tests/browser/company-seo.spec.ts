import { test, expect } from "@playwright/test";
import { companyServices } from "../../src/content/company-services";

test("complete service pages have canonical metadata, working artwork and responsive content", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const service of companyServices) {
    const response = await page.goto(service.path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://khodrochare.ir${service.path}`);
    await expect(page.locator('meta[name="robots"]')).not.toHaveAttribute("content", /noindex/);
    const hero = page.locator(`main img[alt="تصویر معرفی ${service.title}"]`);
    await expect(hero).toBeVisible();
    await expect.poll(() => hero.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(schemas.map(text => JSON.parse(text)).some(schema => schema["@type"] === "Service" && schema.category === service.category)).toBe(true);
  }
  expect(errors).toEqual([]);
  await page.screenshot({ path: `coverage/browser/company-${info.project.name}.png`, fullPage: true });
});

test("archive navigation changes URL and article slice; unknown URLs remain 404 without a home canonical", async ({ page }) => {
  await page.goto("/blog");
  const first = await page.locator('[data-testid="article-pagination"] article h3').allTextContents();
  await page.locator('[data-testid="article-pagination"] a[rel="next"]').click();
  await expect(page).toHaveURL(/\/blog\/page\/2/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://khodrochare.ir/blog/page/2");
  const second = await page.locator('[data-testid="article-pagination"] article h3').allTextContents();
  expect(second.length).toBeGreaterThan(0); expect(second.some(title => first.includes(title))).toBe(false);
  const response = await page.goto("/blog/page/99999");
  expect(response?.status()).toBe(404);
  await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached();
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
});

test("home communicates full company scope and preserves a single H1", async ({ page }, info) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("#company-services-title")).toHaveText("خودرو چاره؛ سوپر اپلیکیشن جامع خدمات خودرویی");
  for (const service of companyServices) await expect(page.locator('nav[aria-label="خدمات کامل خودرو چاره"] a').filter({ hasText: service.category })).toHaveAttribute("href", service.path);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  await page.screenshot({ path: `coverage/browser/home-company-${info.project.name}.png`, fullPage: false });
});

test("the initial hero stays stable until a scene is explicitly selected", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  await expect(page.locator(".hero-image-layer img")).toHaveCount(1);
  await page.clock.fastForward(10000);
  await expect(page.locator(".hero-image-layer img")).toHaveCount(1);
  const dismiss = page.getByRole("button", { name: "بستن پیام خوش‌آمدگویی" });
  if (await dismiss.isVisible()) await dismiss.click();
  await page.getByRole("button", { name: "کارواش سیار", exact: true }).click();
  await expect(page.locator(".hero-image-layer img")).toHaveCount(2);
  await expect(page.getByRole("button", { name: "کارواش سیار", exact: true })).toHaveAttribute("aria-pressed", "true");
});
