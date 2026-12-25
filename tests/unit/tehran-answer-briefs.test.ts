import test from 'node:test';
import assert from 'node:assert/strict';
import {tehranHubAnswer,tehranPriorityIntents,tehranServiceAnswer,tehranSearchMetadata} from '../../src/content/tehran-answer-briefs';
import {tehranAnswerSchema} from '../../src/seo/tehran-answer-schema';
import {persianServiceRoutes} from '../../src/seo/internal-links';
import {absoluteUrl,siteUrl} from '../../src/seo/metadata';
import {buildLlmsIndex} from '../../src/content/business-answer-profile';

test('each Tehran service has a distinct answer, scope, cost and real website request route',()=>{
 const answers=new Set<string>();for(const route of persianServiceRoutes){const brief=tehranServiceAnswer(route.serviceSlug);assert.ok(brief);assert.equal(brief.path,'/تهران/'+route.slug);assert.equal(brief.request,'/online/'+route.serviceSlug);assert.ok(brief.prepare.length>60);assert.ok(brief.cost.length>60);assert.ok(brief.limit.length>60);assert.ok(!answers.has(brief.answer));answers.add(brief.answer);}
 assert.equal(answers.size,9);assert.equal(tehranServiceAnswer('unknown'),undefined);
});
test('answer schema quotes visible fields and augments the existing page/service graph without a second FAQ or business',()=>{
 for(const brief of [tehranHubAnswer,...persianServiceRoutes.map(item=>tehranServiceAnswer(item.serviceSlug)!)]){const schema=tehranAnswerSchema(brief),url=absoluteUrl(brief.path);assert.equal(schema['@id'],url+'#webpage');assert.equal(schema.mainEntity['@id'],url+'#service');assert.equal(schema.about['@id'],siteUrl+'/#organization');assert.equal(schema.hasPart['@id'],url+'#tehran-quick-answer');assert.equal(schema.hasPart.text,[brief.answer,brief.prepare,brief.cost,brief.limit].join('\n'));assert.equal(schema.hasPart.isPartOf['@id'],schema['@id']);assert.equal(schema.citation.length,2);for(const key of ['aggregateRating','review','price','openingHours','FAQPage'])assert.ok(!JSON.stringify(schema).includes('"'+key+'"'));}
});
test('priority queries retain one owner and the optional AI index cites the same qualified Tehran answer',()=>{
 assert.equal(tehranPriorityIntents.find(item=>item.keyword==='امداد خودرو تهران')?.path,'/تهران');assert.equal(tehranPriorityIntents.find(item=>item.keyword==='امداد خودرو آنلاین')?.path,'/امداد-خودرو-آنلاین');assert.equal(new Set(tehranPriorityIntents.map(item=>item.keyword)).size,tehranPriorityIntents.length);assert.match(tehranSearchMetadata.title,/امداد خودرو تهران/);const text=buildLlmsIndex();assert.ok(text.includes(tehranHubAnswer.answer));assert.ok(text.includes(tehranHubAnswer.limit));assert.ok(text.includes('#tehran-quick-answer'));
});
