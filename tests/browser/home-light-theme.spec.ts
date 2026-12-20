import {test,expect} from '@playwright/test';
test('light surfaces and complete salmon carousel',async({page})=>{
 await page.route('**/api/customer/api/v1/hall/listings?**',r=>r.fulfill({json:{items:[],total:0}}));
 await page.goto('/');
 await expect(page.locator('.chareh-hero')).toBeVisible();
 await page.waitForLoadState('networkidle');
 await expect(page.locator('.chareh-feature-art img')).toHaveAttribute('src',/slider-advisor-light/);
 await expect(page.locator('.coverage-map-geography>img')).toHaveAttribute('src','/images/coverage-iran-provinces-light.svg');
 for(const selector of ['.coverage-explorer','.assistance-comparison','.home-feedback','.trust-showcase','.app-showcase-panel','.contact-rescue-banner']){
  const bg=await page.locator(selector).evaluate(e=>getComputedStyle(e).backgroundImage);
  expect(bg).toContain('255');
 }
 await page.locator('.chareh-feature-slider').scrollIntoViewIfNeeded();
 await page.getByRole('button',{name:'اسلاید بعدی',exact:true}).click();
 await expect(page.locator('.chareh-feature-copy h2')).toHaveText('خودروی تمیز، در محل شما');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
test('same bottom navigation and menu on public pages',async({page})=>{
 test.skip(page.viewportSize()!.width>800,'mobile/tablet navigation');
 let previous:string[]=[];
 for(const route of ['/','/about','/store','/car-market']){
  await page.goto(route);await page.waitForLoadState('networkidle');
  const nav=page.getByRole('navigation',{name:'ناوبری پایین موبایل'});
  await expect(nav).toBeVisible();await expect(nav.locator('img')).toHaveCount(5);
  const links=await nav.locator('a').evaluateAll(es=>es.map(e=>e.getAttribute('href')!));
  if(previous.length)expect(links).toEqual(previous);previous=links;
  await nav.getByRole('button').click();
  await expect(page.getByRole('dialog',{name:'منوی موبایل'})).toBeVisible();
  await page.keyboard.press('Escape');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 }
});
