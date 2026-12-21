import {NextRequest,NextResponse} from 'next/server';
import {randomBytes} from 'node:crypto';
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
 let upstream='',needsSession=false,guestId:string|undefined;
 if(write&&['auth/request','auth/verify'].includes(p))upstream=p==='auth/request'?'auth/customers/otp/request':'auth/customers/otp/verify';
 else if(!write&&['me','wallet'].includes(p)){upstream=p;needsSession=true;}
 else if(write&&p==='auth/logout'){upstream='auth/logout';needsSession=true;}
 else if(write&&p==='inquiries/checkout')upstream='guest/vehicles/violations/checkout';
 else if(path[0]==='inquiries'&&uuid.test(path[1]||'')&&((!write&&path.length===2)||(write&&path.length===3&&['result','claim'].includes(path[2])))){
  guestId=path[1];upstream=`guest/vehicles/violations/orders/${guestId}${path[2]?'/'+path[2]:''}`;needsSession=path[2]==='claim';
 }else return failure('مسیر وب‌سرویس در دسترس نیست.',404);
 const session=req.cookies.get(sessionName)?.value;
 if(needsSession&&!session)return failure('برای این بخش وارد حساب شوید.',401);
 let body:Record<string,unknown>|undefined;
 if(write){try{const text=await req.text();if(text.length>8192)return failure('درخواست بیش از حد بزرگ است.',413);body=JSON.parse(text);if(!body||Array.isArray(body)||typeof body!=='object')throw Error();}catch{return failure('اطلاعات درخواست معتبر نیست.',400);}}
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
  const result=await fetch(new URL('/api/v1/'+upstream,base),{method:req.method,headers,body:body?JSON.stringify(body):undefined,cache:'no-store',redirect:'error',signal:AbortSignal.timeout(25000)});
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
