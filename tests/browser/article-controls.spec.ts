import { test, expect } from "@playwright/test";

test.beforeEach(async ({page}) => {
  await page.addInitScript(() => sessionStorage.setItem("khodrochare:welcome-seen:v2", "1"));
});

test("home keeps the old request panel removed while magazine bullets navigate", async ({page}) => {
  await page.goto("/");
  await expect(page.getByTestId("home-request-card")).toHaveCount(0);
  await expect(page.getByTestId("service-categories").getByRole("link")).toHaveCount(8);
  const magazine = page.getByTestId("home-latest-articles");
  await magazine.getByRole("button", {name:"صفحه 2 مقالات", exact:true}).click();
  await expect(magazine.getByRole("button", {name:"صفحه 2 مقالات", exact:true})).toHaveAttribute("aria-current","page");
  await magazine.getByRole("button", {name:"مقالات قبلی"}).click();
  await expect(magazine.getByRole("button", {name:"صفحه 1 مقالات", exact:true})).toHaveAttribute("aria-current","page");
});

test("archive keeps featured images but latest guides are text-only with pagination", async ({page}) => {
  await page.goto("/blog");
  const pages = page.getByTestId("article-pagination");
  await expect(pages.locator("img")).toHaveCount(0);
  await expect(page.locator("main img").first()).toBeVisible();
  const firstTitle = await pages.locator('div:not([hidden]) > article h3').first().textContent();
  const nav = page.getByRole("navigation", {name:"صفحه‌بندی تازه‌ترین راهنماها"});
  await expect(nav.getByRole("button", {name:"قبلی Prev"})).toBeDisabled();
  await nav.getByRole("button", {name:"بعدی Next"}).click();
  await expect(nav.getByRole("button", {name:"صفحه 2 راهنماها",exact:true})).toHaveAttribute("aria-current","page");
  expect(await pages.locator('div:not([hidden]) > article h3').first().textContent()).not.toBe(firstTitle);
  await nav.getByRole("button", {name:"صفحه 1 راهنماها",exact:true}).click();
  await expect(nav.getByRole("button", {name:"قبلی Prev"})).toBeDisabled();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
});

test("home hero and service cards use the forest-and-gold neo style", async ({page}, info) => {
  await page.goto("/");
  await expect(page.locator("#top h1")).toHaveCSS("color", "rgb(23, 63, 53)");
  await expect(page.locator("#top h1 strong")).toHaveCSS("color", "rgb(168, 141, 85)");
  const firstCard = page.getByTestId("service-categories").getByRole("link").first();
  await expect(firstCard).not.toHaveCSS("border-radius", "0px");
  await expect(firstCard.locator("img")).toHaveAttribute("src", /service-icons/);
  if (info.project.name === "desktop") {
    await expect(page.locator(".mega-primary-nav")).toHaveCSS("display", "flex");
  } else {
    await expect(page.locator(".mega-primary-nav")).toHaveCSS("display", "none");
    await expect(page.locator(".mobile-bottom-nav a")).toHaveCount(5);
  }
});
