import {test,expect} from '@playwright/test';
test('transparent map link, light magazine cards and edge-to-edge phone Safir image',async({page})=>{
 await page.route('**/api/customer/api/v1/hall/listings?**',r=>r.fulfill({json:{items:[],total:0}}));
 await page.goto('/');await expect(page.locator('.chareh-hero')).toBeVisible();await page.waitForLoadState('networkidle');
 const map=page.locator('.coverage-all-link');
 await expect(map).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
 await expect(map).toHaveCSS('box-shadow','none');
 const cards=page.locator('.magazine-slide-card');
 expect(await cards.count()).toBeGreaterThan(0);
 await expect(cards.first()).toHaveCSS('background-color','rgb(255, 255, 255)');
 await expect(cards.first()).toHaveCSS('background-image','none');
 await expect(cards.first().locator('h3')).toHaveCSS('color','rgb(36, 36, 36)');
 const art=page.locator('.chareh-safir-art img');
 await art.scrollIntoViewIfNeeded();
 if(page.viewportSize()!.width<=560){
  await expect.poll(()=>art.evaluate((e:HTMLImageElement)=>e.currentSrc)).toContain('safir-driver-mobile.webp');
  const rect=await art.boundingBox();
  expect(Math.abs(rect!.width-page.viewportSize()!.width)).toBeLessThan(2);
  expect(Math.abs(rect!.x)).toBeLessThan(1);
 }
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
