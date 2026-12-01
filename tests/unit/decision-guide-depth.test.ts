import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { decisionGuideDepth } from '../../src/content/decision-guide-depth';
import { roadsideDecisionGuides } from '../../src/content/roadside-decision-guides';
import { indexablePaths } from '../../scripts/lib/route-inventory';
test('all nine supporting intents have substantial distinct public depth additions',()=>{
 assert.equal(Object.keys(decisionGuideDepth).length,9);
 const bodies=new Set<string>();
 for(const guide of roadsideDecisionGuides.filter(g=>g.path!=="/guides/khodrochare-super-app-services")){
  const sections=decisionGuideDepth[guide.path];assert.ok(sections,guide.path);assert.equal(sections.length,3);
  for(const section of sections){
   assert.ok(section.body.split(/\s+/u).length>=75,section.title);
   assert.ok(!bodies.has(section.body),section.title);bodies.add(section.body);
   if(section.link)assert.ok(indexablePaths.includes(section.link.href.split('#')[0]),section.link.href);
  }
  assert.ok(sections.some(s=>s.subsections?.length));
  assert.ok(sections.some(s=>s.title.includes('جمع‌بندی')));
 }
 const template=readFileSync('src/components/seo/decision-guide-page.tsx','utf8');
 assert.ok(template.includes('data-guide-depth'));
 assert.ok(template.includes('decisionGuideDepth[guide.path]'));
 assert.ok(template.includes('{section.body}'));
});
