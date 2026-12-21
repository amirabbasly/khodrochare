import test from 'node:test';
import assert from 'node:assert/strict';
import {NextRequest} from 'next/server';
import {GET,POST} from '../../src/app/api/website/[...path]/route';
import {digits,nationalCode,plateValue,safeWebsiteReturn,liveGatewayUrl} from '../../src/lib/website/validation';
const context=(path:string)=>({params:Promise.resolve({path:path.split('/')})});
const request=(path:string,body:object,origin='https://khodrochare.ir',cookie='')=>new NextRequest('https://khodrochare.ir/api/website/'+path,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',Cookie:cookie},body:JSON.stringify(body)});
test('plate components serialize only when complete and normalize Persian digits',()=>{
 assert.equal(digits('۱۲٣۴'),'1234');assert.equal(plateValue({two:'12',letter:'ب',three:'34',code:'67'}),null);
 assert.equal(plateValue({two:'12',letter:'ب',three:'345',code:'67'}),'ایران 67 – 345 ب 12');assert.equal(nationalCode('0000000000'),false);
});
test('website return paths exclude external origins and the retired panel',()=>{
 assert.equal(safeWebsiteReturn('https://evil.invalid/account'),'/account');assert.equal(safeWebsiteReturn('/panel/home'),'/account');assert.equal(safeWebsiteReturn('/vehicle-inquiries/traffic-fines'),'/vehicle-inquiries/traffic-fines');
});
test('payment URL rejects sandbox, credentials, queries and arbitrary origins',()=>{
 const url='https://payment.zarinpal.com/pg/StartPay/A'+'1'.repeat(35);assert.equal(liveGatewayUrl(url),url);
 for(const bad of [url+'?x=1',url.replace('payment.','sandbox.'),url.replace('payment.zarinpal.com','evil.invalid'),url.replace('https://','https://user@')])assert.throws(()=>liveGatewayUrl(bad));
});
test('BFF rejects foreign-origin mutations before contacting API',async()=>{
 assert.equal((await POST(request('inquiries/checkout',{},'https://evil.invalid'),context('inquiries/checkout'))).status,403);
});
test('BFF does not expose an open proxy or accept guest results without ownership cookie',async()=>{
 assert.equal((await GET(new NextRequest('https://khodrochare.ir/api/website/admin'),context('admin'))).status,404);
 const path='inquiries/11111111-1111-4111-8111-111111111111';assert.equal((await GET(new NextRequest('https://khodrochare.ir/api/website/'+path),context(path))).status,404);
 assert.equal((await GET(new NextRequest('https://khodrochare.ir/api/website/wallet'),context('wallet'))).status,401);
});
test('OTP token stays in HttpOnly cookie, never JSON',async()=>{
 const original=globalThis.fetch;globalThis.fetch=async()=>Response.json({token:'test-session-value',expiresAt:new Date(Date.now()+600000).toISOString(),user:{role:'CUSTOMER',fullName:'Test'}});
 try{const r=await POST(request('auth/verify',{challengeId:'challenge',code:'123456'}),context('auth/verify'));assert.equal(r.status,200);assert.match(r.headers.get('set-cookie')||'',/HttpOnly/i);assert.match(r.headers.get('set-cookie')||'',/Secure/i);assert.equal((await r.json()).token,undefined);assert.match(r.headers.get('cache-control')||'',/no-store/);}finally{globalThis.fetch=original;}
});
test('guest ownership secret is generated server-side and kept through failed checkout retry',async()=>{
 const original=globalThis.fetch;let secret='';globalThis.fetch=async(_url,options)=>{secret=JSON.parse(String(options?.body)).accessToken;return Response.json({error:'unavailable'},{status:503});};
 try{const r=await POST(request('inquiries/checkout',{idempotencyKey:'11111111-1111-4111-8111-111111111111'}),context('inquiries/checkout'));assert.equal(r.status,503);assert.match(secret,/^[A-Za-z0-9_-]{43}$/);assert.match(r.headers.get('set-cookie')||'',/kc_attempt_/);assert.equal(JSON.stringify(await r.json()).includes(secret),false);}finally{globalThis.fetch=original;}
});
test('unverified guest response cannot expose a result through BFF',async()=>{
 const original=globalThis.fetch;globalThis.fetch=async()=>Response.json({paymentStatus:'PENDING',result:{private:'must not leak'}});
 const path='inquiries/11111111-1111-4111-8111-111111111111';
 try{const req=new NextRequest('https://khodrochare.ir/api/website/'+path,{headers:{cookie:'kc_guest_11111111-1111-4111-8111-111111111111=test-secret'}});const r=await GET(req,context(path));assert.equal(r.status,200);assert.equal((await r.json()).result,null);}finally{globalThis.fetch=original;}
});
