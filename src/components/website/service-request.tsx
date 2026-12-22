'use client';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import {ServiceFormIcon,WebsiteFormHeading} from './service-form-icon';
import {useEffect,useRef,useState} from 'react';
import {useRouter} from 'next/navigation';
import {WebsiteServiceNotice} from './service-notice';
import {WebsiteVehicleSearch} from './vehicle-search';
import {WebsitePlate} from './iran-plate';
import {websiteApi,WebsiteApiError} from './api';
import {emptyPlate,plateValue,type PlateParts} from '@/lib/website/validation';
import {onsiteKinds,type RequestKind,uuidPattern} from '@/lib/website/service-catalog';
import './website-services.css';
type LocationValue={latitude:string;longitude:string;label:string};
type Draft={vehicleModelId?:string;vehicleName:string;plate:PlateParts;origin:LocationValue;destination:LocationValue;problem:string;transportKind:string;heavyTraffic:boolean;rainOrSnow:boolean;hasExtraLoad:boolean;vehicleClass:string;options:string[]};
type Catalog={version:string;city:string;checkedAt:string;services:Record<string,{code:string;name:string;estimated?:boolean}[]>};
const WebsiteLocationMap=dynamic(()=>import('./location-map').then(m=>m.WebsiteLocationMap),{ssr:false,loading:()=> <div className="website-map-loading" role="status">در حال آماده‌سازی نقشه…</div>});
const blank=():LocationValue=>({latitude:'',longitude:'',label:''});
export function LocationFields({label,value,onChange}:{label:string;value:LocationValue;onChange:(p:LocationValue)=>void}){
 return <fieldset className="web-location"><legend><ServiceFormIcon name="pin"/>{label}</legend><WebsiteLocationMap origin={value} label="نقشه انتخاب موقعیت خودرو" onPick={(_,point)=>onChange(point)}/></fieldset>;
}
export function WebsiteServiceRequest({kind,title,slug,standalone=false}:{kind:RequestKind;title:string;slug:string;standalone?:boolean}){
 const router=useRouter(),lock=useRef(false),key='kc_web_service_'+slug;
 const[form,setForm]=useState<Draft>({vehicleName:'',plate:{...emptyPlate},origin:blank(),destination:blank(),problem:'',transportKind:slug==='flatbed-carrier'?'FLATBED':'NISSAN',heavyTraffic:false,rainOrSnow:false,hasExtraLoad:false,vehicleClass:'SEDAN',options:onsiteKinds[kind]?[kind==='inspection'?'FULL_INSPECTION':kind==='maintenance'?'ENGINE_OIL':'FULL']:[]});
 const[noticeOpen,setNoticeOpen]=useState(true),[entryFee,setEntryFee]=useState<{enabled:boolean;amount:number|null}|null>(null);
 const[hydrated,setHydrated]=useState(false),[member,setMember]=useState(false),[auth,setAuth]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(''),[catalog,setCatalog]=useState<Catalog|null>(null),[quote,setQuote]=useState<{priceToman:number;pricingBreakdown?:{requiresAgreement?:boolean}}|null>(null),[quoteKey,setQuoteKey]=useState(''),[uncertain,setUncertain]=useState(false);
 const onsite=onsiteKinds[kind];
 useEffect(()=>{let active=true;const t=setTimeout(()=>{try{const d=JSON.parse(sessionStorage.getItem(key)||'null');if(d?.expires>Date.now()&&d.form?.origin&&d.form?.plate){setForm(d.form);setUncertain(d.uncertain===true);}}catch{}setHydrated(true);},0);websiteApi('me').then(()=>{if(active)setMember(true);}).catch(()=>{});return()=>{active=false;clearTimeout(t);};},[key]);
 useEffect(()=>{if(!member||!onsite)return;let active=true;websiteApi<Catalog>('services/onsite').then(c=>{if(active)setCatalog(c);}).catch(e=>{if(active)setError(e.message);});return()=>{active=false;};},[member,onsite]);
 useEffect(()=>{if(!hydrated)return;try{sessionStorage.setItem(key,JSON.stringify({form,uncertain,expires:Date.now()+30*60*1000}));}catch{}},[form,uncertain,hydrated,key]);
 useEffect(()=>{if(!member)return;let active=true;const code=kind==='towing'?'TOWING':kind==='repair'?'REPAIR':onsite;websiteApi<{enabled?:boolean;items?:{service:string;amountToman:number}[]}>('services/entry-fees').then(data=>{if(active)setEntryFee({enabled:!!data.enabled,amount:data.items?.find(item=>item.service===code)?.amountToman??null});}).catch(()=>{});return()=>{active=false;};},[member,kind,onsite]);
 function update(next:Draft){setForm(next);setQuote(null);setQuoteKey('');setError('');}
 function payload(){const plate=plateValue(form.plate);if(!plate)throw Error('همه قسمت‌های پلاک را کامل کنید.');const point=(p:LocationValue)=>{if(!p.latitude.trim()||!p.longitude.trim())throw Error('موقعیت را انتخاب کنید.');const latitude=Number(p.latitude),longitude=Number(p.longitude);if(!Number.isFinite(latitude)||!Number.isFinite(longitude)||Math.abs(latitude)>90||Math.abs(longitude)>180)throw Error('مختصات موقعیت معتبر نیست.');return{latitude,longitude};};if(kind==='towing'&&!form.vehicleModelId)throw Error('نام خودرو را از نتایج جست‌وجو انتخاب کنید.');return {vehicleName:form.vehicleName.trim(),...(form.vehicleModelId?{vehicleModelId:form.vehicleModelId}:{}),vehiclePlate:plate,origin:point(form.origin),...(kind==='towing'?{destination:point(form.destination),transportKind:form.transportKind,heavyTraffic:form.heavyTraffic,rainOrSnow:form.rainOrSnow,hasExtraLoad:form.hasExtraLoad}:{problem:(title+' — '+form.problem).slice(0,2000)}),...(onsite?{vehicleClass:form.vehicleClass,options:form.options,tariffVersion:catalog?.version}:{})};}
 async function action(create:boolean){if(lock.current||uncertain)return;setError('');if(!member){setAuth(true);return;}lock.current=true;setBusy(true);try{if(entryFee?.enabled&&entryFee.amount===null)throw Error('مبلغ ورودی این خدمت هنوز توسط مدیر تعیین نشده است.');const body=payload();if(create){if((onsite||kind==='towing')&&(!quote||quoteKey!==JSON.stringify(body)))throw Error('ابتدا برآورد جدید سرور را دریافت و بررسی کنید.');setUncertain(true);try{sessionStorage.setItem(key,JSON.stringify({form,uncertain:true,expires:Date.now()+1800000}));}catch{}const result=await websiteApi<{id:string}>('requests/'+kind,body);if(!uuidPattern.test(result.id))throw Error('پاسخ ثبت قابل تأیید نیست.');sessionStorage.removeItem(key);router.push('/requests/'+result.id);}else{const result=await websiteApi<{priceToman:number}>(onsite?'services/onsite/'+onsite+'/estimate':'requests/towing/estimate',onsite?{vehicleClass:form.vehicleClass,options:form.options,tariffVersion:catalog?.version}:body);setQuote(result);setQuoteKey(JSON.stringify(body));}}catch(e){if(e instanceof WebsiteApiError&&[400,401,402,403,404,409,413,415,422,429].includes(e.status))setUncertain(false);setError((e as Error).message);}finally{lock.current=false;setBusy(false);}}
 const serviceIcon=kind==='towing'?'route':kind==='carwash'?'water':kind==='maintenance'?'calendar':kind==='inspection'?'shield':'tool';
 return <section id="online-request" className="website-services web-request web-service-workflow" aria-label={'فرم '+title}>
  <WebsiteFormHeading title={standalone?title:title+'؛ درخواست آنلاین'} icon={serviceIcon} level={standalone?1:2}/>
  <div className="web-request-hero"><Image src="/images/website/service-request-hero.jpg" alt="" fill sizes="(min-width: 1200px) 1180px, 100vw" priority/></div>
  <div className="website-service-card web-request-surface">
   <div className="web-request-intro"><span className="web-request-kicker"><ServiceFormIcon name={serviceIcon} size={17}/>درخواست خدمت</span><h2>{onsite?'خودرو و خدمات موردنیاز را مشخص کن':'خودرو و مشکل را مشخص کن'}</h2><p>{kind==='towing'?'مبدأ و مقصد را با نام شهر و خیابان پیدا کن.':'موقعیت دریافت خدمت را روی نقشه انتخاب کن؛ بقیه‌اش با ما.'}</p></div>

   <form onSubmit={e=>{e.preventDefault();void action(true);}}><fieldset className="web-request-grid" disabled={busy||!hydrated||uncertain}>
    <legend className="web-visually-hidden">اطلاعات درخواست خدمت</legend>
    <div className="web-request-location"><div className="web-section-title"><span><ServiceFormIcon name="pin"/></span><div><h3>موقعیت دریافت خدمت</h3><small>روی نقشه بزنید یا موقعیت خود را پیدا کنید</small></div></div><WebsiteLocationMap origin={form.origin} destination={kind==='towing'?form.destination:undefined} disabled={busy||!hydrated||uncertain} onPick={(point,value)=>update({...form,[point]:value})}/><p className="web-location-privacy"><ServiceFormIcon name="shield" size={16}/>موقعیت شما فقط برای بررسی و انجام خدمت استفاده می‌شود.</p></div>
    <div className="web-request-fields">

     {kind==='towing'?<WebsiteVehicleSearch value={form.vehicleName} modelId={form.vehicleModelId} onChange={vehicleName=>update({...form,vehicleName,vehicleModelId:undefined})} onSelect={model=>update({...form,vehicleName:model.name,vehicleModelId:model.id})}/>:<label><span className="web-field-label"><ServiceFormIcon name="car"/>خودروی شما</span><input required minLength={2} maxLength={100} value={form.vehicleName} onChange={e=>update({...form,vehicleName:e.target.value})} placeholder="نام خودرو"/></label>}
     <WebsitePlate value={form.plate} onChange={plate=>update({...form,plate})}/>
     {kind==='towing'?<><label><span className="web-field-label"><ServiceFormIcon name="route"/>نوع حمل خودرو</span><select value={form.transportKind} onChange={e=>update({...form,transportKind:e.target.value})}><option value="NISSAN">نیسان جرثقیل</option><option value="FLATBED">کفی خودروبر</option></select></label><div className="web-service-options">{(['heavyTraffic','rainOrSnow','hasExtraLoad'] as const).map((k,i)=><label className="web-check" key={k}><input type="checkbox" checked={form[k]} onChange={e=>update({...form,[k]:e.target.checked})}/><ServiceFormIcon name={i===1?'water':'route'} size={18}/>{['ترافیک سنگین (۲۰٪ اضافه)','برف یا باران (۲۰٪ اضافه)','خودرو بار یا وزن اضافه دارد (توافقی)'][i]}</label>)}</div></>:null}
     {onsite&&<><h3>انتخاب خدمات</h3>{kind!=='maintenance'&&<label><span className="web-field-label"><ServiceFormIcon name="car"/>اندازه خودرو</span><select value={form.vehicleClass} onChange={e=>update({...form,vehicleClass:e.target.value})}><option value="HATCHBACK">هاچ‌بک و کوچک</option><option value="SEDAN">سواری سدان</option><option value="SUV">شاسی‌بلند</option></select></label>}{catalog?<fieldset className="web-service-options"><legend>گزینه‌های خدمت ـ {catalog.city}</legend>{catalog.services[onsite]?.map(item=><label className="web-check" key={item.code}><input type={kind==='inspection'?'radio':'checkbox'} name="service-options" checked={form.options.includes(item.code)} onChange={e=>update({...form,options:kind==='inspection'?[item.code]:e.target.checked?[...form.options.filter(c=>kind==='carwash'&&['FULL','EXTERIOR','INTERIOR'].includes(item.code)?!['FULL','EXTERIOR','INTERIOR'].includes(c):true),item.code]:form.options.filter(c=>c!==item.code)})}/><ServiceFormIcon name={serviceIcon} size={18}/>{item.name}{item.estimated&&<small> · تعرفهٔ پیشنهادی خودروچاره</small>}</label>)}</fieldset>:<p className="web-inline-notice"><ServiceFormIcon name="shield" size={18}/>برای دریافت گزینه‌ها و تعرفه واقعی <Link href={'/login?next='+encodeURIComponent('/online/'+slug)}>وارد حساب شوید</Link>.</p>}</>}
     {entryFee?.enabled&&<p className="web-inline-notice">{entryFee.amount!==null?`ورودی رزرو و اجرت: ${entryFee.amount.toLocaleString('fa-IR')} تومان؛ هزینه توافقی نهایی به آن اضافه می‌شود. پس از ثبت اولیه، پرداخت آنلاین رزرو لازم است.`:'مبلغ ورودی این خدمت هنوز توسط مدیر تعیین نشده است.'}</p>}
     {kind==='maintenance'&&<p className="web-inline-notice"><strong>اجرت تعویض: رایگان</strong> فقط لوازم مصرفی محاسبه می‌گردد؛ نوع، برند و مبلغ لوازم پس از بررسی خودرو و با تأیید شما نهایی می‌شود.</p>}
     {kind==='repair'&&<p className="web-inline-notice">ورودی تعمیر در محل برای همه خودروها ۸۰۰٬۰۰۰ تومان است. هزینه قطعات پس از بررسی خودرو جداگانه محاسبه می‌شود.</p>}
     {kind==='towing'&&<p className="web-inline-notice">ورودی و کرایه هر کیلومتر بر اساس گروه خودرو محاسبه می‌شود. بین ساعت ۰۰ تا ۰۶ به وقت تهران ۲۰٪ اضافه می‌شود؛ درصد شرایط ویژه با هم جمع می‌شوند. خودروهای فاقد تعرفه مشخص، توافقی هستند.</p>}
     {kind!=='towing'&&<label><span className="web-field-label"><ServiceFormIcon name="tool"/>{onsite?'توضیحات تکمیلی (اختیاری)':'مشکل خودرو'}</span><textarea value={form.problem} placeholder={onsite?'زمان مناسب، شرایط محل یا توضیحات بیشتر…':'مثلاً: ماشین روشن نمی‌شود یا پنچر شده‌ام...'} maxLength={2000} required={kind==='repair'} minLength={kind==='repair'?3:undefined} rows={4} onChange={e=>update({...form,problem:e.target.value})}/></label>}
    </div>

    <div className="web-request-review">
     {(onsite||kind==='towing')&&<button type="button" className="website-secondary" onClick={()=>void action(false)}><ServiceFormIcon name="wallet"/>دریافت برآورد از سرور</button>}
     {quote&&<p className="web-inline-notice" role="status"><ServiceFormIcon name="wallet"/>برآورد سرور: <strong>{quote.priceToman.toLocaleString('fa-IR')} تومان</strong>؛ مبلغ ورودی، لوازم و تسویه نهایی طبق پاسخ سفارش مشخص می‌شود.</p>}

     <button className="web-request-submit" type="submit" disabled={!!entryFee?.enabled&&entryFee.amount===null} aria-busy={busy}><span>{busy?'در حال ارتباط با سرور…':'ثبت درخواست خدمت'}</span><ServiceFormIcon name="arrow"/></button>
    </div>
   </fieldset></form>
   {auth&&!member&&<div className="web-auth-prompt" role="status"><p>برای ثبت و حفاظت از اطلاعات این سفارش وارد شوید. اطلاعات فرم تا ۳۰ دقیقه در همین تب حفظ می‌شود.</p><Link className="web-action-link" href={'/login?next='+encodeURIComponent('/online/'+slug)}>ورود یا ثبت‌نام و ادامه</Link><button className="website-secondary" onClick={()=>setAuth(false)}>انصراف و ویرایش</button></div>}
   {uncertain&&<p role="status">برای جلوگیری از سفارش تکراری، ارسال مجدد متوقف شده است. <Link href="/requests">سوابق درخواست‌ها را بررسی کنید</Link>. دریافت نکردن پاسخ به معنی ثبت نشدن سفارش نیست؛ در صورت ابهام با پشتیبانی تماس بگیرید.</p>}{error&&<p className="website-error" role="alert">{error}</p>}
  </div>
  {noticeOpen&&<WebsiteServiceNotice kind={kind} onClose={()=>setNoticeOpen(false)}/>}
 </section>;
}
