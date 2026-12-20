import { test, expect } from '@playwright/test';

test('service tabs fit without scrolling; phone, slider and shared fixed header', async ({ page }) => {
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.route('**/api/customer/api/v1/hall/listings?**', r => r.fulfill({json:{items:[],total:0}}));
 await page.goto('/');
 await expect(page.locator('.chareh-hero')).toBeVisible();
 await page.waitForLoadState('networkidle');
 const tabs=page.locator('.chareh-pills');
 await expect(tabs.getByRole('tab')).toHaveCount(7);
 const fit=await tabs.evaluate(el=>({width:el.clientWidth,scroll:el.scrollWidth,children:[...el.children].map(x=>({width:x.clientWidth,scroll:x.scrollWidth,y:x.getBoundingClientRect().y})),center:el.getBoundingClientRect().x+el.getBoundingClientRect().width/2}));
 expect(fit.scroll).toBeLessThanOrEqual(fit.width+1);
 expect(fit.children.every(x=>x.scroll<=x.width+1)).toBeTruthy();
 expect(new Set(fit.children.map(x=>x.y)).size).toBe(1);
 expect(Math.abs(fit.center-page.viewportSize()!.width/2)).toBeLessThan(2);
 await expect(page.locator('.chareh-hero-phone')).toHaveAttribute('href','tel:02182801043');
 const slider=page.locator('.chareh-feature-slider');
 await slider.scrollIntoViewIfNeeded();
 await slider.getByRole('button',{name:'اسلاید بعدی',exact:true}).click();
 await expect(slider.getByRole('heading')).toHaveText('خودروی تمیز، در محل شما');
 await expect(slider.getByRole('link')).toHaveAttribute('href','/services/mobile-carwash');
 expect(await page.locator('.chareh-reference-header').evaluate(e=>e.getBoundingClientRect().top)).toBe(0);
 await page.goto('/about');
 await expect(page.locator('.chareh-reference-header')).toBeVisible();
 await page.evaluate(()=>scrollTo(0,800));
 expect(await page.locator('.chareh-reference-header').evaluate(e=>e.getBoundingClientRect().top)).toBe(0);
});
