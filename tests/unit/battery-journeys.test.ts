import test from 'node:test';
import assert from 'node:assert/strict';
import { batteryJourneys } from '../../src/content/battery-journeys';
import { indexablePaths } from '../../scripts/lib/route-inventory';
import sitemap from '../../src/app/sitemap';
import { absoluteUrl } from '../../src/seo/metadata';
test('battery journeys have independent intents, full content and sitemap ownership',()=>{
 assert.equal(batteryJourneys.length,3);
 assert.equal(new Set(batteryJourneys.map(p=>p.keyword)).size,3);
 const paragraphs=new Set<string>();
 for(const page of batteryJourneys){
  assert.ok(indexablePaths.includes(page.path));assert.equal(sitemap().filter(row=>row.url===absoluteUrl(page.path)).length,1);
  const text=page.sections.flatMap(s=>[s.title,...s.paragraphs,s.subtitle,s.detail]).join(' ');
  assert.ok(text.split(/\s+/u).length>=1000,page.path);
  assert.ok(page.sections.length>=5 && page.faqs.length>=3);
  for(const section of page.sections){assert.equal(section.paragraphs.length,2);for(const paragraph of section.paragraphs){assert.ok(!paragraphs.has(paragraph));paragraphs.add(paragraph);}}
 }
});
