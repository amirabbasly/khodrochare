import { test, expect } from "@playwright/test";

test("mobile shortcuts and public service categories remain accessible",async({page})=>{
 await page.setViewportSize({width:360,height:800});await page.goto("/");const dock=page.locator(".mobile-bottom-nav");await expect(dock.locator("a")).toHaveCount(5);await expect(dock.getByRole("link",{name:"مشاهده اپلیکیشن خودرو چاره"})).toHaveAttribute("href","/app");await expect(dock.getByRole("link",{name:"خانه"})).toHaveAttribute("href","/");
 const trigger=page.locator(".mega-services-trigger");await trigger.click();await expect(trigger).toHaveAttribute("aria-expanded","true");await page.locator("#service-tab-maintenance").click();await expect(page.locator('.mega-service-title[href="/services/mobile-carwash"]')).toBeVisible();await page.keyboard.press("Escape");await expect(trigger).toHaveAttribute("aria-expanded","false");expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});

test("upper important-page links and the parts category stay available",async({page})=>{
 await page.setViewportSize({width:1366,height:900});await page.goto("/");await page.getByRole("button",{name:"باز کردن منوی سایت"}).click();const nav=page.getByRole("dialog",{name:"صفحات اصلی سایت"});for(const href of ["/app","/safir","/imports","/about"])await expect(nav.locator(`a[href="${href}"]`)).toBeVisible();await nav.getByRole("button",{name:"بستن منو"}).click();await page.locator(".mega-services-trigger").click();await page.locator("#service-tab-parts").click();await expect(page.locator('.mega-service-title[href="/store"]')).toBeVisible();
});
