import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {onlineRequestChoices,onlineJourneySteps,onlineRecoveryCases,onlineJourneyFaqs,onlineSearchTitle} from '../../src/content/online-assistance-journey';
import {onlineHubFaqs,onlineTitle} from '../../src/content/online-assistance';
import {onlineReferenceGuide} from '../../src/content/online-reference-guide';
test('online landing owns its exact topic and exposes real service forms, not install redirects',()=>{
 assert.ok(onlineSearchTitle.startsWith('امداد خودرو آنلاین'));assert.ok(onlineTitle.startsWith('امداد خودرو آنلاین'));
 assert.equal(onlineRequestChoices.length,7);assert.equal(new Set(onlineRequestChoices.map(x=>x.href)).size,7);
 for(const link of onlineRequestChoices)assert.match(link.href,/^(#online-request|\/online\/(tow-truck|flatbed-carrier|mobile-mechanic|battery-replacement|flat-tire|mobile-diagnostics))$/);
 assert.equal(onlineJourneySteps.length,4);assert.equal(onlineRecoveryCases.length,3);
 const faqs=[...onlineHubFaqs,...onlineJourneyFaqs];assert.equal(new Set(faqs.map(x=>x.question)).size,faqs.length);
});
test('reference guide keeps stable anchors and replaces app-first start and follow-up with website guidance',()=>{
 const ids=onlineReferenceGuide.map(x=>x.id);assert.equal(new Set(ids).size,ids.length);
 for(const id of ['meaning','benefits','start','process','phone','summary'])assert.ok(ids.includes(id));
 const content=JSON.stringify(onlineReferenceGuide);assert.doesNotMatch(content,/برای شروع از صفحه اپ مشتریان|برای شروع از همان صفحه ادامه دهید|وضعیت درخواست در اپ استفاده کنید/);
 assert.match(onlineReferenceGuide.find(x=>x.id==='start')!.paragraphs.join(' '),/پاسخ معتبر سرور/);
 assert.equal(onlineReferenceGuide.find(x=>x.id==='summary')!.link.href,'#online-request');
});
test('form and landing hero remain while essential answers precede the long reference',()=>{
 const page=readFileSync('src/components/pages/online-assistance-page.tsx','utf8');
 assert.ok(page.indexOf('<WebsiteServiceRequest')<page.indexOf('<OnlineAssistanceJourney'));
 assert.ok(page.indexOf('<LandingHeader')<page.indexOf('<OnlineAssistanceJourney'));
 assert.ok(page.indexOf('id="request-cost"')<page.indexOf('data-online-reference'));
 assert.ok(page.indexOf('<OnlineRequestRecovery')<page.indexOf('data-online-reference'));
 assert.ok(page.indexOf('id="choose-service"')<page.indexOf('id="online-app"'));assert.ok(page.includes('image="/images/company/mechanic.webp"'));assert.ok(page.includes('showGeneralFaq={false}'));assert.ok(page.includes('<AppShowcaseBanner />'));
 const component=readFileSync('src/components/seo/online-assistance-journey.tsx','utf8');assert.doesNotMatch(component,/['"]use client['"]|fetch\(|setInterval|localStorage/);
});
