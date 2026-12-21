'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {useEffect,useState} from 'react';
import {websiteApi} from './api';
import {uuidPattern} from '@/lib/website/service-catalog';
import './website-services.css';
const LegacyReturn=dynamic(()=>import('@/customer-app/components/PaymentReturn').then(m=>m.PaymentReturn));
export function WebsitePaymentReturnRouter(){
 const[website,setWebsite]=useState<boolean|null>(null),[id,setId]=useState(''),[error,setError]=useState(''),[data,setData]=useState<{status:string;mode:string;amountToman:number;violationOrderId?:string}|null>(null);
 useEffect(()=>{const timer=setTimeout(()=>{const checkout=new URLSearchParams(location.search).get('checkout');let saved='';try{saved=sessionStorage.getItem('kc_web_checkout')||'';}catch{}const web=!!checkout&&checkout===saved&&uuidPattern.test(checkout);setWebsite(web);if(web)setId(checkout!);},0);return()=>clearTimeout(timer);},[]);
 useEffect(()=>{if(!id)return;let active=true;websiteApi<NonNullable<typeof data>>('payments/checkouts/'+id).then(r=>{if(active)setData(r);}).catch(e=>{if(active)setError(e.message);});return()=>{active=false;};},[id]);
 if(website===null)return <p role="status">در حال بررسی مسیر پرداخت…</p>;
 if(!website)return <LegacyReturn/>;
 return <main className="website-services"><section className="website-service-card"><h1>وضعیت پرداخت سایت</h1>{data?<><p>وضعیت تأییدشده از سرور: <strong>{data.status}</strong></p><p>مبلغ: {data.amountToman.toLocaleString('fa-IR')} تومان</p><p>{data.mode==='live'&&data.status==='VERIFIED'?'پرداخت واقعی توسط سرور تأیید شده است.':'پرداخت موفق واقعی هنوز تأیید نشده است.'}</p>{data.violationOrderId&&<Link href="/vehicle-inquiries/license-points">بازگشت به استعلام و دریافت نتیجه</Link>}</>:<p role="status">در حال دریافت وضعیت از سرور…</p>}<button onClick={async()=>{setError('');try{setData(await websiteApi('payments/checkouts/'+id));}catch(e){setError((e as Error).message);}}}>به‌روزرسانی وضعیت</button>{error&&<p className="website-error" role="alert">{error}</p>}<p><Link href="/requests">پیگیری درخواست‌های خدمات</Link></p><p><Link href="/account/wallet">کیف پول و گردش حساب</Link></p></section></main>;
}
