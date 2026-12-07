import {test,expect} from "@playwright/test";
test.beforeEach(async({page})=>{await page.addInitScript(()=>sessionStorage.setItem("khodrochare:welcome-seen:v2","1"));});
test("marketplace guide remains public through the trade category",async({page})=>{
 await page.goto("/");await page.locator(".mega-services-trigger").click();await page.locator("#service-tab-trade").click();await page.locator('.mega-service-title[href="/car-market"]').first().click();
 await expect(page).toHaveURL(/car-market/);await expect(page.locator("h1")).toHaveCount(1);await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content",/^index, follow/);await expect(page.locator("#vehicle-service-mega")).toHaveAttribute("aria-hidden","true");
});
