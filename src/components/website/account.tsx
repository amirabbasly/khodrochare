'use client';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useEffect,useState} from 'react';
import {websiteApi} from './api';
import './website-services.css';
import {WebsiteWalletTopup} from './wallet-topup';
export {WebsiteLogin} from './login-form';
export function WebsiteAccount({wallet=false}:{wallet?:boolean}){
 const router=useRouter();
 const[data,setData]=useState<{fullName?:string;phone?:string;balanceToman?:number;minimumGatewayAmountToman?:number;mode?:string;entries?:{id:string;amountToman:number;createdAt:string;mode:string}[]}|null>(null),[error,setError]=useState('');
 useEffect(()=>{let active=true;websiteApi<NonNullable<typeof data>>(wallet?'wallet':'me').then(v=>{if(active)setData(v);}).catch(e=>{if(active)setError(e.message);});return()=>{active=false;};},[wallet]);
 return <section className="website-services"><div className="website-service-card"><h1>{wallet?'کیف پول سایت':'پروفایل سایت'}</h1>{error?<><p role="alert" className="website-error">{error}</p><Link href={'/login?next='+encodeURIComponent(wallet?'/account/wallet':'/account')}>ورود به حساب</Link></>:!data?<p role="status">در حال دریافت اطلاعات…</p>:wallet?<><p>موجودی واقعی: {data.balanceToman?.toLocaleString('fa-IR')} تومان</p><ul>{data.entries?.filter(e=>e.mode==='live').map(e=><li key={e.id}>{e.amountToman.toLocaleString('fa-IR')} تومان ـ {new Date(e.createdAt).toLocaleDateString('fa-IR')}</li>)}</ul>{typeof data.minimumGatewayAmountToman==='number'&&<WebsiteWalletTopup minimum={data.minimumGatewayAmountToman}/>}<p>شارژ درگاه به فعال‌سازی بازگشت وب در سرور نیاز دارد؛ تا آن زمان پرداخت جدید آغاز نمی‌شود.</p></>:<><p>{data.fullName}</p><p dir="ltr">{data.phone}</p><Link href="/account/wallet">کیف پول و سوابق مالی</Link><p><Link href="/requests">درخواست‌های امداد و خدمات من</Link></p><p><Link href="/orders">سفارش‌های فروشگاه من</Link></p><p><Link href="/online/create-listing">ثبت و پیگیری آگهی‌های من</Link></p><p><Link href="/support">ثبت شکایات و تیکت‌های من</Link></p><p><Link href="/services/catalog">همه خدمات سایت</Link></p><p><Link href="/vehicle-inquiries/traffic-fines">استعلام خلافی در سایت</Link></p><button onClick={async()=>{await websiteApi('auth/logout',{});try{for(const key of Object.keys(sessionStorage))if(key.startsWith('kc_web_'))sessionStorage.removeItem(key);}catch{}router.push('/login');router.refresh();}}>خروج از حساب سایت</button></>}</div></section>;
}
