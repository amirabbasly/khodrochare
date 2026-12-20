import {test,expect} from '@playwright/test';
test('feature carousel removed; desktop Safir text overlays empty image area',async({page})=>{
 await page.route('**/api/customer/api/v1/hall/listings?**',r=>r.fulfill({json:{items:[],total:0}}));
 await page.goto('/');await expect(page.locator('.chareh-hero')).toBeVisible();await page.waitForLoadState('networkidle');
 await expect(page.locator('.chareh-feature-slider')).toHaveCount(0);
 await expect(page.getByRole('heading',{name:'خودرو چاره همراه شماست',exact:true})).toHaveCount(0);
 const banner=page.locator('.chareh-safir-banner'),art=banner.locator('img'),copy=banner.locator('.chareh-safir-copy');
 await banner.scrollIntoViewIfNeeded();
 const width=page.viewportSize()!.width;
 if(width>800){
  const img=await art.boundingBox(),text=await copy.boundingBox(),box=await banner.boundingBox();
  expect(Math.abs(box!.width-width)).toBeLessThan(2);
  expect(text!.y).toBeGreaterThanOrEqual(img!.y);
  expect(text!.y+text!.height).toBeLessThanOrEqual(img!.y+img!.height);
  expect(text!.x+text!.width).toBeLessThan(img!.x+img!.width*.36);
  await expect(copy).toHaveCSS('position','absolute');
 }
 await expect(banner.getByRole('link')).toHaveAttribute('href','/safir');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
