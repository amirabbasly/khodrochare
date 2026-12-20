import { test, expect } from '@playwright/test';

test('home reference layout, navigation and grid',async({page})=>{
 await page.goto('/');
 await expect(page.locator('.chareh-hero')).toBeVisible();
 await page.waitForLoadState('networkidle');
 await expect(page.locator('h1')).toHaveCount(1);
 await expect(page.locator('h1')).toContainText('هزار مشکل، یک چاره؛ خودرو چاره');
 const columns=await page.locator('.chareh-shortcuts').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);
 expect(columns).toBe((page.viewportSize()?.width??1200)<=800?4:6);
 await expect(page.locator('.chareh-reference-header')).toBeVisible();
 await expect(page.locator('.chareh-reference-header')).not.toContainText('خدمات امدادی');
 await expect(page.locator('.chareh-reference-header')).not.toContainText('خدمات خودرو چاره');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});

test('published car cards and search use public hall endpoint (mocked API)',async({page})=>{
 const urls:string[]=[];
 await page.route('**/api/customer/api/v1/hall/listings?**',async route=>{
  urls.push(route.request().url());
  await route.fulfill({json:{items:[{id:'ui-test-car',status:'PUBLISHED',make:'خودروی آزمایشی',model:'مدل تست',trim:'',city:'تهران',year:1402,mileage:10000,priceToman:900000000,photos:[]}],total:1}});
 });
 await page.goto('/');
 await expect(page.locator('.chareh-hero')).toBeVisible();
 await page.waitForLoadState('networkidle');
 await expect(page.locator('.chareh-car-card')).toHaveCount(1);
 await expect(page.locator('.chareh-car-card')).toHaveAttribute('href','/panel/hall/listing/ui-test-car');
 const close=page.getByRole('button',{name:'بستن پیام خوش‌آمدگویی'});
 if(await close.isVisible())await close.click();
 await page.getByLabel('جست‌وجوی خودرو',{exact:true}).fill('تهران');
 await page.locator('.chareh-car-search button').click();
 await expect.poll(()=>urls.some(url=>decodeURIComponent(url).includes('q=تهران'))).toBeTruthy();
});
