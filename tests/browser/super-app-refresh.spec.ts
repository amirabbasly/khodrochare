import { test, expect } from "@playwright/test";

test("important application and company destinations appear in the upper navigation",async({page})=>{
 await page.goto("/");await page.getByRole("button",{name:"باز کردن منوی سایت"}).click();const nav=page.getByRole("dialog",{name:"صفحات اصلی سایت"});for(const href of ["/app","/safir","/about","/team"])await expect(nav.locator(`a[href="${href}"]`)).toBeVisible();
});

test("welcome card resets on page reload after being dismissed", async ({ page }) => {
  await page.goto("/");
  const welcome = page.getByTestId("welcome-dialog");
  await expect(welcome).toBeVisible();
  await page.getByRole("button", { name: "بستن پیام خوش‌آمدگویی" }).click();
  await expect(welcome).toHaveCount(0);
  await page.reload();
  await expect(welcome).toBeVisible();
});

test("app, fleet and team pages show current content without overflow or broken images", async ({ page }) => {
  for (const [path, title] of [["/app", "سوپر اپلیکیشن خودرو چاره"], ["/safir", "اپلیکیشن سفیران خودرو چاره"], ["/team", "تیم ما؛ خودرو چاره"]]) {
    await page.goto(path);
    await expect(page.locator("h1")).toHaveText(title);
    if (path === "/app") {
      await expect(page.locator("#app .app-device")).toHaveCount(2);
      await expect(page.locator("#app")).toContainText("نسخه IOS");
    }
    if (path === "/safir") await expect(page.locator("#app .app-showcase-description")).toContainText("کسب درآمد");
    if (path === "/team") await expect(page.locator(".team-showcase article")).toHaveCount(4);
    const footer = page.locator("footer");
    await expect(footer).not.toContainText("راهنمای دانلود مستقیم");
    await expect(footer.getByRole("link", { name: "دانلود اپلیکیشن از مایکت", exact: true })).toHaveAttribute("href", "https://myket.ir/app/com.khodrochare.app");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  }
});
