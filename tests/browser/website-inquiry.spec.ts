import {test,expect} from '@playwright/test';
test.beforeEach(async({page})=>{await page.route('**/api/website/me',r=>r.fulfill({status:401,json:{error:'ورود لازم است'}}));});
test('fines form is first, plate survives modal cancel and login round trip',async({page})=>{
 await page.goto('/vehicle-inquiries/traffic-fines');
 const form=page.locator('.website-service-card form');
 await expect(page.getByRole('heading',{level:1})).toHaveText('استعلام خلافی خودرو');
 await page.getByLabel('دو رقم پلاک',{exact:true}).fill('۱۲');await page.getByLabel('بخش میانی پلاک',{exact:true}).fill('۳۴۵');await page.getByLabel('کد ایران پلاک',{exact:true}).fill('۶۷');
 await page.getByLabel('شماره همراه مالک',{exact:true}).fill('09123456789');await page.getByLabel('کد ملی مالک',{exact:true}).fill('1234567891');
 await form.getByRole('button',{name:'ادامه و پرداخت هزینه استعلام'}).click();
 const dialog=page.getByRole('dialog',{name:'ذخیره سوابق استعلام'});await expect(dialog).toBeVisible();
 await dialog.getByRole('button',{name:'لغو',exact:true}).click();await expect(dialog).toHaveCount(0);
 await expect(page.getByLabel('دو رقم پلاک',{exact:true})).toHaveValue('12');
 await form.getByRole('button',{name:'ادامه و پرداخت هزینه استعلام'}).click();await dialog.getByRole('link',{name:'ورود یا ثبت‌نام'}).click();await expect(page).toHaveURL(/\/login\?next=/);
 await page.goto('/vehicle-inquiries/traffic-fines');await expect(page.getByLabel('دو رقم پلاک',{exact:true})).toHaveValue('12');await expect(page.getByLabel('بخش میانی پلاک',{exact:true})).toHaveValue('345');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
test('checkout errors never render a result or leave site',async({page})=>{
 await page.route('**/api/website/inquiries/checkout',r=>r.fulfill({status:503,json:{error:'سرویس آماده نیست'}}));
 await page.goto('/vehicle-inquiries/traffic-fines');
 await page.getByLabel('دو رقم پلاک',{exact:true}).fill('12');await page.getByLabel('بخش میانی پلاک',{exact:true}).fill('345');await page.getByLabel('کد ایران پلاک',{exact:true}).fill('67');await page.getByLabel('شماره همراه مالک',{exact:true}).fill('09123456789');await page.getByLabel('کد ملی مالک',{exact:true}).fill('1234567891');
 await page.getByRole('button',{name:'ادامه و پرداخت هزینه استعلام'}).click();await page.getByRole('button',{name:'ادامه بدون ورود'}).click();await expect(page.locator('.website-error[role=alert]')).toHaveText('سرویس آماده نیست');await expect(page.locator('.website-result')).toHaveCount(0);
});
test('guest account views do not expose private data',async({page})=>{
 await page.route('**/api/website/wallet',r=>r.fulfill({status:401,json:{error:'ورود لازم است'}}));await page.goto('/account/wallet');await expect(page.locator('.website-error[role=alert]')).toHaveText('ورود لازم است');await expect(page.getByRole('link',{name:'ورود به حساب',exact:true})).toBeVisible();
});
