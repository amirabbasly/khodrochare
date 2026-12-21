'use client';
import {useEffect,useRef} from 'react';
import {ServiceFormIcon} from './service-form-icon';
export function WebsiteServiceNotice({kind,onClose}:{kind:string;onClose:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const node=ref.current,previous=document.activeElement as HTMLElement|null;node?.showModal();return()=>{node?.close();previous?.focus();};},[]);
 const inspection=kind==='inspection';
 return <dialog ref={ref} className="web-service-notice" aria-labelledby="web-service-notice-title" dir="rtl" onCancel={e=>{e.preventDefault();if(!inspection)onClose();}}><ServiceFormIcon name="shield" size={28}/><h2 id="web-service-notice-title">{inspection?'انتخاب کارشناسی خودرو':kind==='maintenance'?'سرویس دوره‌ای در محل':'نکته مهم امنیتی'}</h2>{inspection?<><button type="button" onClick={onClose}>کارشناسی خودرو با گارانتی خودرو چاره</button><button type="button" className="website-secondary" disabled>کارشناسی رایگان تا فروش ۲۴ ساعته <small>به‌زودی</small></button></>:<>{kind==='maintenance'&&<p>فقط لوازم محاسبه می‌گردد و اجرت تعویض رایگان است.</p>}<p>برای امنیت و آرامش شما، لطفاً فقط از امدادگرانی استفاده کنید که آرم و علائم رسمی خودرو چاره را دارند. تنها خدمات این امدادگران شامل گارانتی، پیگیری و حمایت کامل شرکت است؛ لطفاً از پذیرش امدادگران آزاد و بدون نشان خودداری کنید.</p><button type="button" onClick={onClose}>فهمیدم</button></>}</dialog>;
}
