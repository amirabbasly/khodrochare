import {answerProfileQuestions} from '../../src/content/business-answer-profile';
import {test,expect} from '@playwright/test';
test.beforeEach(async({page})=>{
 await page.addLocatorHandler(page.locator('.web-service-notice[open]'),async()=>page.locator('.web-service-notice[open]').getByRole('button',{name:'فهمیدم',exact:true}).click());
 await page.addLocatorHandler(page.getByRole('button',{name:'بستن پیام خوش‌آمدگویی',exact:true}),async()=>page.keyboard.press('Escape'));
});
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
test('neighborhood directory exposes all 54 existing Tehran guides as server-rendered links',async({page,request})=>{
 await page.goto('/تهران/neighborhoods');await expect(page.locator('h1')).toHaveCount(1);const links=page.locator('nav[aria-label^="محله‌های "] a');await expect(links).toHaveCount(54);const hrefs=await links.evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')!));expect(new Set(hrefs).size).toBe(54);
 for(const href of hrefs){const response=await request.get(encodeURI(href));expect(response.status(),href).toBe(200);}
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
test('Tajrish and Ekbatan contain substantial readable copy, explanatory images and service links',async({page})=>{
 for(const slug of ['تجریش','اکباتان']){
  await page.goto('/تهران/'+slug);const block=page.locator('[data-tehran-neighborhood-guide="'+slug+'"]');await expect(block).toHaveCount(1);const img=block.locator('img[alt^="نمودار مفهومی"]');await expect(img).toHaveAttribute('alt',/نمودار مفهومی/);await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate(el=>(el as HTMLImageElement).complete&&(el as HTMLImageElement).naturalWidth>0)).toBeTruthy();
  const words=await page.locator('main').evaluate(el=>{const copy=el.cloneNode(true) as HTMLElement;copy.querySelectorAll('script,style,nav,[data-tehran-actions]').forEach(n=>n.remove());return (copy.textContent||'').trim().split(/\s+/u).length;});expect(words).toBeGreaterThanOrEqual(1000);await expect(block.locator('a[href="/online/roadside-assistance"]')).toBeVisible();await expect(block.locator('figcaption').first()).toContainText('نقشه');await block.locator('figure').first().screenshot({path:'coverage/website-services/neighborhood-'+(slug==='تجریش'?'tajrish':'ekbatan')+'-'+test.info().project.name+'.png'});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 }
});
test('all 22 numbered districts are discoverable, canonical and have access content and an educational illustration',async({page,request})=>{
 await page.goto('/تهران/districts');await expect(page.locator('h1')).toHaveCount(1);const links=page.getByRole('navigation',{name:'فهرست مناطق ۲۲گانه تهران'}).locator('a');await expect(links).toHaveCount(22);const hrefs=await links.evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')!));expect(new Set(hrefs).size).toBe(22);
 for(let i=1;i<=22;i++){const path='/تهران/districts/'+i;expect(hrefs).toContain(path);const response=await request.get(encodeURI(path));expect(response.status(),path).toBe(200);const html=await response.text();expect(html).toContain('نمودار آموزشی اطلاعات درخواست');expect(html).toContain('https://khodrochare.ir/'+encodeURIComponent('تهران')+'/districts/'+i);expect(html).toContain('/online/roadside-assistance');}
 await page.goto('/تهران/districts/17');await expect(page.locator('svg[role=img]')).toBeVisible();await expect(page.locator('h1')).toContainText('۱۷');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
test('all district decision guides and FAQs are SSR, accessible and retain phone and actions',async({page,request})=>{
 const questions=new Set<string>();
 for(let i=1;i<=22;i++){
  const response=await request.get(encodeURI('/تهران/districts/'+i));const html=await response.text();
  expect(html).toContain('data-district-decision="'+i+'"');expect(html).toContain('نه گزارش مأموریت');expect(html).toContain('FAQPage');expect(html).toContain('/pricing');expect(html).toContain('/support');
 }
 for(const id of ['1','12','22']){
  await page.goto('/تهران/districts/'+id);const guide=page.locator('[data-district-decision]');await expect(guide).toHaveCount(1);await expect(guide.locator('table')).toHaveCount(1);await expect(guide.locator('thead th')).toHaveCount(3);expect(await guide.locator('table').evaluate(el=>el.scrollWidth<=el.parentElement!.clientWidth)).toBeTruthy();await expect(page.locator('h1')).toHaveCount(1);
  const faq=page.locator('section').filter({has:page.getByRole('heading',{name:/^پرسش‌های درخواست امداد در منطقه /})});const question=faq.locator('details summary').first();questions.add(await question.innerText());await question.click();await expect(faq.locator('details[open] p').first()).toBeVisible();
  await expect(page.locator('a[href="tel:02182801043"]').first()).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 }
 expect(questions.size).toBe(3);
 await page.goto('/تهران/تجریش');await expect(page.locator('a[href="/تهران/districts/1"]').first()).toBeVisible();
});
test('editorial art adds multiple relevant, lazy images without changing home or landing heroes',async({page,request})=>{
 const sitemap=await(await request.get('/sitemap.xml')).text();for(const name of ['tajrish-parking','ekbatan-entry','chitgar-tower-access','tehran-roadside-location','mobile-inspection']){expect(sitemap).toContain('/images/tehran-guides/'+name+'.webp');expect((await request.get('/images/tehran-guides/'+name+'.webp')).status()).toBe(200);}
 for(const [path,key] of [['/تهران','location'],['/امداد-خودرو','inspection'],['/تهران/تجریش','tajrish'],['/تهران/اکباتان','ekbatan'],['/تهران/چیتگر','chitgar'],['/تهران/districts/22','chitgar']]){
  await page.goto(path);const figures=page.locator('figure[data-tehran-visual]');await expect(figures).toHaveCount(2);await expect(page.locator('figure[data-tehran-visual="'+key+'"]')).toHaveCount(1);await expect(page.locator('h1')).toHaveCount(1);
  for(const figure of await figures.all()){
   const img=figure.locator('img');await expect(img).toHaveAttribute('loading','lazy');await expect(img).toHaveAttribute('width','1376');await expect(img).toHaveAttribute('height','768');await expect(img).toHaveAttribute('alt',/^تصویرسازی/);await expect(figure.locator('figcaption')).toContainText('هوش مصنوعی');await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate(el=>(el as HTMLImageElement).complete&&(el as HTMLImageElement).naturalWidth>0)).toBeTruthy();
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 }
 for(let i=1;i<=22;i++){const html=await(await request.get(encodeURI('/تهران/districts/'+i))).text();expect((html.match(/data-tehran-visual=/g)||[]).length).toBe(2);}
 await page.goto('/');await expect(page.locator('[data-tehran-visual]')).toHaveCount(0);
});
test('public roadside text and FAQ match real website registration and conditional safety',async({page})=>{
 await page.addLocatorHandler(page.locator('.web-service-notice[open]'),async()=>page.locator('.web-service-notice[open]').getByRole('button',{name:'فهمیدم',exact:true}).click());
 for(const path of ['/امداد-خودرو','/امداد-خودرو-آنلاین']){
  await page.goto(path);const main=page.locator('main');await expect(main).toContainText('دریافت‌نکردن پاسخ به معنی ثبت‌نشدن سفارش نیست');await expect(main).not.toContainText('وقتی اتصال پذیرش فعال نیست');await expect(main).not.toContainText('از دکمه شروع درخواست وارد app.khodrochare.ir شوید');
  const faq=page.locator('details').filter({has:page.getByText('از کجا بفهمم درخواست آنلاین ثبت شده است؟',{exact:true})});await expect(faq).toHaveCount(1);await faq.locator('summary').click();await expect(faq.locator('p')).toContainText('پاسخ معتبر سرور');
  const schemas=await page.locator('script[type="application/ld+json"]').allTextContents();expect(schemas.join(' ')).toContain('از کجا بفهمم درخواست آنلاین ثبت شده است؟');
 }
 await page.goto('/امداد-خودرو');await expect(page.locator('main')).not.toContainText('استاندارد خودروهای اتوماتیک، تصادفی و چهارچرخ محرک');const safety=page.locator('details').filter({has:page.getByText('اگر وسط بزرگراه خراب شدیم چه کنیم؟',{exact:true})});await safety.locator('summary').click();await expect(safety.locator('p')).toContainText('وارد مسیر عبور نشوید');await expect(page.locator('a[href="/online/roadside-assistance"]').first()).toBeAttached();
});
test('online hub targets the exact topic with direct requests and essential answers before the reference',async({page,request})=>{
 await page.addLocatorHandler(page.locator('.web-service-notice[open]'),async()=>page.locator('.web-service-notice[open]').getByRole('button',{name:'فهمیدم',exact:true}).click());
 await page.goto('/امداد-خودرو-آنلاین');await expect(page.locator('h1')).toHaveCount(1);await expect(page.locator('h1')).toHaveText('امداد خودرو آنلاین؛ ثبت درخواست و پیگیری در سایت');await expect(page).toHaveTitle(/^امداد خودرو آنلاین/);await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://khodrochare.ir/'+encodeURIComponent('امداد-خودرو-آنلاین'));
 const forms=page.getByRole('navigation',{name:'فرم‌های مستقیم امداد آنلاین'});await expect(forms.locator('a')).toHaveCount(7);
 for(const href of await forms.locator('a').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')!))){if(href.startsWith('#')){await expect(page.locator(href)).toHaveCount(1);}else{const response=await request.get(href);expect(response.status()).toBe(200);expect(await response.text()).toMatch(/name="robots" content="[^"]*noindex/);}}
 expect(await page.locator('#online-request').evaluate(el=>!!(el.compareDocumentPosition(document.querySelector('[data-online-journey]')!)&Node.DOCUMENT_POSITION_FOLLOWING))).toBeTruthy();
 expect(await page.locator('#request-cost').evaluate(el=>!!(el.compareDocumentPosition(document.querySelector('[data-online-reference]')!)&Node.DOCUMENT_POSITION_FOLLOWING))).toBeTruthy();
 const recover=page.locator('[data-online-recovery]');await expect(recover.locator('a[href="/requests"]')).toHaveCount(1);await expect(recover.locator('a[href="/support"]')).toHaveCount(1);
 const schemas=(await page.locator('script[type="application/ld+json"]').allTextContents()).map(s=>JSON.parse(s));const faq=schemas.find(s=>s['@type']==='FAQPage');expect(faq.mainEntity).toHaveLength(11);for(const item of faq.mainEntity)await expect(page.getByText(item.name,{exact:true})).toHaveCount(1);
 await expect(page.locator('[data-online-reference]')).not.toContainText('برای شروع از صفحه اپ مشتریان');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await forms.getByRole('link',{name:/درخواست یدک‌کش/}).click();await expect(page).toHaveURL(/\/online\/tow-truck$/);await expect(page.locator('#online-request')).toBeVisible();
});
test('online hub core guidance and actions are present in server HTML without JavaScript',async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();await page.goto(baseURL!+'/'+encodeURIComponent('امداد-خودرو-آنلاین'));await expect(page.locator('[data-online-journey]')).toHaveCount(1);await expect(page.locator('nav[aria-label="فرم‌های مستقیم امداد آنلاین"] a')).toHaveCount(7);await expect(page.locator('#reference-start')).toContainText('فرم بالای همین صفحه');await expect(page.locator('main')).toContainText('ثبت با پذیرش امدادگر و رسیدن به محل یکسان نیست');await context.close();
});
test('guest can start from the search landing and retain the draft on the login continuation route',async({page})=>{
 await page.addLocatorHandler(page.locator('.web-service-notice[open]'),async()=>page.locator('.web-service-notice[open]').getByRole('button',{name:'فهمیدم',exact:true}).click());
 await page.route('**/api/website/me',r=>r.fulfill({status:401,json:{error:'ورود لازم است'}}));await page.route('**/api/website/services/entry-fees',r=>r.fulfill({json:{enabled:false,items:[]}}));
 await page.goto('/امداد-خودرو-آنلاین');await page.removeLocatorHandler(page.locator('.web-service-notice[open]'));const notice=page.locator('.web-service-notice[open]');await expect(notice).toBeVisible();await notice.getByRole('button',{name:'فهمیدم',exact:true}).click();await expect(notice).toHaveCount(0);await page.getByLabel('خودروی شما',{exact:true}).fill('پژو ۲۰۶');await page.getByLabel('دو رقم پلاک',{exact:true}).fill('۱۲');await page.getByLabel('بخش میانی پلاک',{exact:true}).fill('۳۴۵');await page.getByLabel('کد ایران پلاک',{exact:true}).fill('۶۷');await page.locator('#online-request textarea').fill('خودرو پس از توقف روشن نمی‌شود');await page.context().grantPermissions(['geolocation']);await page.context().setGeolocation({latitude:35.7,longitude:51.4});await page.getByRole('button',{name:'موقعیت من رو پیدا کن',exact:true}).click();await expect(page.getByText('موقعیت انتخاب شد',{exact:true})).toBeVisible();await expect(page.getByLabel('خودروی شما',{exact:true})).toHaveValue('پژو ۲۰۶');await page.getByRole('button',{name:'ثبت درخواست خدمت',exact:true}).click();const link=page.getByRole('link',{name:'ورود یا ثبت‌نام و ادامه',exact:true});await expect(link).toHaveAttribute('href','/login?next='+encodeURIComponent('/online/roadside-assistance'));await link.click();await expect(page).toHaveURL(/\/login\?next=/);
 // This checks the preserved draft on the existing continuation URL, not real SMS delivery or authentication.
 await page.goto('/online/roadside-assistance');await expect(page.getByLabel('خودروی شما',{exact:true})).toHaveValue('پژو ۲۰۶');await expect(page.locator('#online-request textarea')).toHaveValue('خودرو پس از توقف روشن نمی‌شود');await expect(page.getByText('موقعیت انتخاب شد',{exact:true})).toBeVisible();
});
test('Tehran discovery connects all districts, local access and bounded related services',async({page,request})=>{
 const hub=await (await request.get('/تهران')).text();for(let id=1;id<=22;id++)expect(hub).toContain(`/districts/${id}`);
 await page.goto('/تهران/تجریش');const nav=page.getByRole('navigation',{name:'انتخاب تخصص خدمت در تهران',exact:true});await expect(nav.locator('a')).toHaveCount(7);for(const href of await nav.locator('a').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')!)))expect((await request.get(href)).status()).toBe(200);
 await expect(page.locator('main')).not.toContainText('بیش از ۱۰۰۰ سفیر');await expect(page.getByRole('link',{name:'ثبت درخواست در سایت',exact:true}).last()).toHaveAttribute('href','/امداد-خودرو-آنلاین#online-request');
 const schemas=(await page.locator('script[type="application/ld+json"]').allTextContents()).map(s=>JSON.parse(s));const questions=schemas.filter(s=>s['@type']==='FAQPage').flatMap(s=>s.mainEntity);const safety=questions.find(q=>q.name.includes('ترافیک سنگین'));expect(safety.acceptedAnswer.text).toContain('فقط اگر خودرو قابل حرکت است');await expect(page.getByText(safety.acceptedAnswer.text,{exact:true})).toHaveCount(1);
 await page.goto('/تهران/یدک-کش');const related=page.getByRole('navigation',{name:'خدمات مرتبط با نتیجه بررسی تهران'});await expect(related.locator('a')).toHaveCount(2);await expect(related.locator('a[href="/تهران/خودروبر"]')).toHaveCount(1);await expect(page.getByRole('navigation',{name:'انتخاب تخصص خدمت در تهران',exact:true})).toHaveCount(0);
 await page.goto('/کرج');await expect(page.getByRole('navigation',{name:'انتخاب تخصص خدمت در تهران',exact:true})).toHaveCount(0);
});
test('Tehran optional preparation tool routes to real forms but never calls order APIs',async({page})=>{
 let writes=0;await page.route('**/api/website/**',async route=>{if(route.request().method()!=='GET')writes++;await route.fulfill({status:401,json:{error:'ورود لازم است'}});});await page.goto('/تهران');const root=page.locator('#tehran-request-guide');await root.locator('summary').click();const helper=root.locator('[data-tehran-request-helper]');await helper.getByLabel('وضعیت قابل مشاهده').selectOption('transport');await helper.getByLabel('نوع محل توقف').selectOption('parking');await expect(helper.locator('[data-tehran-request-advice]')).toContainText('دو عملیات جدا');await expect(helper.locator('[data-tehran-request-script]')).toContainText('مقصد پذیرنده');await expect(helper.getByRole('link',{name:'رفتن به فرم واقعی خدمت'})).toHaveAttribute('href','/online/flatbed-carrier');await helper.getByLabel('وضعیت قابل مشاهده').selectOption('danger');await expect(helper.locator('[data-tehran-request-advice]')).toContainText('مرجع اضطراری');await expect(helper.getByRole('link',{name:'رفتن به فرم واقعی خدمت'})).toHaveCount(0);await expect(helper.locator('[data-tehran-request-script]')).toHaveCount(0);await expect(helper.locator('input,textarea')).toHaveCount(0);expect(writes).toBe(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await helper.getByLabel('وضعیت قابل مشاهده').selectOption('battery');await helper.getByRole('link',{name:'رفتن به فرم واقعی خدمت'}).click();await expect(page).toHaveURL(/\/online\/battery-replacement$/);await expect(page.locator('#online-request')).toBeVisible();
});
test('AI reference is readable without scripts and agrees with optional llms index and schema',async({browser,baseURL,request})=>{
 const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();await page.goto(baseURL!+'/facts');await expect(page.locator('h1')).toHaveCount(1);await expect(page.locator('h1')).toBeVisible();await expect(page.locator('#identity')).toBeVisible();await expect(page.locator('#answers')).toBeVisible();await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://khodrochare.ir/facts');await expect(page.locator('main')).toContainText('سیما رایگان ایرانیان');await expect(page.locator('main')).toContainText('نمایندگی رسمی خودروساز');
 const schemas=(await page.locator('script[type="application/ld+json"]').allTextContents()).map(text=>JSON.parse(text));const faq=schemas.find(item=>item['@type']==='FAQPage');expect(faq.mainEntity.map((item:{name:string})=>item.name)).toEqual(answerProfileQuestions.map(item=>item.question));for(const item of faq.mainEntity){await expect(page.getByText(item.name,{exact:true})).toHaveCount(1);await expect(page.getByText(item.acceptedAnswer.text,{exact:true})).toHaveCount(1);}
 const llms=await request.get('/llms.txt');expect(llms.status()).toBe(200);expect(llms.headers()['content-type']).toContain('text/plain');const text=await llms.text();for(const item of faq.mainEntity){expect(text).toContain(item.name);expect(text).toContain(item.acceptedAnswer.text);}expect(text).toContain('https://khodrochare.ir/facts');
 const urls=[...new Set([...text.matchAll(/https:\/\/khodrochare\.ir[^\s)]+/g)].map(match=>match[0]))];for(const url of urls){const local=new URL(url);expect((await request.get(local.pathname+local.search)).status(),url).toBe(200);}
 expect(await(await request.get('/sitemap.xml')).text()).toContain('https://khodrochare.ir/facts');await context.close();
 for(const ua of ['OAI-SearchBot','ChatGPT-User','PerplexityBot','Claude-SearchBot'])expect((await request.get('/facts',{headers:{'user-agent':ua}})).status()).toBe(200);
});
test('Tehran service schema advertises the same website form as its visible action',async({page})=>{
 await page.goto('/تهران/یدک-کش');const schemas=(await page.locator('script[type="application/ld+json"]').allTextContents()).map(text=>JSON.parse(text));const service=schemas.find(item=>item['@type']==='Service'&&item.url?.includes(encodeURIComponent('یدک-کش')));expect(service.availableChannel.serviceUrl).toBe('https://khodrochare.ir/online/tow-truck');await expect(page.locator('[data-tehran-actions="tow-truck"] a[href="/online/tow-truck"]')).toHaveCount(1);await expect(page.locator('footer a[href="/facts"]')).toHaveCount(1);
});
test('public service answers and contact remain visibly readable without JavaScript',async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();
 for(const path of ['/تهران','/امداد-خودرو-آنلاین','/تهران/یدک-کش','/تهران/باتری-خودرو','/تهران/مکانیک-سیار','/facts']){await page.goto(baseURL!+encodeURI(path));await expect(page.locator('main')).toBeVisible();await expect(page.locator('main h1')).toBeVisible();expect(await page.locator('main').evaluate(el=>!!el.closest('[hidden]'))).toBeFalsy();await expect(page.locator('main a[href="tel:02182801043"]').first()).toBeVisible();}
 await context.close();
});
test('published Tehran landing entities resolve to each other and the visible source page',async({page})=>{
 for(const slug of ['یدک-کش','کارواش-سیار','سوخت-رسانی-اضطراری']){await page.goto('/تهران/'+slug);const schemas=(await page.locator('script[type="application/ld+json"]').allTextContents()).map(text=>JSON.parse(text));const service=schemas.find(item=>item['@type']==='Service');const webpage=schemas.find(item=>item['@type']==='WebPage');expect(webpage.mainEntity['@id']).toBe(service['@id']);expect(service.mainEntityOfPage['@id']).toBe(webpage['@id']);expect(service.provider['@id']).toBe('https://khodrochare.ir/#organization');if(slug==='کارواش-سیار')expect(service.category).toBe('کارواش خودرو');}
});
