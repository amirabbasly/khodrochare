"use client";
import Image from "next/image";
import Link from "next/link";
import {usePathname} from "next/navigation";
import "./mobile-bottom-nav.css";
export const mobileDestinations=[
 {href:"/",label:"خانه",image:"home"},
 {href:"/car-market",label:"تالار خودرو",image:"market"},
 {href:"/panel?next=%2Fpanel%2Fhome",label:"ثبت درخواست",image:"request"},
 {href:"/store",label:"فروشگاه",image:"store"},
] as const;
export function MobileBottomNav(){
 const pathname=usePathname();
 const active=(href:string)=>href==="/"?pathname==="/":href.startsWith('/panel?')?pathname.startsWith('/panel'):pathname===href||pathname.startsWith(href+'/');
 return <nav className="chareh-reference-bottom chareh-shared-bottom" aria-label="ناوبری پایین موبایل" dir="rtl">{mobileDestinations.map(item=><Link key={item.image} href={item.href} aria-current={active(item.href)?"page":undefined}><Image src={`/images/navigation/light/${item.image}.svg`} alt="" width={28} height={28}/><span>{item.label}</span></Link>)}<button type="button" aria-label="باز کردن منوی سایت از نوار پایین" onClick={()=>window.dispatchEvent(new Event('chareh-open-home-menu'))}><Image src="/images/navigation/light/menu.svg" alt="" width={28} height={28}/><span>منو</span></button></nav>;
}
