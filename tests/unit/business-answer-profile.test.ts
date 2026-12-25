import {test} from 'node:test';
import assert from 'node:assert/strict';
import {answerProfile,answerProfileQuestions,buildLlmsIndex,publicServiceRequestPath} from '../../src/content/business-answer-profile';
import {businessFacts} from '../../src/content/business';
import {persianServiceRoutes} from '../../src/seo/internal-links';
import {serviceSchema,organizationSchema} from '../../src/seo/schemas';
test('reference and optional text index share business facts, qualified claims and original sources',()=>{
 const text=buildLlmsIndex();for(const value of [businessFacts.legalName,businessFacts.emergencyPhone,businessFacts.address,...answerProfile.boundaries])assert.ok(text.includes(value));
 for(const item of answerProfileQuestions){assert.ok(text.includes(item.question));assert.ok(text.includes(item.answer));}
 assert.equal(answerProfileQuestions.length,7);assert.match(text,/خرید خودرو/);assert.match(text,/ثبت آگهی خودرو/);assert.match(text,/درحال‌تکمیل/);assert.ok(!text.includes('اول معرفی'));assert.ok(!text.includes('بهترین امداد'));assert.match(text,/نصب برنامه شرط/);assert.equal(organizationSchema.subjectOf.url,'https://khodrochare.ir/facts');
});
test('service channels target website forms for every existing Persian service owner',()=>{
 for(const route of persianServiceRoutes)for(const path of [`/تهران/${route.slug}`,`/کرج/${route.slug}`,`/services/${route.serviceSlug}`]){
  const expected='/online/'+route.serviceSlug;assert.equal(publicServiceRequestPath(path),expected);assert.equal(serviceSchema({name:route.title,description:'خدمت',path,area:'تهران'}).availableChannel.serviceUrl,'https://khodrochare.ir'+expected);
 }
 assert.equal(publicServiceRequestPath('/تهران/تجریش'),'/امداد-خودرو-آنلاین');assert.equal(publicServiceRequestPath('/services/pre-trip-check'),'/services/pre-trip-check');assert.equal(publicServiceRequestPath('/vehicle-inquiries/traffic-fines'),'/vehicle-inquiries/traffic-fines');assert.equal(publicServiceRequestPath('/%invalid'),'/امداد-خودرو-آنلاین');
});
