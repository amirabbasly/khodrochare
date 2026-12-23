import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {tehranRequestSymptoms,tehranRequestPlaces,tehranRequestAdvice} from '../../src/content/tehran-request-helper';
import {persianServiceRoutes} from '../../src/seo/internal-links';
test('all 24 local preparation combinations are bounded, non-diagnostic and use existing service owners',()=>{
 assert.equal(tehranRequestSymptoms.length*tehranRequestPlaces.length,24);
 for(const symptom of tehranRequestSymptoms)for(const place of tehranRequestPlaces){const result=tehranRequestAdvice(symptom.id,place.id);assert.equal(result.symptom,symptom);assert.equal(result.place,place);if(symptom.service){assert.ok(persianServiceRoutes.some(route=>route.serviceSlug===symptom.service&&`/تهران/${route.slug}`===symptom.guide));assert.match(result.text,/هزینه حضور بدون رفع خرابی/);}else{assert.equal(result.text,'');assert.equal(symptom.guide,null);}}
 assert.equal(tehranRequestAdvice('invalid','invalid').symptom.id,'unknown');
});
test('danger branch does not create a commercial CTA and privacy is explicit',()=>{
 const result=tehranRequestAdvice('danger','highway');assert.equal(result.symptom.service,null);assert.match(result.symptom.note,/مرجع مسئول/);
 const source=readFileSync('src/components/seo/tehran-request-helper.tsx','utf8');assert.doesNotMatch(source,/fetch\(|localStorage|sessionStorage|geolocation|<input|<textarea/);assert.match(source,/هیچ درخواستی ثبت نشده/);assert.match(source,/روی دستگاه ذخیره نمی‌شوند/);
});
