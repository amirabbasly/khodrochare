import {NextRequest,NextResponse} from 'next/server';
import {uuidPattern} from '@/lib/website/service-catalog';
export const runtime='nodejs';
const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'};
const fail=(error:string,status:number)=>NextResponse.json({error},{status,headers});
export async function POST(req:NextRequest,{params}:{params:Promise<{id:string}>}){
 const allowed=new Set((process.env.WEBSITE_ALLOWED_ORIGINS||'').split(',').map(x=>x.trim()).filter(Boolean));allowed.add(req.nextUrl.origin);
 if(!req.headers.get('origin')||!allowed.has(req.headers.get('origin')!))return fail('مبدأ درخواست مجاز نیست.',403);
 const token=req.cookies.get('kc_web_session')?.value;if(!token)return fail('برای بارگذاری وارد حساب شوید.',401);
 const{id}=await params;if(!uuidPattern.test(id))return fail('شناسه آگهی معتبر نیست.',400);
 const size=Number(req.headers.get('content-length'));if(!size||size>6*1024*1024)return fail('تصویر باید کمتر از ۵ مگابایت باشد.',413);
 try{const form=await req.formData(),file=form.get('file');if(!(file instanceof File)||file.size>5*1024*1024||file.size===0||!['image/jpeg','image/png','image/webp'].includes(file.type)||[...form.keys()].some(k=>k!=='file')||form.getAll('file').length!==1)return fail('یک تصویر JPEG، PNG یا WebP تا ۵ مگابایت انتخاب کنید.',400);
  const base=new URL(process.env.WEBSITE_API_ORIGIN||'https://api.khodrochare.ir');if(base.protocol!=='https:'||base.pathname!=='/'||base.username||base.password||base.search||base.hash)throw Error();
  const upload=new FormData();upload.set('file',file,'vehicle.'+(file.type==='image/jpeg'?'jpg':file.type==='image/png'?'png':'webp'));
  const result=await fetch(new URL('/api/v1/hall/mine/'+id+'/photos',base),{method:'POST',headers:{Authorization:'Bearer '+token},body:upload,redirect:'error',cache:'no-store',signal:AbortSignal.timeout(30000)});
  if(!result.ok)return fail('تصویر پذیرفته نشد؛ دسترسی آگهی، حجم و قالب تصویر را بررسی کنید.',result.status);
  const data=await result.json();return NextResponse.json({id:data.id},{headers});
 }catch{return fail('بارگذاری تأیید نشد؛ پیش از تلاش مجدد وضعیت آگهی را بررسی کنید.',502);}
}
