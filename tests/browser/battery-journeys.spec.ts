import { test, expect } from '@playwright/test';
for(const path of ['/battery/online-request','/battery/buying-guide','/battery/repeated-discharge']){
 test(`battery journey renders and preserves service destination ${path}`,async({page})=>{
  await page.goto(path);
  await expect(page.locator('main h1')).toHaveCount(1);
  await expect(page.locator('[data-battery-journey]')).toBeVisible();
  await expect(page.getByRole('link',{name:'تماس برای خدمات باتری:',exact:false})).toHaveAttribute('href','tel:02182801043');
  const link=page.getByRole('link',{name:'درخواست آنلاین بررسی و تعویض',exact:true});
  const url=new URL((await link.getAttribute('href'))!,'https://khodrochare.ir');
  expect(url.pathname).toBe('/panel');expect(url.searchParams.get('next')).toBe('/panel/home?view=service&service=roadside');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://khodrochare.ir'+path);
 });
}
