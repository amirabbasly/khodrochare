import test from 'node:test';
import assert from 'node:assert/strict';
import { superAppServicesGuide as guide } from '../../src/content/super-app-services-guide';
import { seoMetadata } from '../../src/seo/metadata';
import { roadsideDecisionGuides } from '../../src/content/roadside-decision-guides';
test('app service introduction is substantial, indexable and uniquely registered',()=>{
 const text=[guide.title,guide.description,...guide.sections.flatMap(s=>[s.title,s.body,...(s.subsections??[]).flatMap(v=>[v.title,v.body])]),...guide.faqs.flatMap(f=>[f.question,f.answer])].join(' ');
 assert.ok(text.split(/\s+/u).length>=1000);
 assert.equal(roadsideDecisionGuides.filter(g=>g.path===guide.path).length,1);
 assert.ok(guide.sections.length>=7 && guide.faqs.length>=3);
 assert.ok(seoMetadata({title:guide.title,description:guide.description,path:guide.path}).alternates?.canonical);
 assert.ok(!text.includes('اولین ارائه‌دهنده'));
});
