import {test,expect} from '@playwright/test';
test('neutral surfaces, logo orange accents and clearly ruled comparison columns',async({page})=>{
 await page.route('**/api/customer/api/v1/hall/listings?**',r=>r.fulfill({json:{items:[],total:0}}));
 await page.goto('/');await expect(page.locator('.chareh-hero')).toBeVisible();await page.waitForLoadState('networkidle');
 await expect(page.locator('.chareh-primary')).toHaveCSS('background-color','rgb(255, 122, 0)');
 await expect(page.locator('.chareh-feature-copy h2')).toHaveCSS('color','rgb(32, 32, 32)');
 const table=page.locator('.comparison-reference');
 await table.scrollIntoViewIfNeeded();
 await expect(table).toHaveCSS('border-collapse','collapse');
 const row=table.locator('tbody tr').first();
 await expect(row.locator('th')).toHaveCSS('background-color','rgb(255, 241, 223)');
 await expect(row.locator('td').nth(0)).toHaveCSS('background-color','rgb(255, 255, 255)');
 await expect(row.locator('td').nth(1)).toHaveCSS('background-color','rgb(237, 237, 237)');
 for(const cell of await row.locator('th,td').all()){
  await expect(cell).toHaveCSS('border-bottom-width','1px');
  await expect(cell).toHaveCSS('border-bottom-color','rgb(163, 163, 163)');
 }
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
