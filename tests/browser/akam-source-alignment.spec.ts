import { test, expect } from '@playwright/test';

test.beforeEach(async ({page})=>{
 // Isolate layout assertions from the availability of the production API.
 await page.route('**/api/customer/api/v1/hall/listings?**',route=>route.fulfill({json:{items:[],total:0}}));
});

test('reference dimensions, responsive grid and inline vector icons',async({page})=>{
 await page.goto('/');
 await expect(page.locator('.chareh-hero')).toBeVisible();
 await page.waitForLoadState('networkidle');
 const width=page.viewportSize()!.width;
 const mobile=width<=560;
 await expect(page.locator('h1')).toHaveCount(1);
 const hero=await page.locator('.chareh-hero').boundingBox();
 if(width>800)expect(hero!.height).toBe(515);
 else if(!mobile)expect(hero!.height).toBe(440);
 else expect(hero!.height).toBeGreaterThanOrEqual(390);
 const metrics=await page.locator('.chareh-shortcuts').evaluate(el=>{
  const card=el.querySelector('.chareh-shortcut')!,icon=card.querySelector('.chareh-shortcut-icon')!;
  return{columns:getComputedStyle(el).gridTemplateColumns.split(' ').length,gap:getComputedStyle(el).gap,iconWidth:icon.getBoundingClientRect().width,iconHeight:icon.getBoundingClientRect().height,radius:getComputedStyle(card).borderRadius};
 });
 expect(metrics.columns).toBe(width<=800?4:6);
 expect(metrics.gap).toBe(mobile?'7px':'14px');
 expect(metrics.iconWidth).toBe(mobile?34:48);
 expect(metrics.iconHeight).toBe(mobile?34:48);
 expect(metrics.radius).toBe(mobile?'13px':'16px');
 await expect(page.locator('.chareh-shortcut-icon svg')).toHaveCount(15);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.getByRole('tab',{name:'استعلام خلافی',exact:true}).click();
 await expect(page.locator('.chareh-shortcut')).toHaveCount(3);
});

test('mobile drawer opens from bottom menu, traps focus and restores scrolling',async({page})=>{
 test.skip(page.viewportSize()!.width>560,'Reference bottom navigation is phone-only.');
 await page.goto('/');
 await expect(page.locator('.chareh-hero')).toBeVisible();
 await page.waitForLoadState('networkidle');
 const closeInstall=page.getByRole('button',{name:'بستن پیام خوش‌آمدگویی'});
 if(await closeInstall.isVisible())await closeInstall.click();
 await page.getByRole('button',{name:'باز کردن منوی سایت از نوار پایین'}).click();
 const dialog=page.getByRole('dialog',{name:'منوی موبایل'});
 await expect(dialog).toBeVisible();
 await expect(page.getByRole('button',{name:'بستن منوی سایت',exact:true})).toBeFocused();
 // The brand link precedes the close button; wrap from that first focusable element.
 await page.keyboard.press('Shift+Tab');
 await page.keyboard.press('Shift+Tab');
 await expect(dialog.getByRole('link',{name:'ورود و ثبت درخواست'})).toBeFocused();
 expect(await page.evaluate(()=>document.body.style.overflow)).toBe('hidden');
 await page.keyboard.press('Escape');
 await expect(dialog).toHaveCount(0);
 expect(await page.evaluate(()=>document.body.style.overflow)).not.toBe('hidden');
});
