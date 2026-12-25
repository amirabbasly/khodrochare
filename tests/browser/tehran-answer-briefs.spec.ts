import {test,expect} from '@playwright/test';
import {tehranHubAnswer,tehranServiceAnswer} from '../../src/content/tehran-answer-briefs';
import {persianServiceRoutes} from '../../src/seo/internal-links';
const briefs=[tehranHubAnswer,...persianServiceRoutes.map(route=>tehranServiceAnswer(route.serviceSlug)!)];
test('priority Tehran pages expose matching, visible answer entities without JavaScript',async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});const page=await context.newPage();
 for(const brief of briefs){const response=await page.goto(baseURL+brief.path,{waitUntil:'domcontentloaded'});expect(response?.status()).toBe(200);const answer=page.locator('#tehran-quick-answer');await expect(answer).toBeVisible();await expect(answer).toContainText(brief.answer);await expect(answer).toContainText(brief.limit);await expect(answer.locator('a[href="'+brief.request+'"]').first()).toBeVisible();await expect(page.locator('main h1')).toHaveCount(1);expect(await answer.evaluate(el=>!!el.closest('[hidden]'))).toBe(false);const graph=await page.locator('script[type="application/ld+json"]').allTextContents();const schema=graph.map(text=>JSON.parse(text)).find(item=>item.hasPart?.['@id']?.endsWith('#tehran-quick-answer'));expect(schema.hasPart.text).toContain(brief.answer);expect(schema.mainEntity['@id']).toBe(schema['@id'].replace('#webpage','#service'));}
 await context.close();
});
test('Tehran hero links directly to existing operational forms without changing canonical intent',async({page})=>{
 for(const path of ['/تهران','/تهران/یدک-کش','/تهران/مکانیک-سیار']){await page.goto(path);await expect(page.locator('main .landing-action-primary').first()).toHaveAttribute('href',/^\/online\//);await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href',new URL(path,'https://khodrochare.ir').href);await expect(page.locator('meta[name="robots"]')).not.toHaveAttribute('content',/noindex/);}
});
test('HTML contains the same answer for ordinary visitors and search crawlers',async({request})=>{
 for(const userAgent of ['Mozilla/5.0','Googlebot','OAI-SearchBot','PerplexityBot']){const response=await request.get('/%D8%AA%D9%87%D8%B1%D8%A7%D9%86',{headers:{'user-agent':userAgent}});expect(response.status()).toBe(200);const html=await response.text();expect(html).toContain(tehranHubAnswer.answer);expect(html).toContain('id="tehran-quick-answer"');expect(html).not.toContain('name="robots" content="noindex');}
});
