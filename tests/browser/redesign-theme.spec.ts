import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("khodrochare:welcome-seen:v2", "1"));
});

test("light theme is the default and the saved dark preference remains available", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.addInitScript(() => localStorage.setItem("khodrochare-theme", "light"));
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "فعال‌کردن پوسته تیره" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(errors).toEqual([]);
});

test("public page families keep content, canonical and responsive width", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("khodrochare-theme", "light"));
  for (const path of ["/", "/تهران", "/امداد-خودرو-آنلاین", "/app", "/safir", "/battery", "/services/tow-truck", "/blog/safe-towing-guide"]) {
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await expect(page.locator("h1")).toHaveCount(1);
    expect(new URL((await page.locator('link[rel="canonical"]').getAttribute("href"))!).href).toBe(new URL(path, "https://khodrochare.ir").href);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), path).toBe(true);
    const colors = await page.locator(".site-header").evaluate(el => ({ bg: getComputedStyle(el).backgroundColor, fg: getComputedStyle(el).color }));
    expect(colors.bg).not.toBe(colors.fg);
  }
});

test("reduced-motion preference keeps the reference hero still", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero-copy")).toHaveCSS("animation-name", "none");
  await expect(page.locator(".hero-primary-cta")).toHaveCSS("transition-duration", "0s");
});

test("reference hero stays static, branded and linked to service discovery", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#top h1")).toHaveText("برای هر مسیر، یک چاره");
  await expect(page.locator("#top .hero-primary-cta")).toHaveAttribute("href", "#service-discovery");
  await expect(page.locator('#top img[alt="متخصص خودرو چاره آماده همراهی شما در مسیر"]')).toBeVisible();
  await expect(page.locator("#top .hero-scene-controls, #top .hero-guarantee")).toHaveCount(0);
  await expect(page.getByTestId("service-categories").getByRole("link")).toHaveCount(8);
});
