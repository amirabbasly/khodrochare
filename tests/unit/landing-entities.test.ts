import {test} from 'node:test';
import assert from 'node:assert/strict';
import {landingEntities} from '../../src/seo/landing-entities';
import {persianServiceRoutes} from '../../src/seo/internal-links';
import {absoluteUrl,siteUrl} from '../../src/seo/metadata';
test('service, page, provider and website channel form a consistent graph across nine Tehran services',()=>{
 for(const route of persianServiceRoutes){const path='/تهران/'+route.slug;const entities=landingEntities({path,title:route.title,description:'شرح دامنه خدمت',area:'تهران'});assert.ok(entities.service);assert.ok('mainEntity' in entities.page);assert.equal(entities.page.mainEntity['@id'],absoluteUrl(path)+'#service');assert.equal(entities.service.mainEntityOfPage['@id'],entities.page['@id']);assert.equal(entities.service.provider['@id'],siteUrl+'/#organization');assert.equal(entities.service.availableChannel.serviceUrl,siteUrl+'/online/'+route.serviceSlug);assert.ok(!('aggregateRating' in entities.service));assert.ok(!('price' in entities.service));}
});
test('information-only references do not invent a service, while carwash and fuel keep distinct categories',()=>{
 const page=landingEntities({path:'/press',title:'رسانه',description:'معرفی'});assert.equal(page.service,null);assert.ok(!('mainEntity' in page.page));
 for(const [slug,category]of [['کارواش-سیار','کارواش خودرو'],['سوخت-رسانی-اضطراری','سوخت‌رسانی اضطراری']])assert.equal(landingEntities({path:'/تهران/'+slug,title:'خدمت',description:'شرح',area:'تهران'}).service?.category,category);
});
