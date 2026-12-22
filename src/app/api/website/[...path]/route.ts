import {NextRequest,NextResponse} from 'next/server';
import {randomBytes} from 'node:crypto';
import {validServiceRequest,type RequestKind} from '@/lib/website/service-catalog';
export const runtime='nodejs';
const sessionName='kc_web_session';
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const guestName=(id:string)=>`kc_guest_${id}`;
const noStore={'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'};
const failure=(message:string,status:number)=>NextResponse.json({error:message},{status,headers:noStore});
async function handle(req:NextRequest,{params}:{params:Promise<{path:string[]}>}){
 const {path}=await params,p=path.join('/'),write=req.method==='POST';
 const allowed=new Set((process.env.WEBSITE_ALLOWED_ORIGINS||'').split(',').map(x=>x.trim()).filter(Boolean));
 allowed.add(new URL(req.url).origin);
 // Host is compared, not forwarded to the backend. Cross-origin cookie mutations fail closed.
 const origin=req.headers.get('origin');
 if(write&&(!origin||!allowed.has(origin)))return failure('مبدأ درخواست مجاز نیست.',403);
 if(write&&!req.headers.get('content-type')?.startsWith('application/json'))return failure('نوع درخواست معتبر نیست.',415);
 let upstreamMethod=req.method;
 let upstream='',needsSession=false,guestId:string|undefined;
 if(write&&['auth/request','auth/verify'].includes(p))upstream=p==='auth/request'?'auth/customers/otp/request':'auth/customers/otp/verify';
 else if(!write&&['me','wallet'].includes(p)){upstream=p;needsSession=true;}
 else if(write&&p==='auth/logout'){upstream='auth/logout';needsSession=true;}
 else if(!write&&['services/onsite','services/entry-fees','requests','locations/search','vehicle-models','member-inquiries'].includes(p)){upstream=p==='member-inquiries'?'vehicles/violations/orders':p;needsSession=true;}
 else if(write&&/^services\/onsite\/(MOBILE_CARWASH|PERIODIC_SERVICE|INSPECTION)\/estimate$/.test(p)){upstream=p;needsSession=true;}
 else if(write&&/^requests\/(repair|towing|carwash|maintenance|inspection)$/.test(p)){upstream=p;needsSession=true;}
 else if(write&&p==='requests/towing/estimate'){upstream=p;needsSession=true;}
 else if(path[0]==='requests'&&uuid.test(path[1]||'')&&((!write&&path.length===2)||(!write&&path.length===3&&['reservation','payment','tracking'].includes(path[2]))||(write&&path.length===4&&['reservation','payment'].includes(path[2])&&['wallet','checkout'].includes(path[3])))){upstream=p;needsSession=true;}
 else if(write&&p==='member-inquiries/checkout'){upstream='vehicles/violations/checkout';needsSession=true;}
 else if(path[0]==='member-inquiries'&&uuid.test(path[1]||'')&&((!write&&path.length===2)||(write&&path.length===3&&path[2]==='result'))){upstream='vehicles/violations/orders/'+path.slice(1).join('/');needsSession=true;}
 else if(!write&&p==='store/products'){upstream=p;}
 else if(p==='store/orders'){upstream=p;needsSession=true;}
 else if(path[0]==='store'&&path[1]==='orders'&&uuid.test(path[2]||'')&&((!write&&path.length===3)||(write&&path.length===4&&['checkout','cancel'].includes(path[3])))){upstream=p;needsSession=true;}
 else if(!write&&['hall/listings','hall/catalog'].includes(p)){upstream=p;}
 else if(!write&&path[0]==='hall'&&path[1]==='listings'&&path.length===3&&uuid.test(path[2])){upstream=p;}
 else if(p==='hall/mine'){upstream=p;needsSession=true;}
 else if(path[0]==='hall'&&path[1]==='mine'&&uuid.test(path[2]||'')&&((!write&&path.length===3)||(write&&path.length===4&&['captcha','publish'].includes(path[3]))||(write&&path.length===5&&path[3]==='captcha'&&path[4]==='solve'))){upstream=p;needsSession=true;}
 else if(p==='support/tickets'){upstream=p;needsSession=true;}
 else if(path[0]==='support'&&path[1]==='tickets'&&uuid.test(path[2]||'')&&((!write&&path.length===3)||(write&&path.length===4&&['messages','status'].includes(path[3])))){upstream=path.slice(0,path[3]==='status'?3:4).join('/');needsSession=true;if(path[3]==='status')upstreamMethod='PATCH';}
 else if(write&&p==='imports/requests'){upstream=p;needsSession=true;}
 else if(write&&path[0]==='imports'&&path[1]==='captcha'&&uuid.test(path[2]||'')&&(path.length===3||(path.length===4&&path[3]==='solve'))){upstream=p;needsSession=true;}
 else if(path[0]==='payments'&&path[1]==='checkouts'&&uuid.test(path[2]||'')&&((!write&&path.length===3)||(write&&path.length===4&&path[3]==='verify'))){upstream=p;needsSession=true;}
 else if(write&&p==='wallet/topups'){upstream=p;needsSession=true;}
 else if(write&&p==='inquiries/checkout')upstream='guest/vehicles/violations/checkout';
 else if(path[0]==='inquiries'&&uuid.test(path[1]||'')&&((!write&&path.length===2)||(write&&path.length===3&&['result','claim'].includes(path[2])))){
  guestId=path[1];upstream=`guest/vehicles/violations/orders/${guestId}${path[2]?'/'+path[2]:''}`;needsSession=path[2]==='claim';
 }else return failure('مسیر وب‌سرویس در دسترس نیست.',404);
 const session=req.cookies.get(sessionName)?.value;
 if(needsSession&&!session)return failure('برای این بخش وارد حساب شوید.',401);
 let body:Record<string,unknown>|undefined;
 if(write){try{const reader=req.body?.getReader();if(!reader)throw Error();const chunks:Uint8Array[]=[];let length=0;try{while(true){const {done,value}=await reader.read();if(done)break;length+=value.byteLength;if(length>(p.startsWith('support/tickets')?32768:8192)){await reader.cancel();return failure('درخواست بیش از حد بزرگ است.',413);}chunks.push(value);}}finally{reader.releaseLock();}const bytes=new Uint8Array(length);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}body=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));if(!body||Array.isArray(body)||typeof body!=='object')throw Error();}catch{return failure('اطلاعات درخواست معتبر نیست.',400);}}
 if(write&&p.startsWith('support/tickets')){
  if(p==='support/tickets'){
   if(!body||Object.keys(body).some(k=>!['department','subject','body'].includes(k))||!['TECHNICAL','ROADSIDE','HALL','MARKET','PAYMENTS','GENERAL'].includes(String(body.department))||typeof body.subject!=='string'||body.subject.trim().length<3||body.subject.length>150||typeof body.body!=='string'||body.body.trim().length<2||body.body.length>4000)return failure('اطلاعات تیکت معتبر نیست.',400);
  }else if(path[3]==='messages'){
   if(!body||Object.keys(body).some(k=>k!=='body')||typeof body.body!=='string'||body.body.trim().length<2||body.body.length>4000)return failure('متن پیام معتبر نیست.',400);
  }else if(path[3]==='status'&&(!body||Object.keys(body).some(k=>k!=='status')||!['OPEN','CLOSED'].includes(String(body.status))))return failure('وضعیت تیکت معتبر نیست.',400);
 }
 if(write&&/^requests\/(repair|towing|carwash|maintenance|inspection)$/.test(p)&&!validServiceRequest(path[1] as RequestKind,body!))return failure('اطلاعات خودرو، موقعیت یا گزینه‌های خدمت معتبر نیست.',400);
 if(write&&(p.endsWith('/checkout')&&p!=='inquiries/checkout'||p==='wallet/topups')&&process.env.WEBSITE_MEMBER_GATEWAY_RETURN_READY!=='true'&&!(p==='member-inquiries/checkout'&&body?.paymentMethod==='WALLET')&&!p.startsWith('store/orders/'))return failure('بازگشت درگاه به سایت هنوز توسط سرور فعال نشده است؛ در صورت موجودی از کیف پول استفاده کنید.',503);
 let accessToken:string|undefined;
 let attemptName:string|undefined;
 const finish=(response:NextResponse)=>{if(accessToken&&attemptName)response.cookies.set(attemptName,accessToken,{httpOnly:true,secure:req.nextUrl.protocol==='https:',sameSite:'lax',path:'/',maxAge:86400});return response;};
 if(p==='inquiries/checkout'){
  if(!uuid.test(String(body?.idempotencyKey||'')))return failure('شناسه درخواست معتبر نیست.',400);
  const key=`kc_attempt_${body!.idempotencyKey}`;attemptName=key;
  accessToken=req.cookies.get(key)?.value||randomBytes(32).toString('base64url');
  body={...body,accessToken};
 }
 const headers:Record<string,string>={'Accept':'application/json','Content-Type':'application/json'};
 if(session&&needsSession)headers.Authorization=`Bearer ${session}`;
 if(guestId){const token=req.cookies.get(guestName(guestId))?.value;if(!token)return failure('دسترسی سفارش در این مرورگر وجود ندارد یا منقضی شده است.',404);headers['X-Guest-Access-Token']=token;}
 try{
  const base=new URL(process.env.WEBSITE_API_ORIGIN||'https://api.khodrochare.ir');
  if(base.protocol!=='https:'||base.pathname!=='/'||base.username||base.password||base.search||base.hash)throw Error('invalid upstream');
  const target=new URL('/api/v1/'+upstream,base);
  if(['vehicle-models','locations/search'].includes(p)){const q=req.nextUrl.searchParams.get('q')||'';if(q.length>120)return failure('عبارت جستجو طولانی است.',400);target.searchParams.set('q',q);}
  if(p==='store/products'){for(const k of ['q','category','page','limit']){const v=req.nextUrl.searchParams.get(k);if(v!==null){if(v.length>120)return failure('جستجو طولانی است.',400);target.searchParams.set(k,v);}}}
  if(p==='hall/listings'){const q=req.nextUrl.searchParams.get('q')||'';if(q.length>120)return failure('عبارت جستجو طولانی است.',400);target.searchParams.set('q',q);const page=req.nextUrl.searchParams.get('page')||'1';if(!/^[1-9][0-9]{0,3}$/.test(page))return failure('شماره صفحه معتبر نیست.',400);target.searchParams.set('page',page);}
  if(p==='requests'){const page=req.nextUrl.searchParams.get('page')||'1';if(!/^[1-9][0-9]{0,3}$/.test(page))return failure('شماره صفحه معتبر نیست.',400);target.searchParams.set('page',page);}
  if(!write&&path[0]==='support'&&path.length===3){const before=req.nextUrl.searchParams.get('before');if(before){if(!uuid.test(before))return failure('شناسه پیام معتبر نیست.',400);target.searchParams.set('before',before);}}
  const result=await fetch(target,{method:upstreamMethod,headers,body:body?JSON.stringify(body):undefined,cache:'no-store',redirect:'error',signal:AbortSignal.timeout(25000)});
  if(p==='auth/logout'&&result.ok){const res=NextResponse.json({ok:true},{headers:noStore});res.cookies.set(sessionName,'',{httpOnly:true,sameSite:'lax',secure:req.nextUrl.protocol==='https:',maxAge:0,path:'/'});return res;}
  const raw=await result.text();if(raw.length>2097152)throw Error('response too large');
  const data=JSON.parse(raw);
  if(!result.ok)return finish(failure(result.status===401?'نشست شما معتبر نیست؛ دوباره وارد شوید.':result.status===503?'این خدمت در سرور فعلاً آماده نیست.':result.status===402?'پرداخت سفارش هنوز تأیید نشده است.':'عملیات انجام نشد؛ اطلاعات و وضعیت سفارش را بررسی کنید.',result.status));
  const cookie={httpOnly:true,secure:req.nextUrl.protocol==='https:',sameSite:'lax' as const,path:'/',maxAge:86400};
  if(p==='auth/verify'){
   if(typeof data.token!=='string'||data.user?.role!=='CUSTOMER')return failure('پاسخ ورود معتبر نیست.',502);
   const res=NextResponse.json({user:data.user},{headers:noStore});
   const expires=Date.parse(data.expiresAt);if(!Number.isFinite(expires)||expires<=Date.now())return failure('نشست منقضی است.',502);
   res.cookies.set(sessionName,data.token,{...cookie,maxAge:Math.min(86400,Math.floor((expires-Date.now())/1000))});return res;
  }
  if(guestId&&data.paymentStatus!=='VERIFIED')data.result=null;
  const res=NextResponse.json(data,{headers:noStore});
  if(accessToken&&body){
   res.cookies.set(`kc_attempt_${body.idempotencyKey}`,accessToken,cookie);
   if(uuid.test(data.orderId))res.cookies.set(guestName(data.orderId),accessToken,cookie);
  }
  return res;
 }catch{return finish(failure('ارتباط با سرور برقرار نشد. هیچ نتیجه یا پرداخت موفقی تأیید نشده است.',502));}
}
export {handle as GET,handle as POST};
