"use client";

import { BrandedImage as Image } from "@/components/site/branded-image";
import { Icon } from "@/components/home/home-ui";
import Link from "next/link";
import {usePathname} from "next/navigation";

export const mobileDestinations=[
 {href:"/app",label:"سوپر اپلیکیشن خودرو چاره",image:"imports"},
 {href:"/safir",label:"عضویت سفیران",image:"partners"},
 {href:"/panel",label:"ورود و ثبت‌نام",image:"account.svg"},
] as const;
export function MobileBottomNav(){
 const pathname=usePathname();
 if(pathname==="/")return <nav className="chareh-reference-bottom" aria-label="ناوبری پایین موبایل" dir="rtl">{[{href:"/",label:"خانه",icon:"home"},{href:"/car-market",label:"تالار خودرو",icon:"car"},{href:"/panel?next=%2Fpanel%2Fhome",label:"ثبت درخواست",icon:"plus"},{href:"/store",label:"فروشگاه",icon:"toolbox"},{href:"/#chareh-shortcuts",label:"خدمات",icon:"form"}].map(item=><Link key={item.label} href={item.href} aria-current={item.href==="/"?"page":undefined}><Icon name={item.icon} size={22}/><span>{item.label}</span></Link>)}</nav>;
 return <nav className="mobile-bottom-nav" aria-label="ناوبری پایین موبایل" dir="rtl">{mobileDestinations.map(item=><Link key={item.label} href={item.href} prefetch={false} aria-current={pathname===item.href?"page":undefined}><Image src={`/images/navigation/${item.image.endsWith(".svg") ? item.image : item.image+".webp"}`} alt="" width={44} height={44} /><span>{item.label}</span></Link>)}</nav>;
}
