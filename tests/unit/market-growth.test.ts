import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {marketIntents,marketIntentPath} from '../../src/content/market-growth';
import {marketGrowthArticles} from '../../src/content/blog-market-growth';
import {blogPosts} from '../../src/content/blog';
import {menuServices} from '../../src/content/service-menu';
import {publicServiceDirectory} from '../../src/content/public-service-directory';

test('three distinct market intents have unique routes, substantive sections and matching articles',()=>{
 assert.deepEqual(marketIntents.map(item=>item.slug),['buy','sell','post-ad']);
 for(const item of marketIntents){assert.match(marketIntentPath(item.slug),/^\/car-market\//);assert.ok(item.sections.length>=3);assert.ok(marketGrowthArticles.some(post=>post.slug===item.article));assert.ok(item.faqs.length>=2);assert.ok(existsSync('public/images/market-guides/'+item.image+'.webp'));}
});
test('illustrated articles are unique in the published collection and route to their own subject',()=>{
 const slugs=new Set(blogPosts.map(post=>post.slug));assert.equal(slugs.size,blogPosts.length);
 for(const post of marketGrowthArticles){assert.equal(blogPosts.filter(item=>item.slug===post.slug).length,1);assert.ok(existsSync('public'+post.image));assert.ok(existsSync('public/images/og/'+post.image.split('/').at(-1)!.replace(/\.webp$/,'.jpg')));assert.match(post.imageAlt??'',/هوش مصنوعی/);assert.ok(post.sections.length>=6);assert.ok(post.links&&post.links.length>=2);assert.ok(!post.links?.some(link=>link.href.startsWith('tel:')));}
});
test('every menu service is discoverable without labeling unfinished modules as active',()=>{
 assert.equal(publicServiceDirectory.length,menuServices.length);
 for(const item of publicServiceDirectory){assert.ok(item.path.startsWith('/'));assert.ok(item.stateLabel);}
 assert.equal(publicServiceDirectory.find(item=>item.id==='create-listing')?.path,'/car-market/post-ad');
 for(const id of ['third-party-insurance','freeway-tolls','motor-insurance']){const item=publicServiceDirectory.find(item=>item.id===id);if(item)assert.equal(item.state,'information');}
});

test('services without existing guides have unique service-specific public pages',async()=>{
 const {serviceDetailGuides}=await import('../../src/content/service-detail-guides');
 assert.equal(serviceDetailGuides.length,menuServices.filter(item=>!item.guide).length);
 assert.equal(new Set(serviceDetailGuides.map(item=>item.purpose)).size,serviceDetailGuides.length);
 for(const item of serviceDetailGuides){assert.equal(publicServiceDirectory.find(service=>service.id===item.id)?.path,item.path);assert.equal(item.checklist.length,3);assert.ok(item.distinction.length>50);}
});
