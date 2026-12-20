import {test,expect} from '@playwright/test';
test('hero types, waits, erases and writes the second phrase',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.route('**/api/customer/api/v1/hall/listings?**',r=>r.fulfill({json:{items:[],total:0}}));
 await page.goto('/');
 const text=page.locator('.chareh-typewriter-visual>span').first();
 await expect(text).toHaveText('هزار مشکل، یک چاره؛ خودرو چاره',{timeout:10000});
 await expect(text).not.toContainText('خودرو چاره',{timeout:4000});
 await expect(text).toHaveText('همه خدمات خودروت رو یکجا و مطمئن بگیر',{timeout:10000});
 await expect(page.locator('.chareh-feature-art img')).toHaveAttribute('src',/slider-advisor/);
 await expect(page.locator('.chareh-feature-next svg path')).toHaveAttribute('d','m9 18 6-6-6-6');
});
