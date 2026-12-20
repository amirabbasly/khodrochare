"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BrandMark, Icon } from "./home-ui";
import "./reference-layout.css";
import "./akam-source-alignment.css";
import { ReferenceServiceIcon } from "./reference-service-icon";
const groups = [
 {title:"خرید خودرو",links:[["آخرین آگهی‌های خودرو","/#latest-car-listings"],["تالار خودرو","/car-market"]]},
 {title:"فروش خودرو",links:[["ثبت آگهی رایگان","/panel?next=%2Fpanel%2Fhome%3Fview%3Dhall"],["کارشناسی تا فروش","/contact"]]},
 {title:"استعلام خودرو",links:[["خلافی خودرو","/vehicle-inquiries/traffic-fines"],["عوارض آزادراهی","/vehicle-inquiries/freeway-tolls"],["نمره منفی گواهینامه","/vehicle-inquiries/license-points"]]},
 {title:"مجله و آموزش",links:[["مجله خودرو چاره","/blog"],["راهنمای خدمات","/services"]]},
 {title:"درباره ما",links:[["درباره خودرو چاره","/about"],["تماس با ما","/contact"]]},
];
export function ReferenceHeader(){
 const [mobile,setMobile]=useState(false),[dark,setDark]=useState(false);
 const trigger=useRef<HTMLButtonElement>(null),panel=useRef<HTMLElement>(null),closeButton=useRef<HTMLButtonElement>(null);
 const dismiss=()=>{setMobile(false);trigger.current?.focus();};
 useEffect(()=>{const open=()=>setMobile(true);window.addEventListener('chareh-open-home-menu',open);return()=>window.removeEventListener('chareh-open-home-menu',open);},[]);
 useEffect(()=>{
  if(!mobile)return;
  const previous=document.body.style.overflow;document.body.style.overflow='hidden';closeButton.current?.focus();
  const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){setMobile(false);trigger.current?.focus();}if(e.key==='Tab'){const nodes=Array.from(panel.current?.querySelectorAll<HTMLElement>('a[href],button,summary')??[]).filter(el=>el.getClientRects().length>0);const first=nodes[0],last=nodes.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}};
  const resize=()=>{if(innerWidth>800)setMobile(false);};
  window.addEventListener('keydown',key);window.addEventListener('resize',resize);
  return()=>{document.body.style.overflow=previous;window.removeEventListener('keydown',key);window.removeEventListener('resize',resize);};
 },[mobile]);
 return <header className="chareh-reference-header" dir="rtl"><div className="chareh-reference-header-inner"><BrandMark/><nav className="chareh-reference-desktop" aria-label="منوی اصلی">{groups.map(group=><details key={group.title} onToggle={e=>{const opened=e.currentTarget;if(opened.open){opened.parentElement?.querySelectorAll("details").forEach(other=>{if(other!==opened)other.open=false;});}}}><summary>{group.title}<span aria-hidden="true">⌄</span></summary><div className="chareh-reference-mega"><div className="chareh-mega-intro"><small>KHODRO CHARE</small><b>{group.title}</b><p>مسیر مورد نظرتان را انتخاب کنید.</p></div><div>{group.links.map(([title,href])=><Link key={href} href={href}>{title}<span aria-hidden="true">←</span></Link>)}</div></div></details>)}</nav><div className="chareh-reference-actions"><Link className="chareh-header-request" href="/panel?next=%2Fpanel%2Fhome">ثبت درخواست <span aria-hidden="true">↖</span></Link><button className="chareh-header-theme" type="button" aria-label="تغییر حالت روشن و تاریک" aria-pressed={dark} onClick={()=>{const next=!dark;setDark(next);document.documentElement.dataset.theme=next?'dark':'light';}}><ReferenceServiceIcon name="moon" size={18}/></button><Link className="chareh-header-login" href="/panel" aria-label="ورود به حساب کاربری"><Icon name="user" size={17}/><span>ورود</span></Link><button ref={trigger} className="chareh-header-menu" type="button" aria-label="باز کردن منوی سایت" aria-expanded={mobile} aria-controls="chareh-reference-mobile-menu" onClick={()=>setMobile(true)}><ReferenceServiceIcon name="menu" size={24}/></button></div></div>{mobile&&<div className="chareh-drawer-layer"><button className="chareh-drawer-backdrop" type="button" aria-label="بستن منو" onClick={dismiss} tabIndex={-1}/><nav ref={panel} id="chareh-reference-mobile-menu" className="chareh-reference-mobile" aria-label="منوی موبایل" role="dialog" aria-modal="true"><div className="chareh-drawer-heading"><BrandMark/><button ref={closeButton} type="button" aria-label="بستن منوی سایت" onClick={dismiss}>×</button></div><Link href="/" onClick={dismiss}>صفحه اصلی ←</Link>{groups.map(group=><details key={group.title} onToggle={e=>{const opened=e.currentTarget;if(opened.open){opened.parentElement?.querySelectorAll("details").forEach(other=>{if(other!==opened)other.open=false;});}}}><summary>{group.title}<span aria-hidden="true">⌄</span></summary><div>{group.links.map(([title,href])=><Link key={href} href={href} onClick={dismiss}>{title}</Link>)}</div></details>)}<Link href="/store" onClick={dismiss}>فروشگاه لوازم یدکی</Link><Link href="/safir" onClick={dismiss}>عضویت سفیران</Link><Link className="chareh-drawer-cta" href="/panel" onClick={dismiss}>ورود و ثبت درخواست ←</Link></nav></div>}</header>;
}
