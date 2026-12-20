import { test, expect } from '@playwright/test';

test('home service categories filter the cards and keyboard navigation works', async ({ page }) => {
 await page.goto('/');
 const selector=page.getByRole('region',{name:'انتخاب خدمات خودرو چاره'});
 await expect(page.locator('h1')).toHaveCount(1);
 const groups=[['همه خدمات',15],['امداد خودرو',4],['استعلام خلافی',3],['تالار خودرو',3],['لوازم یدکی',2],['واردات',1],['بیمه',2]] as const;
 for(const [name,count] of groups){
  const tab=selector.getByRole('tab',{name,exact:true});await tab.click();await expect(tab).toHaveAttribute('aria-selected','true');
  await expect(selector.locator('.chareh-shortcut')).toHaveCount(count);
 }
 const tabTops=await selector.getByRole('tab').evaluateAll(tabs=>tabs.map(tab=>Math.round(tab.getBoundingClientRect().top)));
 expect(new Set(tabTops).size).toBe(1);
 await selector.getByRole('tab',{name:'بیمه',exact:true}).press('Home');
 await expect(selector.getByRole('tab',{name:'همه خدمات',exact:true})).toBeFocused();
 await expect(selector.locator('.chareh-shortcut')).toHaveCount(15);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 const close=page.getByRole('button',{name:'بستن پیام خوش‌آمدگویی'});
 if(await close.isVisible()) await close.click();
 await page.getByRole('button',{name:'باز کردن پشتیبانی هوشمند'}).click();
 await expect(page.getByRole('textbox',{name:'پیام شما',exact:true})).toBeVisible();
});
