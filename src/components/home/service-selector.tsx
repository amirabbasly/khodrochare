"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
const login = (next: string) => `/panel?next=${encodeURIComponent(next)}`;
type Item = { title:string; icon:string; href?:string; note?:string };
export const landingServiceGroups: {title:string;items:Item[]}[] = [
 {title:"امداد خودرو",items:[{title:"حمل خودرو",icon:"tow",href:"/services/flatbed-carrier"},{title:"امداد در محل",icon:"wrench",href:"/services/roadside-assistance"},{title:"کارواش سیار",icon:"wash",href:"/services/mobile-carwash"},{title:"سرویس دوره‌ای در محل",icon:"maintenance",href:"/contact",note:"هماهنگی سرویس با پشتیبانی"}]},
 {title:"استعلام خلافی",items:[{title:"استعلام عوارض آزادراهی",icon:"toll",href:"/vehicle-inquiries/freeway-tolls"},{title:"استعلام خلافی خودرو",icon:"document",href:"/vehicle-inquiries/traffic-fines"},{title:"استعلام نمره منفی گواهینامه",icon:"license",href:"/vehicle-inquiries/license-points"}]},
 {title:"تالار خودرو",items:[{title:"خرید خودرو",icon:"car",href:"/car-market"},{title:"ثبت آگهی رایگان",icon:"listing",href:login("/panel/home?view=hall"),note:"ورود به تالار و انتخاب ثبت آگهی"},{title:"کارشناسی تا فروش ۲۴ ساعته",icon:"inspection",href:"/contact",note:"هماهنگی شرایط کارشناسی و فروش"}]},
 {title:"لوازم یدکی",items:[{title:"فروشگاه لوازم یدکی با ارسال رایگان",icon:"parts",href:"/store"},{title:"هوش مصنوعی یافتن کمترین قیمت",icon:"price-ai",note:"ماژول در حال آماده‌سازی"}]},
 {title:"واردات",items:[{title:"واردات خودرو",icon:"import",href:"/imports"}]},
 {title:"بیمه",items:[{title:"بیمه شخص ثالث",icon:"shield",href:"/contact",note:"استعلام امکان ارائه با پشتیبانی"},{title:"بیمه بدنه خودرو",icon:"insured-car",href:"/contact",note:"استعلام امکان ارائه با پشتیبانی"}]},
];
const illustratedIcons = new Set(["tow", "wrench", "wash", "maintenance", "toll", "document", "license", "car", "listing", "inspection", "parts", "price-ai", "import", "shield", "insured-car"]);
export function ServiceSelector(){
 const [active,setActive]=useState(0);
 const names=["همه خدمات",...landingServiceGroups.map(g=>g.title)];
 const visible=active===0?landingServiceGroups.flatMap(g=>g.items):landingServiceGroups[active-1].items;
 return <section className="chareh-services" aria-label="انتخاب خدمات خودرو چاره" data-testid="service-strip" dir="rtl"><div className="chareh-pills" role="tablist" aria-label="دسته‌های خدمات">{names.map((name,i)=><button key={name} id={`service-tab-${i}`} type="button" role="tab" aria-selected={active===i} aria-controls="chareh-service-panel" tabIndex={active===i?0:-1} onClick={()=>{setActive(i);document.getElementById(`service-tab-${i}`)?.scrollIntoView({block:"nearest",inline:"nearest",behavior:"smooth"});}} onKeyDown={e=>{let next=i;if(e.key==="ArrowLeft")next=(i+1)%names.length;else if(e.key==="ArrowRight")next=(i-1+names.length)%names.length;else if(e.key==="Home")next=0;else if(e.key==="End")next=names.length-1;else return;e.preventDefault();setActive(next);document.getElementById(`service-tab-${next}`)?.focus();}}>{name}</button>)}</div><div role="tabpanel" data-aos="fade-up" id="chareh-service-panel" aria-labelledby={`service-tab-${active}`} tabIndex={0}><div className="chareh-shortcuts" data-testid="service-categories">{visible.map(item=>{const body=<><span className="chareh-shortcut-icon"><Image src={illustratedIcons.has(item.icon) ? `/images/home-vector/service-${item.icon}.webp` : `/images/home-vector/${item.icon}.svg`} alt="" width={96} height={96} sizes="(max-width: 899px) 68px, 96px"/></span><span>{item.title}</span>{item.note&&<small>{item.note}</small>}</>;return item.href?<Link className="chareh-shortcut" href={item.href} key={item.title}>{body}</Link>:<div className="chareh-shortcut chareh-coming" key={item.title} aria-disabled="true">{body}</div>;})}</div></div><p className="chareh-service-count" role="status">{visible.length.toLocaleString("fa-IR")} خدمت در {names[active]}</p></section>;
}
