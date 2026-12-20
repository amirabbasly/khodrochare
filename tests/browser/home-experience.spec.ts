import { test, expect, type Page } from "@playwright/test";
import { mkdir } from "node:fs/promises";
test.beforeEach(async ({ page }) => {
  await page.route(/google-analytics\.com|googletagmanager\.com/, (route) => route.abort());
});

async function freezeBeforeVisit(page: Page) {
  await page.clock.install({ time: new Date("2026-09-06T08:00:00Z") });
  await page.clock.pauseAt(new Date("2026-09-06T09:00:00Z"));
}

async function visitReady(page: Page, path = "/") {
  await page.goto(path);
  await expect(page.locator("h1")).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
}

test.describe("home presentation", () => {
  test("the old intake card is gone and service shortcuts use real destinations", async ({ page }) => {
    const intakeRequests: string[] = [];
    page.on("request", (request) => {
      if (new URL(request.url()).pathname === "/api/service-requests") intakeRequests.push(request.method());
    });
    await visitReady(page);
    await expect(page.getByTestId("home-request-card")).toHaveCount(0);
    await expect(page.getByText("یک تماس، یک چاره", { exact: true })).toHaveCount(0);
    expect(intakeRequests).toEqual([]);
    const links = page.getByTestId("service-categories").getByRole("link");
    await expect(links).toHaveCount(8);
    expect(await links.evaluateAll((items) => items.map((item) => item.getAttribute("href")))).toEqual([
      "/services/tow-truck", "/services/mobile-mechanic", "/battery", "/store",
      "/services/mobile-carwash", "/car-market", "/vehicle-inquiries", "/services/catalog",
    ]);
    await expect(links.locator("img")).toHaveCount(8);
  });

  test("category pills overlap the hero while neumorphic service icons follow below", async ({ page }, info) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await visitReady(page);
    const tabs = (await page.getByRole("navigation", { name: "دسته‌های خدمات خودرو چاره" }).boundingBox())!;
    const categories = (await page.getByTestId("service-categories").boundingBox())!;
    const hero = (await page.locator("#top").boundingBox())!;
    expect(tabs.y).toBeLessThan(hero.y + hero.height);
    expect(categories.y).toBeGreaterThan(hero.y + hero.height);
    expect(categories.x).toBeGreaterThanOrEqual(0);
    expect(categories.x + categories.width).toBeLessThanOrEqual((await page.evaluate(() => innerWidth)) + 1);
    await mkdir("coverage/browser/screenshots", { recursive: true });
    await page.getByTestId("service-strip").screenshot({ path: `coverage/browser/screenshots/${info.project.name}-service-strip.png` });
  });

  test("the reference-style hero stays calm and the primary action opens service discovery", async ({ page }, info) => {
    await visitReady(page);
    const hero = page.locator("#top");
    await expect(hero.locator("h1")).toHaveText("برای هر مسیر، یک چاره");
    await expect(hero.locator(".hero-primary-cta")).toHaveAttribute("href", "#service-discovery");
    await expect(hero.locator(".hero-primary-cta")).toContainText("مشاهده خدمات خودرو چاره");
    await expect(hero.locator(".hero-slide-copy, .hero-scene-controls, .hero-guarantee")).toHaveCount(0);
    await mkdir("coverage/browser/screenshots", { recursive: true });
    await hero.screenshot({ path: `coverage/browser/screenshots/${info.project.name}-hero-copy.png` });
  });

  test("home presentation fits narrow phones, tablets and desktop breakpoints", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await visitReady(page);
    for (const width of [320, 390, 768, 1024, 1600]) {
      await page.setViewportSize({ width, height: 900 });
      const hero = (await page.locator("#top").boundingBox())!;
      const copy = (await page.locator("#top .hero-copy").boundingBox())!;
      expect(hero.x, `hero left at ${width}`).toBeGreaterThanOrEqual(0);
      expect(hero.x + hero.width, `hero right at ${width}`).toBeLessThanOrEqual(width + 1);
      expect(copy.x, `hero copy left at ${width}`).toBeGreaterThanOrEqual(0);
      expect(copy.x + copy.width, `hero copy right at ${width}`).toBeLessThanOrEqual(width + 1);
      for (const testId of ["service-strip", "service-categories"]) {
        const box = (await page.getByTestId(testId).boundingBox())!;
        expect(box.x, `${testId} left at ${width}`).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width, `${testId} right at ${width}`).toBeLessThanOrEqual(width + 1);
      }
      await expect(page.getByTestId("service-categories").getByRole("link")).toHaveCount(8);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
    }
  });

  test("the redesigned hero is a single static composition and respects reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await visitReady(page);
    const hero = page.locator("#top");
    await expect(hero.locator("h1")).toHaveText("برای هر مسیر، یک چاره");
    await expect(hero.locator(".hero-copy")).toHaveCSS("animation-name", "none");
    await expect(hero.locator(".hero-primary-cta")).toHaveAttribute("href", "#service-discovery");
    await expect(hero.locator(".hero-slide-copy, .hero-scene-controls, .hero-guarantee, .tow-stage")).toHaveCount(0);
    await expect(page.locator(".tow-stage, .tow-bubble, .wheel")).toHaveCount(0);
  });
});

test.describe("welcome service dialog", () => {
  test("appears after a delay with useful links, keeps the page usable and supports Escape", async ({ page }, info) => {
    await freezeBeforeVisit(page);
    await visitReady(page);
    const dialog = page.getByTestId("welcome-dialog");
    await expect(dialog).toHaveCount(0);
    await page.clock.fastForward(1000);
    await expect(dialog).toHaveCount(0);
    const focusedBefore = await page.evaluate(() => document.activeElement?.tagName);
    await page.clock.fastForward(1000);
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute("role", "dialog");
    await expect(dialog).toHaveAttribute("aria-modal", "false");
    await expect(dialog).toContainText("همراه شما در مسیر خودرو");
    await expect(dialog.getByRole("link", { name: "مشاهده همه خدمات" })).toHaveAttribute("href", "/services/catalog");
    await expect(dialog.getByRole("link", { name: "آشنایی با خودرو چاره" })).toHaveAttribute("href", "/about");
    expect(await page.evaluate(() => document.activeElement?.tagName)).toBe(focusedBefore);
    expect(await page.evaluate(() => getComputedStyle(document.body).overflowY)).not.toBe("hidden");
    await page.clock.runFor(400);
    await mkdir("coverage/browser/screenshots", { recursive: true });
    await page.screenshot({ path: `coverage/browser/screenshots/${info.project.name}-welcome.png` });
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await page.reload();
    await page.clock.fastForward(6000);
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "بستن پیام خوش‌آمدگویی" }).click();
  });

  test("service link closes the dialog and reaches the service catalog", async ({ page }) => {
    await freezeBeforeVisit(page);
    await visitReady(page, "/brands/toyota");
    await page.clock.fastForward(5000);
    const dialog = page.getByTestId("welcome-dialog");
    await expect(dialog).toBeVisible();
    await page.clock.runFor(400);
    await dialog.getByRole("link", { name: "مشاهده همه خدمات" }).click();
    await expect(page).toHaveURL(/\/services\/catalog/);
    await expect(dialog).toHaveCount(0);
  });

  test("about link closes the welcome card and navigates normally", async ({ page }) => {
    await freezeBeforeVisit(page);
    await visitReady(page);
    await page.clock.fastForward(5000);
    const dialog = page.getByTestId("welcome-dialog");
    await expect(dialog).toBeVisible();
    await page.clock.runFor(400);
    await dialog.getByRole("link", { name: "آشنایی با خودرو چاره" }).click();
    await expect(page).toHaveURL(/\/about/);
    await expect(dialog).toHaveCount(0);
  });

  test("small dialog stays inside narrow, landscape and desktop viewports", async ({ page }) => {
    await freezeBeforeVisit(page);
    await visitReady(page);
    await page.clock.fastForward(5000);
    const dialog = page.getByTestId("welcome-dialog");
    await expect(dialog).toBeVisible();
    await page.clock.runFor(400);
    for (const [width, height] of [[320, 568], [568, 320], [768, 1024], [1366, 900]]) {
      await page.setViewportSize({ width, height });
      const box = (await dialog.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width + 1);
      expect(box.y + box.height).toBeLessThanOrEqual(height + 1);
      expect(await dialog.evaluate((element) => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(1);
    }
    await dialog.getByRole("button", { name: "بستن پیام خوش‌آمدگویی" }).click();
    await expect(dialog).toHaveCount(0);
  });

  test("online entry points to the customer app, not the old intake form", async ({ page }) => {
    await visitReady(page, "/امداد-خودرو-آنلاین");
    await expect(page.locator('#request [data-app-entry="customer"]')).toHaveAttribute("href", "https://app.khodrochare.ir/");
    await expect(page.locator("#request form")).toHaveCount(0);
  });

  test("blocked browser storage does not break the dialog or navigation", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.addInitScript(() => {
      Object.defineProperty(window, "sessionStorage", { get() { throw new DOMException("Storage disabled for this test", "SecurityError"); } });
    });
    await freezeBeforeVisit(page);
    await visitReady(page);
    await page.clock.fastForward(5000);
    const dialog = page.getByTestId("welcome-dialog");
    await expect(dialog).toBeVisible();
    await page.clock.runFor(400);
    await dialog.getByRole("link", { name: "مشاهده همه خدمات" }).click();
    await expect(page).toHaveURL(/\/services\/catalog/);
    await page.clock.fastForward(6000);
    await expect(dialog).toHaveCount(0);
    expect(errors).toEqual([]);
  });
});
