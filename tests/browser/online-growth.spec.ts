import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("khodrochare:welcome-seen:v2", "1"));
});

test("online landing has useful intake guide, canonical and matching FAQ schema", async ({ page }) => {
  await page.goto("/امداد-خودرو-آنلاین");
  await expect(page.locator("h1")).toContainText("امداد خودرو آنلاین");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /%D8%A7/);
  await expect(page.locator("#choose-service nav a")).toHaveCount(6);
  await expect(page.locator("#brief-result")).toHaveValue(/محل و جهت حرکت/);
  await page.getByRole("link", { name: "هزینه", exact: true }).click();
  await expect(page).toHaveURL(/#request-cost$/);
  const faqs = await page.locator('script[type="application/ld+json"]').evaluateAll(nodes => nodes.map(n => JSON.parse(n.textContent || "{}")).filter(n => n["@type"] === "FAQPage"));
  expect(faqs).toHaveLength(1);
  expect(faqs[0].mainEntity).toHaveLength(6);
});

test("header application links and the public web entry remain available",async({page})=>{
 await page.goto("/app");await page.getByRole("button",{name:"باز کردن منوی سایت"}).click();const nav=page.getByRole("dialog",{name:"صفحات اصلی سایت"});await expect(nav.locator('a[href="/app"]')).toBeVisible();await expect(nav.locator('a[href="/safir"]')).toBeVisible();await expect(page.locator('.super-app-primary')).toHaveAttribute("href","/panel");expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});

test("unverified copied reviews and rating schema are not published", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByText("۱۵ دقیقه‌ای رسیدند", { exact: false })).toHaveCount(0);
  const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(schemas.join(" ")).not.toContain('"aggregateRating"');
});
