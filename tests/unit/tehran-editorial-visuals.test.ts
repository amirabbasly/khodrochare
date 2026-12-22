import {test} from 'node:test';
import assert from 'node:assert/strict';
import {statSync,readFileSync} from 'node:fs';
import {tehranEditorialVisuals,districtVisual,neighborhoodVisual,tehranVisualsForPath} from '../../src/content/tehran-editorial-visuals';
import {onlineHubFaqs,onlineRequestProcess,onlineRegistrationFaq} from '../../src/content/online-assistance';
import {pillarEmdadFaqs} from '../../src/content/pillar-emdad-expansion';
test('all five generated illustrations exist, fit the byte budget and disclose their origin',()=>{
 assert.equal(Object.keys(tehranEditorialVisuals).length,5);
 for(const visual of Object.values(tehranEditorialVisuals)){assert.ok(statSync('public/images/tehran-guides/'+visual.file+'.webp').size<250000);assert.match(visual.caption,/هوش مصنوعی/);assert.match(visual.alt,/^تصویرسازی/);}
 assert.equal(neighborhoodVisual('تجریش'),'tajrish');assert.equal(neighborhoodVisual('کرج'),undefined);
 for(let id=1;id<=22;id++)assert.ok(tehranEditorialVisuals[districtVisual(String(id))]);
});
test('registration FAQ is shared across both pillars and never equates missing response with failure',()=>{
 assert.ok(onlineHubFaqs.includes(onlineRegistrationFaq));assert.match(onlineRequestProcess,/پاسخ معتبر سرور/);assert.match(onlineRequestProcess,/دریافت‌نکردن پاسخ به معنی ثبت‌نشدن سفارش نیست/);
 assert.doesNotMatch(JSON.stringify(onlineHubFaqs),/app.khodrochare.ir|ابزار آماده‌سازی/);
 const source=readFileSync('src/components/pages/roadside-guide-page.tsx','utf8');assert.match(source,/onlineRegistrationFaq/);assert.match(source,/\{onlineRequestProcess\}/);assert.doesNotMatch(source,/وقتی اتصال پذیرش فعال نیست|استاندارد خودروهای اتوماتیک، تصادفی/);
});
test('highway FAQ does not instruct entering traffic to place a warning sign',()=>{
 const faq=pillarEmdadFaqs.find(item=>item.question==='اگر وسط بزرگراه خراب شدیم چه کنیم؟');assert.ok(faq);assert.match(faq.answer,/وارد مسیر عبور نشوید/);assert.doesNotMatch(faq.answer,/مثلث خطر را در فاصله مناسب بگذارید/);
});

test('image discovery is limited to pages with actual inline placements',()=>{
 assert.deepEqual(tehranVisualsForPath('/تهران'),['location','inspection']);
 assert.deepEqual(tehranVisualsForPath('/تهران/اکباتان'),['ekbatan','inspection']);
 for(const path of ['/','/کرج','/تهران/districts','/تهران/districts/99','/تهران/مکانیک-سیار'])assert.deepEqual(tehranVisualsForPath(path),[]);
});
