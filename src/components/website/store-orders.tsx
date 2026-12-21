'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {websiteApi} from './api';
export function WebsiteStoreOrders(){
 const[items,setItems]=useState<{id:string;status:string;totalToman:number;createdAt:string}[]|null>(null),[error,setError]=useState('');
 useEffect(()=>{let active=true;websiteApi<{items:NonNullable<typeof items>}>('store/orders').then(r=>{if(active)setItems(r.items);}).catch(e=>{if(active)setError(e.message);});return()=>{active=false;};},[]);
 return <section className="website-services"><div className="website-service-card"><h1>سفارش‌های فروشگاه من</h1>{!items&&!error&&<p role="status">در حال دریافت سفارش‌ها…</p>}{items?.length===0&&<p>سفارشی در صفحه اول سابقه دریافت نشد.</p>}{items?.map(o=><article className="web-order" key={o.id}><h2>سفارش <bdi>{o.id}</bdi></h2><p>وضعیت سرور: {o.status}</p><p>مبلغ سفارش: {o.totalToman.toLocaleString('fa-IR')} تومان</p><p>{new Date(o.createdAt).toLocaleString('fa-IR')}</p></article>)}{error&&<><p className="website-error" role="alert">{error}</p><Link href="/login?next=%2Forders">ورود به حساب و مشاهده سفارش‌ها</Link></>}<p><Link href="/store">بازگشت به فروشگاه</Link></p></div></section>;
}
