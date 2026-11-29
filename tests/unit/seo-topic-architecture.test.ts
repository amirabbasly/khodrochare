import test from 'node:test';
import assert from 'node:assert/strict';
import { keywordOwnership,serviceGuidePaths,guideRelatedPaths,guideRelatedServices } from '../../src/content/seo-topic-architecture';
import { roadsideDecisionGuides } from '../../src/content/roadside-decision-guides';
import { services } from '../../src/content/services';
import { indexablePaths } from '../../scripts/lib/route-inventory';
import { GET } from '../../src/app/resources/roadside-handover-checklist.csv/route';
test('keyword owners and bounded semantic links reference actual pages',()=>{
 assert.equal(new Set(keywordOwnership.map(row=>row.keyword)).size,keywordOwnership.length);
 for(const row of keywordOwnership)assert.ok(indexablePaths.includes(row.path),row.path);
 for(const [slug,paths]of Object.entries(serviceGuidePaths)){
  assert.ok(services.some(s=>s.slug===slug));assert.ok(paths.length<=3);
  for(const path of paths)assert.ok(roadsideDecisionGuides.some(g=>g.path===path));
 }
 for(const guide of roadsideDecisionGuides){
  const related=guideRelatedPaths[guide.path];assert.ok(related.length<=3 && !related.includes(guide.path));
  for(const path of related)assert.ok(roadsideDecisionGuides.some(g=>g.path===path));
  for(const slug of guideRelatedServices[guide.path])assert.ok(services.some(s=>s.slug===slug));
 }
});
test('downloadable handover asset has CSV content and is not an indexable landing page',async()=>{
 const response=GET();assert.equal(response.status,200);
 assert.ok(response.headers.get('content-type')?.includes('text/csv'));
 assert.ok(response.headers.get('x-robots-tag')?.includes('noindex'));
 assert.ok((await response.text()).includes('شرح کار'));
});
