import {test} from 'node:test';
import assert from 'node:assert/strict';
import {districtDecisions} from '../../src/content/tehran-district-decisions';
import {tehranDistricts} from '../../src/content/tehran-districts';
test('each published district has a distinct educational decision and FAQ',()=>{
 assert.equal(Object.keys(districtDecisions).length,22);
 for(const key of ['situation','report','decision','question','answer'] as const){
  const values=tehranDistricts.map(d=>districtDecisions[d.id]?.[key]);
  assert.equal(values.filter(Boolean).length,22,key);
  assert.equal(new Set(values).size,22,key);
 }
});
test('district guidance never promises a fixed dispatch time or a physical branch',()=>{
 for(const d of Object.values(districtDecisions)){
  assert.doesNotMatch(Object.values(d).join(' '),/تضمین رتبه|اعزام در [۰-۹0-9]+ دقیقه|شعبه ما/);
 }
});
