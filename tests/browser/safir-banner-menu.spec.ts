import {test,expect} from '@playwright/test';
test('safir banner, app CTA and exclusive header menus',async({page})=>{
 await page.route('**/api/customer/api/v1/hall/listings?**',r=>r.fulfill({json:{items:[],total:0}}));
 await page.goto('/');
 await expect(page.locator('.chareh-hero')).toBeVisible();
 await page.waitForLoadState('networkidle');
 await expect(page.locator('.chareh-hero-actions .chareh-primary')).toHaveAttribute('href','/app');
 await expect(page.locator('.chareh-safir-banner h2')).toHaveText('سفیر هستید؟');
 await expect(page.locator('.chareh-safir-banner a')).toHaveAttribute('href','/safir');
 expect(await page.locator('.chareh-safir-banner img').evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth>0)).toBeTruthy();
 if(page.viewportSize()!.width>800){
  const menu=page.locator('.chareh-reference-desktop');
  await menu.locator('summary').nth(0).click();
  await expect(menu.locator('details').nth(0)).toHaveAttribute('open','');
  await menu.locator('summary').nth(1).click();
  await expect(menu.locator('details').nth(0)).not.toHaveAttribute('open','');
  await expect(menu.locator('details[open]')).toHaveCount(1);
 }else{
  await page.getByRole('button',{name:'باز کردن منوی سایت',exact:true}).click();
  const menu=page.getByRole('dialog',{name:'منوی موبایل'});
  await menu.locator('summary').nth(0).click();
  await menu.locator('summary').nth(1).click();
  await expect(menu.locator('details[open]')).toHaveCount(1);
 }
});
