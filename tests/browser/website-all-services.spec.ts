import {test,expect} from '@playwright/test';
import {websiteServiceEntries} from '../../src/content/website-services';
import {serviceRequestKind} from '../../src/lib/website/service-catalog';
test.beforeEach(async({page})=>{
 await page.addLocatorHandler(page.getByRole('button',{name:'بستن پیام خوش‌آمدگویی',exact:true}),async()=>{await page.getByRole('button',{name:'بستن پیام خوش‌آمدگویی',exact:true}).click();});
 await page.route('**/api/website/me',r=>r.fulfill({status:401,json:{error:'ورود لازم است'}}));
 await page.route('https://tile.openstreetmap.org/**',r=>r.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="256" height="256" fill="#e8efe6"/></svg>'}));
});
test('every service catalog page opens independently and request variants share the app flow',async({page})=>{
 test.setTimeout(150000);
 for(const entry of websiteServiceEntries){
  await test.step(entry.slug,async()=>{
   const response=await page.goto('/online/'+entry.slug);expect(response?.status()).toBe(200);
   await expect(page.locator('h1').first()).toBeVisible();
   const kind=serviceRequestKind(entry.slug);
   if(kind){
    const dialog=page.locator('.web-service-notice[open]');await expect(dialog).toBeVisible();const bounds=(await dialog.boundingBox())!,viewport=page.viewportSize()!;expect(Math.abs(bounds.x+bounds.width/2-viewport.width/2)).toBeLessThan(3);expect(Math.abs(bounds.y+bounds.height/2-viewport.height/2)).toBeLessThan(3);expect(await dialog.evaluate(e=>getComputedStyle(e).textAlign)).toBe('center');
    if(kind==='inspection'){await expect(dialog.getByRole('button',{name:/کارشناسی رایگان/})).toBeDisabled();await dialog.getByRole('button',{name:'کارشناسی خودرو با گارانتی خودرو چاره',exact:true}).click();}
    else {if(kind==='maintenance')await expect(dialog).toContainText('اجرت تعویض رایگان است');await dialog.getByRole('button',{name:'فهمیدم',exact:true}).click();}
    const loc=await page.locator('.web-request-location').boundingBox(),fields=await page.locator('.web-request-fields').boundingBox();expect(loc!.y+loc!.height).toBeLessThanOrEqual(fields!.y);
    await expect(page.getByRole('button',{name:'ثبت درخواست خدمت',exact:true})).toBeVisible();
    if(kind==='maintenance')await expect(page.getByRole('combobox',{name:'اندازه خودرو',exact:true})).toHaveCount(0);
    if(kind==='carwash'||kind==='inspection')await expect(page.getByRole('combobox',{name:'اندازه خودرو',exact:true})).toBeVisible();
    if(kind==='towing')await expect(page.getByRole('combobox',{name:'خودروی شما',exact:true})).toBeVisible();
    else await expect(page.locator('textarea')).toHaveAttribute('maxlength','2000');
   }
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),entry.slug).toBeTruthy();
   const darkSurfaces=await page.locator('main').evaluate(root=>Array.from(root.querySelectorAll<HTMLElement>('section,article,aside,.website-service-card,.landing-glass,[class*="bg-"]')).filter(e=>{if(!e.getClientRects().length||e.closest('.leaflet-container')||e.closest('.web-plate-band'))return false;const rgb=getComputedStyle(e).backgroundColor.match(/[\d.]+/g)?.map(Number);return rgb&&rgb.length>=3&&(rgb[3]??1)>.5&&Math.max(...rgb.slice(0,3))<120;}).map(e=>e.className));expect(darkSurfaces,entry.slug).toEqual([]);
   await expect(page.locator('.website-services a[href="/app"]')).toHaveCount(0);
  });
 }
});
test('onsite choices match app exclusivity and use server reservation fee without inventing a tariff',async({page})=>{
 await page.route('**/api/website/me',r=>r.fulfill({json:{id:'test-member'}}));
 await page.route('**/api/website/services/onsite',r=>r.fulfill({json:{version:'server-test',city:'تهران',checkedAt:'2026-10-17',services:{MOBILE_CARWASH:[{code:'FULL',name:'کامل'},{code:'EXTERIOR',name:'بیرون'},{code:'INTERIOR',name:'داخل'},{code:'WAX',name:'واکس'}]}}}));
 await page.route('**/api/website/services/entry-fees',r=>r.fulfill({json:{enabled:true,items:[]}}));
 await page.goto('/online/mobile-carwash');await page.getByRole('button',{name:'فهمیدم',exact:true}).click();
 await expect(page.getByRole('checkbox',{name:'کامل',exact:true})).toBeChecked();await page.getByRole('checkbox',{name:'بیرون',exact:true}).check();await expect(page.getByRole('checkbox',{name:'کامل',exact:true})).not.toBeChecked();await page.getByRole('checkbox',{name:'واکس',exact:true}).check();await page.getByRole('checkbox',{name:'داخل',exact:true}).check();await expect(page.getByRole('checkbox',{name:'بیرون',exact:true})).not.toBeChecked();await expect(page.getByRole('checkbox',{name:'واکس',exact:true})).toBeChecked();
 await expect(page.getByRole('button',{name:'ثبت درخواست خدمت',exact:true})).toBeDisabled();await expect(page.getByText('مبلغ ورودی این خدمت هنوز توسط مدیر تعیین نشده است.',{exact:true})).toBeVisible();
});
test('towing vehicle search supports keyboard selection and clears stale model on edit',async({page})=>{
 await page.route('**/api/website/vehicle-models?*',r=>r.fulfill({json:[{id:'model-test',name:'پژو ۲۰۶',group:{title:'سواری'}}]}));
 await page.goto('/online/vehicle-transport');await page.getByRole('button',{name:'فهمیدم',exact:true}).click();const input=page.getByRole('combobox',{name:'خودروی شما',exact:true});await input.fill('پژو');await expect(page.getByRole('option',{name:'پژو ۲۰۶ · سواری',exact:true})).toBeVisible();await input.press('ArrowDown');await input.press('Enter');await expect(input).toHaveValue('پژو ۲۰۶');await expect(input).toHaveAttribute('aria-expanded','false');await input.fill('سمند');await expect(page.getByRole('option',{name:'پژو ۲۰۶ · سواری',exact:true})).toBeVisible();
});
