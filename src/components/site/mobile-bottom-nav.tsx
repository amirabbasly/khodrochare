"use client";

import { BrandedImage as Image } from "@/components/site/branded-image";
import Link from "next/link";
import {usePathname} from "next/navigation";

export const mobileDestinations=[
 {href:"/panel",label:"سوپر اپلیکیشن خودرو چاره",image:"imports"},
 {href:"/safir",label:"عضویت سفیران",image:"partners"},
 {href:"/panel?next=%2Fpanel%2Fhome",label:"ورود و ثبت‌نام",image:"account.svg"},
] as const;
export function MobileBottomNav(){
 const pathname=usePathname();
 return <nav className="mobile-bottom-nav" aria-label="ناوبری پایین موبایل" dir="rtl">{mobileDestinations.map(item=><Link key={item.label} href={item.href} prefetch={false} aria-current={pathname===item.href?"page":undefined}><Image src={`/images/navigation/${item.image.endsWith(".svg") ? item.image : item.image+".webp"}`} alt="" width={44} height={44} /><span>{item.label}</span></Link>)}</nav>;
}
