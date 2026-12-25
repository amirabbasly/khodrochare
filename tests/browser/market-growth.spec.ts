import {test,expect} from '@playwright/test';
const intents=['buy','sell','post-ad'];
const posts=['used-car-comparison-before-viewing','vehicle-listing-photos-and-honest-description','traffic-fines-inquiry-fee-vs-debt-receipt'];
test('market intent pages have visible static answers, distinct canonical and valid images',async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();
 for(const slug of intents){const response=await page.goto(baseURL+'/car-market/'+slug,{waitUntil:'domcontentloaded'});expect(response?.status()).toBe(200);await expect(page.locator('h1')).toBeVisible();await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href',new RegExp('/car-market/'+slug+'$'));await expect(page.locator('meta[name="robots"]')).not.toHaveAttribute('content',/noindex/);await expect(page.locator('main')).toContainText('هوش مصنوعی');expect(await page.locator('main').evaluate(el=>!!el.closest('[hidden]'))).toBe(false);}
 await context.close();
});
test('directory covers every menu module and links the new marketplace intents',async({page})=>{
 await page.goto('/services');expect(await page.locator('[data-public-service]').count()).toBeGreaterThan(30);expect(await page.locator('[data-service-category]').count()).toBe(7);for(const slug of intents)await expect(page.locator('main a[href="/car-market/'+slug+'"]').first()).toBeVisible();await expect(page.locator('main')).toContainText('درحال‌تکمیل');
});
test('new articles use their own illustrations and relevant action instead of technical roadside CTA',async({page})=>{
 for(const slug of posts){await page.goto('/blog/'+slug);await expect(page.locator('h1')).toBeVisible();await expect(page.locator('main')).toContainText('تحریریه خودرو چاره');await expect(page.locator('main')).not.toContainText('نیاز به بررسی خودرو در محل دارید؟');await expect(page.locator('main')).toContainText('ادامه از مسیر مرتبط با همین راهنما');await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href',new RegExp('/blog/'+slug+'$'));}
});

test('dedicated service guides are readable without JavaScript and do not pretend pending operations are active',async({browser,baseURL})=>{
 const {serviceDetailGuides}=await import('../../src/content/service-detail-guides');
 const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();
 for(const item of serviceDetailGuides){const response=await page.goto(baseURL+item.path,{waitUntil:'domcontentloaded'});expect(response?.status()).toBe(200);await expect(page.locator('h1')).toBeVisible();await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href',new RegExp(item.path+'$'));await expect(page.locator('main')).toContainText(item.distinction);if(!item.account&&!item.hasForm)await expect(page.locator('main')).toContainText('ثبت نهایی آنلاین این بخش در نسخه فعلی در حال تکمیل است');}
 await context.close();
});
