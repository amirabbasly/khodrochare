import {test,expect} from '@playwright/test';
test.beforeEach(async({page})=>{await page.addLocatorHandler(page.getByRole('button',{name:'بستن پیام خوش‌آمدگویی',exact:true}),async()=>page.getByRole('button',{name:'بستن پیام خوش‌آمدگویی',exact:true}).click());});
test('Tehran pillar retains identity, phone and canonical while exposing direct request links',async({page,request})=>{
 const response=await request.get('/'+encodeURIComponent('تهران'));expect(response.status()).toBe(200);const html=await response.text();expect(html).toContain('درخواست امداد خودرو تهران؛ از انتخاب خدمت تا ثبت اطلاعات');
 await page.goto('/تهران');await expect(page.locator('h1')).toHaveCount(1);await expect(page.locator('h1')).toContainText('امداد خودرو تهران');await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://khodrochare.ir/'+encodeURIComponent('تهران'));const block=page.locator('[data-tehran-actions=hub]').first();await expect(block.getByRole('link',{name:'ثبت درخواست امداد در تهران',exact:true})).toHaveAttribute('href','/online/roadside-assistance');await expect(page.locator('a[href="tel:02182801043"]').first()).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
test('Tehran service pages have service-specific server-rendered copy and correct transactional targets',async({page})=>{
 for(const [slug,service,target] of [['مکانیک-سیار','mobile-mechanic','mobile-mechanic'],['یدک-کش','tow-truck','tow-truck'],['خودروبر','flatbed-carrier','flatbed-carrier'],['باتری-خودرو','battery-replacement','battery-replacement'],['امداد-خودرو','roadside-assistance','roadside-assistance'],['پنچرگیری-سیار','flat-tire','flat-tire'],['دیاگ-سیار','mobile-diagnostics','mobile-diagnostics'],['کارواش-سیار','mobile-carwash','mobile-carwash'],['سوخت-رسانی-اضطراری','fuel-delivery','fuel-delivery']]){
  await page.goto('/تهران/'+slug);const block=page.locator('[data-tehran-actions="'+service+'"]');await expect(block).toHaveCount(1);await expect(block.locator('li')).toHaveCount(2);await expect(block.locator('a[href="/online/'+target+'"]').first()).toBeVisible();await expect(page.locator('h1')).toHaveCount(1);
 }
});
test('regional action block is limited to Tehran and does not leak into home or Karaj',async({page})=>{
 await page.goto('/تهران/غرب-تهران');await expect(page.locator('[data-tehran-actions]')).toHaveCount(1);
 for(const path of ['/','/کرج','/services/mobile-mechanic']){await page.goto(path);await expect(page.locator('[data-tehran-actions]')).toHaveCount(0);}
});
test('district pages have one canonical per district, unique access guidance and sitemap discovery',async({page,request})=>{
 const sitemap=await (await request.get('/sitemap.xml')).text();
 for(const [id,word,landmark] of [['1','یک','در تجریش، محل ملاقات'],['2','دو','شهرک غرب؛ ورودی خدماتی']]){
  const path='/تهران/districts/'+id;const result=await request.get('/'+encodeURIComponent('تهران')+'/districts/'+id);expect(result.status()).toBe(200);const html=await result.text();expect(html).toContain('منطقه '+word);expect(sitemap).toContain('/districts/'+id);
  await page.goto(path);await expect(page.locator('h1')).toHaveCount(1);await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://khodrochare.ir/'+encodeURIComponent('تهران')+'/districts/'+id);await expect(page.getByRole('heading',{name:new RegExp(landmark)})).toBeVisible();await expect(page.locator('a[href="/online/roadside-assistance"]').first()).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 }
 await page.goto('/تهران');await expect(page.locator('a[href="/تهران/districts/1"]').first()).toBeVisible();
});
