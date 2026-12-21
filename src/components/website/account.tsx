'use client';
import Image from 'next/image';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useEffect,useState} from 'react';
import {websiteApi} from './api';
import {digits,safeWebsiteReturn} from '@/lib/website/validation';
import './website-services.css';
export function WebsiteLogin(){
 const[phone,setPhone]=useState(''),[code,setCode]=useState(''),[purpose,setPurpose]=useState('LOGIN'),[challenge,setChallenge]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState('');
 return <section className="website-services"><div className="website-service-card"><Image src="/images/khodrochare-brand-wordmark-dark.webp" alt="خودرو چاره" width={180} height={70}/><h1>ورود و ثبت‌نام در سایت</h1><p>برای ادامه، شماره همراه خود را وارد کنید.</p><form onSubmit={async e=>{e.preventDefault();if(busy)return;setBusy(true);setError('');try{if(!challenge){const r=await websiteApi<{challengeId:string}>('auth/request',{phone,purpose});setChallenge(r.challengeId);}else{await websiteApi('auth/verify',{challengeId:challenge,code,remember:false});window.location.assign(safeWebsiteReturn(new URLSearchParams(location.search).get('next')));}}catch(e){setError(e instanceof Error?e.message:'ورود انجام نشد.');}finally{setBusy(false);}}}>
 {!challenge?<><label>شماره همراه<input type="tel" dir="ltr" inputMode="tel" autoComplete="tel-national" value={phone} onChange={e=>setPhone(digits(e.target.value).replace(/\D/g,'').slice(0,11))} pattern="09[0-9]{9}" required/></label><label>نوع درخواست<select value={purpose} onChange={e=>setPurpose(e.target.value)}><option value="LOGIN">ورود به حساب موجود</option><option value="REGISTER">ثبت‌نام حساب جدید</option></select></label></>:<label>کد پیامک‌شده<input inputMode="numeric" dir="ltr" autoComplete="one-time-code" value={code} onChange={e=>setCode(digits(e.target.value).replace(/\D/g,'').slice(0,8))} required/></label>}
 <button disabled={busy}>{busy?'در حال بررسی…':challenge?'تأیید و ادامه':'دریافت کد تأیید'}</button></form>{error&&<p className="website-error" role="alert">{error}</p>}{challenge&&<button className="website-secondary" onClick={()=>{setChallenge('');setCode('');}}>تغییر شماره یا نوع درخواست</button>}<p><Link href="/">بازگشت به سایت</Link></p></div></section>;
}
export function WebsiteAccount({wallet=false}:{wallet?:boolean}){
 const router=useRouter();
 const[data,setData]=useState<{fullName?:string;phone?:string;balanceToman?:number;mode?:string;entries?:{id:string;amountToman:number;createdAt:string;mode:string}[]}|null>(null),[error,setError]=useState('');
 useEffect(()=>{let active=true;websiteApi<NonNullable<typeof data>>(wallet?'wallet':'me').then(v=>{if(active)setData(v);}).catch(e=>{if(active)setError(e.message);});return()=>{active=false;};},[wallet]);
 return <section className="website-services"><div className="website-service-card"><h1>{wallet?'کیف پول سایت':'پروفایل سایت'}</h1>{error?<><p role="alert" className="website-error">{error}</p><Link href={'/login?next='+encodeURIComponent(wallet?'/account/wallet':'/account')}>ورود به حساب</Link></>:!data?<p role="status">در حال دریافت اطلاعات…</p>:wallet?<><p>موجودی واقعی: {data.balanceToman?.toLocaleString('fa-IR')} تومان</p><ul>{data.entries?.filter(e=>e.mode==='live').map(e=><li key={e.id}>{e.amountToman.toLocaleString('fa-IR')} تومان ـ {new Date(e.createdAt).toLocaleDateString('fa-IR')}</li>)}</ul><p>شارژ آنلاین کیف پول در این نسخه وب تا تنظیم مسیر بازگشت درگاه فعال نشده است.</p></>:<><p>{data.fullName}</p><p dir="ltr">{data.phone}</p><Link href="/account/wallet">کیف پول و سوابق مالی</Link><p><Link href="/vehicle-inquiries/traffic-fines">استعلام خلافی در سایت</Link></p><button onClick={async()=>{await websiteApi('auth/logout',{});router.push('/login');router.refresh();}}>خروج از حساب سایت</button></>}</div></section>;
}
