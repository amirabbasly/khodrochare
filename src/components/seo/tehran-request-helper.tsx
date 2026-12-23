'use client';
import {useState} from 'react';
import Link from 'next/link';
import {tehranRequestSymptoms,tehranRequestPlaces,tehranRequestAdvice} from '@/content/tehran-request-helper';

/** Optional preparation only: never posts an order or stores a customer's location. */
export function TehranRequestHelper(){
 const [symptom,setSymptom]=useState('unknown');const [place,setPlace]=useState('street');const [copied,setCopied]=useState(false);
 const advice=tehranRequestAdvice(symptom,place);
 async function copy(){try{await navigator.clipboard.writeText(advice.text);setCopied(true);}catch{setCopied(false);}}
 return <div data-tehran-request-helper className="space-y-5">
  <p>این ابزار فقط مسیر گفت‌وگو و اطلاعات لازم را پیشنهاد می‌کند؛ تشخیص فنی، تأیید ایمنی حرکت، قیمت یا سفارش نیست. انتخاب‌ها به سرور ارسال و روی دستگاه ذخیره نمی‌شوند. برای ثبت واقعی، فرم خدمت را جدا تکمیل کنید.</p>
  <noscript><p>برای استفاده از انتخاب‌گر، جاوااسکریپت لازم است؛ راهنما و لینک فرم پیش‌فرض زیر و فهرست خدمات این صفحه بدون آن هم در دسترس‌اند.</p></noscript>
  <div className="grid gap-4 sm:grid-cols-2">
   <label className="block font-bold">وضعیت قابل مشاهده<select className="mt-2 block min-h-12 w-full rounded-lg border border-slate-300 bg-white p-3 text-ink" value={symptom} onChange={e=>{setSymptom(e.target.value);setCopied(false);}}>{tehranRequestSymptoms.map(item=><option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
   <label className="block font-bold">نوع محل توقف<select className="mt-2 block min-h-12 w-full rounded-lg border border-slate-300 bg-white p-3 text-ink" value={place} onChange={e=>{setPlace(e.target.value);setCopied(false);}}>{tehranRequestPlaces.map(item=><option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
  </div>
  <div aria-live="polite" aria-atomic="true" className="rounded-xl border border-slate-200 bg-slate-50 p-4" data-tehran-request-advice>
   <h3 className="font-black text-ink">{advice.symptom.title}</h3><p>{advice.symptom.note}</p><p>{advice.place.note}</p>
   {advice.symptom.service&&<><p className="mt-3 font-bold">الگوی گفت‌وگو؛ جای خالی اطلاعات واقعی را هنگام تماس تکمیل کنید</p><p data-tehran-request-script>{advice.text}</p></>}
  </div>
  {advice.symptom.service&&<div className="flex flex-wrap items-center gap-3"><Link prefetch={false} href={'/online/'+advice.symptom.service} className="landing-action-primary">رفتن به فرم واقعی خدمت</Link><Link prefetch={false} href={advice.symptom.guide!} className="font-bold underline">محدودیت‌ها و راهنمای این خدمت</Link><button type="button" className="min-h-11 rounded-lg border border-slate-300 px-4 font-bold" onClick={()=>void copy()}>کپی الگوی گفت‌وگو</button><span role="status">{copied?'متن کپی شد؛ هیچ درخواستی ثبت نشده است.':''}</span></div>}
  <p className="text-xs">پلاک، شماره تماس، شناسه سفارش و نشانی دقیق را در این ابزار یا کانال عمومی وارد نکنید. الگو بدون این اطلاعات ساخته می‌شود و برای پیگیری سفارش کاربرد ندارد.</p>
 </div>;
}
