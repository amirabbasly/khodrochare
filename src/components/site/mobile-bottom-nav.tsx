"use client";

import { BrandedImage as Image } from "@/components/site/branded-image";
import { Icon } from "@/components/home/home-ui";
import { ReferenceServiceIcon } from "@/components/home/reference-service-icon";
import Link from "next/link";
import {usePathname} from "next/navigation";

export const mobileDestinations=[
 {href:"/app",label:"سوپر اپلیکیشن خودرو چاره",image:"imports"},
 {href:"/safir",label:"عضویت سفیران",image:"partners"},
 {href:"/panel",label:"ورود و ثبت‌نام",image:"account.svg"},
] as const;
export function MobileBottomNav(){
 const pathname=usePathname();
 if(pathname==="/")return <nav className="chareh-reference-bottom" aria-label="ناوبری پایین موبایل" dir="rtl"><Link href="/" aria-current="page"><ReferenceServiceIcon name="grid" size={20}/><span>خانه</span></Link><Link href="/car-market"><ReferenceServiceIcon name="car" size={20}/><span>تالار خودرو</span></Link><Link href="/panel?next=%2Fpanel%2Fhome"><Icon name="plus" size={22}/><span>ثبت درخواست</span></Link><Link href="/store"><ReferenceServiceIcon name="bag" size={20}/><span>فروشگاه</span></Link><button type="button" aria-label="باز کردن منوی سایت از نوار پایین" onClick={()=>window.dispatchEvent(new Event('chareh-open-home-menu'))}><ReferenceServiceIcon name="menu" size={20}/><span>منو</span></button></nav>;
 return <nav className="mobile-bottom-nav" aria-label="ناوبری پایین موبایل" dir="rtl">{mobileDestinations.map(item=><Link key={item.label} href={item.href} prefetch={false} aria-current={pathname===item.href?"page":undefined}><Image src={`/images/navigation/${item.image.endsWith(".svg") ? item.image : item.image+".webp"}`} alt="" width={44} height={44} /><span>{item.label}</span></Link>)}</nav>;
}
