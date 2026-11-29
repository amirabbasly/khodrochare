import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { onlineRequestGuides } from '../../src/content/online-request-guides';
import { serviceGuidePaths, guideRelatedPaths } from '../../src/content/seo-topic-architecture';
test('request preparation and battery decision have substantive explicit discoverable pages',()=>{
 assert.equal(onlineRequestGuides.length,2);
 for(const guide of onlineRequestGuides){
  assert.ok(existsSync(`src/app${guide.path}/page.tsx`));
  const text=JSON.stringify(guide);assert.ok(text.split(/\s+/u).length>=600,guide.path);
  assert.ok(Object.values(serviceGuidePaths).some(paths=>paths.includes(guide.path)));
  assert.ok(Object.values(guideRelatedPaths).some(paths=>paths.includes(guide.path)));
 }
});
