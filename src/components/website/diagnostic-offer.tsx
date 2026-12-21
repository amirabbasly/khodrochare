'use client';
import Image from 'next/image';
import {useEffect,useRef,useState} from 'react';
import {WebsiteFormHeading,ServiceFormIcon} from './service-form-icon';
import './website-services.css';
export function WebsiteDiagnosticOffer(){
 const[open,setOpen]=useState(false),dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{if(open)dialog.current?.showModal();},[open]);
 return <section className="website-services web-diagnostic-offer"><WebsiteFormHeading title="دیاگ سیار هوشمند" icon="tool"/><div className="website-service-card web-diagnostic-art"><span>پیشنهاد بلک فرایدی</span><Image src="/images/website/obd-diagnostic.png" width={1448} height={1086} alt="دستگاه دیاگ OBD-II خودرو چاره" sizes="(max-width:760px) 100vw, 55vw"/><small dir="ltr">Khodro Chare · OBD-II Diagnostic Tool</small></div><div className="website-service-card"><small>پیش‌نمایش ماژول</small><h2>یک دستگاه،<br/>چند قدم جلوتر از خودرویت</h2><p>دیاگ برای همهٔ خودروها، GPS و ریمپ؛ با امکانات هوش مصنوعی اپلیکیشن خودرو چاره.</p><ul><li>دیاگ همهٔ خودروها — عیب‌یابی و بررسی وضعیت خودرو</li><li>GPS — موقعیت‌یابی خودرو در اپلیکیشن</li><li>ریمپ و هوش مصنوعی — خدمات هوشمند از طریق اپلیکیشن خودرو چاره</li></ul><p>قیمت پیشنهاد بلک فرایدی</p><del>۱٬۱۵۰٬۰۰۰ تومان</del><h3>۵۵۹٬۰۰۰ تومان</h3><p><ServiceFormIcon name="shield" size={16}/> استفاده از امکانات این ماژول نیازمند خرید است.</p><button type="button" aria-haspopup="dialog" onClick={()=>setOpen(true)}>خرید دیاگ سیار</button><p>این ماژول در حال تکمیل است؛ فعلاً خرید و پرداختی انجام نمی‌شود.</p></div>{open&&<dialog ref={dialog} className="web-service-notice" aria-labelledby="diagnostic-pending-title" onCancel={e=>{e.preventDefault();setOpen(false);}}><h2 id="diagnostic-pending-title">این ماژول در حال تکمیل است</h2><p>این بخش در حال تکمیل است و به زودی فعال می‌شود.</p><button type="button" onClick={()=>setOpen(false)}>متوجه شدم</button></dialog>}</section>;
}
