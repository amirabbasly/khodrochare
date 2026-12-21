import {test,expect,type Page} from '@playwright/test';
const tile='<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="256" height="256" fill="#e8efe6"/><path d="M0 70H256M70 0V256" stroke="#fff" stroke-width="12"/><text x="15" y="35" fill="#234">TEST TILE</text></svg>';
async function tiles(page:Page,fail=false){for(const pattern of ['https://tile.openstreetmap.org/**','https://tile.openstreetmap.de/**','https://tile.openstreetmap.fr/**'])await page.route(pattern,r=>fail?r.abort():r.fulfill({contentType:'image/svg+xml',body:tile}));}
test.beforeEach(async({page})=>{await page.addLocatorHandler(page.locator('.web-service-notice[open]'),async()=>{const d=page.locator('.web-service-notice');const choice=d.getByRole('button',{name:'کارشناسی خودرو با گارانتی خودرو چاره',exact:true});if(await choice.count())await choice.click();else await d.getByRole('button',{name:'فهمیدم',exact:true}).click();});await page.route('**/api/website/me',r=>r.fulfill({status:401,json:{error:'ورود لازم است'}}));});

test('roadside opens a real Leaflet map and click synchronizes selected coordinates',async({page})=>{
 await tiles(page);await page.goto('/online/roadside-assistance');
 const map=page.locator('.website-map-canvas.leaflet-container');await expect(map).toBeVisible();await expect(map.locator('.leaflet-tile-loaded').first()).toBeVisible();
 await expect(page.getByLabel('عرض جغرافیایی',{exact:true})).toHaveValue('');
 await map.click({position:{x:140,y:180}});await expect(page.getByLabel('عرض جغرافیایی',{exact:true})).not.toHaveValue('');await expect(map.locator('.website-map-pin--origin')).toHaveCount(1);
 await expect(page.getByLabel('جستجوی نشانی',{exact:true})).toHaveValue('مبدأ انتخاب‌شده روی نقشه');
 await expect(map.locator('.leaflet-control-attribution')).toContainText('OpenStreetMap');
 const before=await page.getByLabel('عرض جغرافیایی',{exact:true}).inputValue();const pin=map.locator('.website-map-marker');await pin.hover();await page.mouse.down();await page.mouse.move((await pin.boundingBox())!.x+65,(await pin.boundingBox())!.y+85,{steps:8});await page.mouse.up();await expect(page.getByLabel('عرض جغرافیایی',{exact:true})).not.toHaveValue(before);
});

test('towing selects distinct origin and destination on one map, shows both pins and preserves draft',async({page})=>{
 await tiles(page);await page.goto('/online/flatbed-carrier');const map=page.locator('.website-map-canvas.leaflet-container');await expect(map).toBeVisible();
 await page.getByRole('button',{name:'انتخاب مرکز نقشه',exact:true}).click();await expect(page.getByRole('button',{name:/انتخاب مقصد/})).toHaveAttribute('aria-pressed','true');
 await map.click({position:{x:210,y:240}});await expect(map.locator('.website-map-pin')).toHaveCount(2);await expect(page.getByText('خط نقطه‌چین فقط اتصال مبدأ و مقصد است؛ مسیر جاده و مبلغ از سرور محاسبه می‌شود.')).toBeVisible();
 const inputs=page.getByLabel('عرض جغرافیایی',{exact:true});expect(await inputs.nth(0).inputValue()).not.toEqual(await inputs.nth(1).inputValue());
 const origin=await inputs.nth(0).inputValue(),destination=await inputs.nth(1).inputValue();await page.reload();await expect(inputs.nth(0)).toHaveValue(origin);await expect(inputs.nth(1)).toHaveValue(destination);await expect(page.locator('.website-map-pin')).toHaveCount(2);
});

test('blocked map tiles show a truthful error, fallback coordinates and retry recover',async({page})=>{
 await tiles(page,true);await page.goto('/online/roadside-assistance');await expect(page.locator('.website-map-error')).toContainText('تصویر نقشه دریافت نشد',{timeout:20000});
 await tiles(page,false);await page.getByRole('button',{name:'بارگذاری دوباره نقشه'}).click();await expect(page.locator('.leaflet-tile-loaded').first()).toBeVisible();await page.getByLabel('عرض جغرافیایی',{exact:true}).fill('35.72');await page.getByLabel('طول جغرافیایی',{exact:true}).fill('51.42');await expect(page.locator('.website-map-pin--origin')).toHaveCount(1);
});

test('service form foregrounds remain readable on light surfaces after dark and light theme switches',async({page})=>{
 await tiles(page);await page.goto('/online/roadside-assistance');await page.locator('textarea').fill('خودرو روشن نمی‌شود');
 for(const theme of ['dark','light']){
  await page.evaluate(t=>{document.documentElement.dataset.theme=t;const style=document.createElement('style');style.textContent='*,*::before,*::after{transition:none!important}';document.head.append(style);},theme);
  const failures=await page.locator('.website-services').evaluate(root=>{
   const rgb=(s:string)=>s.match(/[\d.]+/g)?.slice(0,3).map(Number)||[0,0,0];
   const lum=(s:string)=>rgb(s).map(v=>{const n=v/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4;}).reduce((a,n,i)=>a+n*[.2126,.7152,.0722][i],0);
   const nodes=root.querySelectorAll('h1,h2,h3,label,legend,textarea,input:not([type=checkbox]):not([type=radio]),select,p,small,button');const bad:string[]=[];
   for(const e of nodes){const node=e as HTMLElement;if(!node.getClientRects().length||node.closest('.leaflet-container')||node.matches(':disabled'))continue;const cs=getComputedStyle(node);let parent:HTMLElement|null=node,bg='';while(parent){const b=getComputedStyle(parent).backgroundColor;if(b!=='rgba(0, 0, 0, 0)'&&b!=='transparent'){bg=b;break;}parent=parent.parentElement;}if(!bg)continue;const a=lum(cs.color),b=lum(bg),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);if(ratio<4.5)bad.push(node.tagName+':'+(node.textContent||node.getAttribute('aria-label')||'').slice(0,45)+' ratio='+ratio.toFixed(2));}return bad;
  });expect(failures).toEqual([]);
 }
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
