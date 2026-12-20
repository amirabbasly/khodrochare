"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BrandMark, Icon } from "./home-ui";
import "./reference-layout.css";
const groups = [
 {title:"خرید خودرو",links:[["آخرین آگهی‌های خودرو","/#latest-car-listings"],["تالار خودرو","/car-market"]]},
 {title:"فروش خودرو",links:[["ثبت آگهی رایگان","/panel?next=%2Fpanel%2Fhome%3Fview%3Dhall"],["کارشناسی تا فروش","/contact"]]},
 {title:"استعلام خودرو",links:[["خلافی خودرو","/vehicle-inquiries/traffic-fines"],["عوارض آزادراهی","/vehicle-inquiries/freeway-tolls"],["نمره منفی گواهینامه","/vehicle-inquiries/license-points"]]},
 {title:"مجله و آموزش",links:[["مجله خودرو چاره","/blog"],["راهنمای خدمات","/services"]]},
 {title:"درباره ما",links:[["درباره خودرو چاره","/about"],["تماس با ما","/contact"]]},
];
export function ReferenceHeader(){
 const [mobile,setMobile]=useState(false);
 const close=useRef<HTMLButtonElement>(null);
 useEffect(()=>{if(!mobile)return;close.current?.focus();const key=(e:KeyboardEvent)=>{if(e.key==='Escape')setMobile(false);};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);},[mobile]);
 return <header className="chareh-reference-header" dir="rtl"><div className="chareh-reference-header-inner"><BrandMark/><nav className="chareh-reference-desktop" aria-label="منوی اصلی">{groups.map(group=><details key={group.title}><summary>{group.title}<span aria-hidden="true">⌄</span></summary><div>{group.links.map(([title,href])=><Link key={href} href={href}>{title}</Link>)}</div></details>)}</nav><div className="chareh-reference-actions"><Link className="chareh-header-request" href="/panel?next=%2Fpanel%2Fhome">ثبت درخواست <span aria-hidden="true">↖</span></Link><Link className="chareh-header-login" href="/panel" aria-label="ورود به حساب کاربری"><Icon name="user" size={21}/><span>ورود</span></Link><button ref={close} className="chareh-header-menu" type="button" aria-label={mobile?'بستن منوی سایت':'باز کردن منوی سایت'} aria-expanded={mobile} aria-controls="chareh-reference-mobile-menu" onClick={()=>setMobile(v=>!v)}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button></div></div>{mobile&&<nav id="chareh-reference-mobile-menu" className="chareh-reference-mobile" aria-label="منوی موبایل">{groups.map(group=><details key={group.title}><summary>{group.title}</summary>{group.links.map(([title,href])=><Link key={href} href={href} onClick={()=>setMobile(false)}>{title}</Link>)}</details>)}<Link href="/store" onClick={()=>setMobile(false)}>فروشگاه لوازم یدکی</Link><Link href="/safir" onClick={()=>setMobile(false)}>عضویت سفیران</Link></nav>}</header>;
}
