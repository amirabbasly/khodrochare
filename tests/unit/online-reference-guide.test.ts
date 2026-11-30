import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { onlineReferenceGuide } from '../../src/content/online-reference-guide';
import { indexablePaths } from '../../scripts/lib/route-inventory';
test('reference has distinct substantial sections with real destinations and public rendering',()=>{
 assert.equal(onlineReferenceGuide.length,16);
 assert.equal(new Set(onlineReferenceGuide.map(s=>s.id)).size,16);
 const paragraphs=onlineReferenceGuide.flatMap(s=>s.paragraphs);
 assert.equal(new Set(paragraphs).size,paragraphs.length);
 for(const section of onlineReferenceGuide){
  assert.ok(section.paragraphs.length>=2);
  assert.ok(section.paragraphs.join(' ').split(/\s+/u).length>=150,section.id);
  assert.ok(indexablePaths.includes(section.link.href),section.link.href);
 }
 const page=readFileSync('src/components/pages/online-assistance-page.tsx','utf8');
 assert.ok(page.includes('data-online-reference'));
 assert.ok(page.includes('section.paragraphs.map'));
 assert.ok(page.includes('section.link.href'));
 assert.ok(!page.includes('<ServiceRequestForm'));
 assert.ok(page.includes('id="request"') && page.includes('id="request-checklist"'));
 assert.ok(page.includes('data-app-entry="customer"'));
});
