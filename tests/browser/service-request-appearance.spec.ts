import {test,expect} from '@playwright/test';

test.beforeEach(async({page})=>{await page.addLocatorHandler(page.locator('.web-service-notice[open]'),async()=>{const d=page.locator('.web-service-notice');const choice=d.getByRole('button',{name:'کارشناسی خودرو با گارانتی خودرو چاره',exact:true});if(await choice.count())await choice.click();else await d.getByRole('button',{name:'فهمیدم',exact:true}).click();});await page.route('**/api/website/me',route=>route.fulfill({status:401,json:{error:'ورود لازم است'}}));});

test('service request uses app-style illustrated header, icon fields and responsive request grid',async({page},info)=>{
 await page.goto('/online/roadside-assistance');
 await expect(page.locator('.web-form-page-heading .web-service-icon')).toBeVisible();
 await expect(page.locator('.web-request-intro')).toContainText('خودرو و مشکل را مشخص کن');
 await expect(page.locator('.web-request-steps')).toHaveCount(0);
 await expect(page.locator('.web-plate input')).toHaveCount(3);
 for(const [i,input] of (await page.locator('.web-plate input').all()).entries()){await expect(input).toHaveAttribute('placeholder',['۱۲','۳۴۵','۶۷'][i]);await expect(input).toHaveValue('');}

 await expect(page.locator('.web-request-fields label').filter({has:page.locator('.web-service-icon')}).first()).toBeVisible();
 await expect.poll(()=>page.locator('.web-request-grid').evaluate(root=>{const fields=root.querySelector('.web-request-fields')!.getBoundingClientRect(),location=root.querySelector('.web-request-location')!.getBoundingClientRect();return Math.abs(fields.x-location.x)<5&&location.bottom<=fields.top;})).toBeTruthy();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.screenshot({path:`coverage/website-services/request-${info.project.name}.png`,fullPage:true});
});

test('Iran plate renders a real flag asset, preserves digits and never uses platform emoji',async({page})=>{
 await page.goto('/vehicle-inquiries/traffic-fines');
 const plate=page.locator('.web-plate'),flag=plate.getByRole('img',{name:'پرچم ایران'});
 await expect(flag).toBeVisible();await expect(flag).toHaveAttribute('src','/images/website/iran-flag.svg');
 expect(await flag.evaluate(e=>(e as HTMLImageElement).complete&&(e as HTMLImageElement).naturalWidth>0)).toBeTruthy();
 expect(await plate.innerText()).not.toContain('🇮🇷');
 await plate.getByLabel('دو رقم پلاک',{exact:true}).fill('۱۲');await plate.getByLabel('بخش میانی پلاک',{exact:true}).fill('۳۴۵');
 await expect(plate.getByLabel('دو رقم پلاک',{exact:true})).toHaveValue('12');await expect(plate.getByLabel('بخش میانی پلاک',{exact:true})).toHaveValue('345');
 await expect(plate.getByRole('combobox',{name:'حرف پلاک'})).toBeVisible();
});

test('request screen and Iranian plate fit a 320px phone',async({page})=>{
 await page.setViewportSize({width:320,height:800});await page.goto('/online/roadside-assistance');
 await expect(page.getByRole('img',{name:'پرچم ایران'})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 const plate=await page.locator('.web-plate>div').boundingBox();expect(plate?.width).toBeLessThanOrEqual(272);
});
