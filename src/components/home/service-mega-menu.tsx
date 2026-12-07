"use client";
import {useEffect,useRef,useState,type KeyboardEvent} from "react";
import "./service-mega-menu.css";
import Link from "next/link";
import Image from "next/image";
import {usePathname} from "next/navigation";
import {BrandMark,Icon} from "./home-ui";
import {ServiceMenuIcon} from "./service-menu-icon";
import {importantPages,menuServices,serviceCategories,servicePreviewPath,serviceUsePath,type ServiceCategory} from "@/content/service-menu";

export function ResponsiveSiteHeader(){
 const [open,setOpen]=useState(false),[category,setCategory]=useState<ServiceCategory>("payments");
 const trigger=useRef<HTMLButtonElement>(null),panel=useRef<HTMLDivElement>(null),header=useRef<HTMLElement>(null);
 const pathname=usePathname();
 const close=()=>setOpen(false);
 useEffect(()=>{
  if(!open)return;
  const previous=document.body.style.overflow;document.body.style.overflow="hidden";
  const resize=()=>panel.current?.style.setProperty("--available-menu-height",`${Math.max(80,window.innerHeight-(header.current?.getBoundingClientRect().bottom??150)-8)}px`);
  resize();window.addEventListener("resize",resize);
  panel.current?.querySelector<HTMLButtonElement>('[role="tab"][aria-selected="true"]')?.focus();
  const key=(event:globalThis.KeyboardEvent)=>{
   if(event.key==="Escape"){setOpen(false);trigger.current?.focus();}
   if(event.key==="Tab"){
    const nodes=Array.from(panel.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex="0"]')??[]).filter((node):node is HTMLElement=>Boolean(node?.getClientRects().length)&&node!.tabIndex>=0&&!node?.closest('[inert]'));
    const first=nodes[0],last=nodes.at(-1);
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
   }
  };
  const outside=(event:PointerEvent)=>{if(!header.current?.contains(event.target as Node))setOpen(false);};
  document.addEventListener("keydown",key);document.addEventListener("pointerdown",outside);
  return()=>{window.removeEventListener("resize",resize);document.body.style.overflow=previous;document.removeEventListener("keydown",key);document.removeEventListener("pointerdown",outside);};
 },[open]);
 function changeTab(event:KeyboardEvent<HTMLButtonElement>,index:number){
  const direction=event.key==="ArrowDown"||event.key==="ArrowLeft"?1:event.key==="ArrowUp"||event.key==="ArrowRight"?-1:0;
  if(!direction&&event.key!=="Home"&&event.key!=="End")return;
  event.preventDefault();const next=event.key==="Home"?0:event.key==="End"?serviceCategories.length-1:(index+direction+serviceCategories.length)%serviceCategories.length;
  setCategory(serviceCategories[next].id);panel.current?.querySelector<HTMLButtonElement>(`#service-tab-${serviceCategories[next].id}`)?.focus();
 }
 return <header ref={header} className="site-header service-mega-header" style={{zIndex:open?1000:80}} dir="rtl">
  <div className="important-pages-bar"><nav className="header-container" aria-label="صفحات مهم">{importantPages.map(page=><Link key={page.href} href={page.href} aria-current={pathname===page.href?"page":undefined} onClick={close}>{page.title}</Link>)}</nav></div>
  <div className="header-container mega-header-main">
   <BrandMark/>
   <nav className="mega-primary-nav" aria-label="منوی اصلی"><button ref={trigger} className="mega-services-trigger" aria-expanded={open} aria-controls="vehicle-service-mega" onClick={()=>setOpen(!open)} onKeyDown={event=>{if(event.key==="ArrowDown"){event.preventDefault();setOpen(true);requestAnimationFrame(()=>panel.current?.querySelector<HTMLButtonElement>('[role="tab"][aria-selected="true"]')?.focus());}}}>خدمات خودرو چاره <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={open?"mega-chevron-open":""} aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><Link className="mega-emergency-link" href="/امداد-خودرو" onClick={close}><Icon name="truck" size={21}/>خدمات امدادی</Link></nav>
   <div className="mega-account-actions"><a href="tel:02182801043" className="mega-support"><Icon name="phone" size={21}/><span>پشتیبانی</span></a><Link href="/panel" prefetch={false} className="mega-login" onClick={close}>ورود / ثبت‌نام</Link></div>
  </div>
  {open&&<button className="mega-menu-backdrop" type="button" tabIndex={-1} aria-label="بستن فهرست خدمات" onClick={close}/>}
  <div ref={panel} id="vehicle-service-mega" className="vehicle-service-mega" data-open={open} aria-hidden={!open} inert={!open} role="dialog" aria-modal={open?true:undefined} aria-label="فهرست خدمات خودرو چاره">
   <button type="button" className="mega-close" aria-label="بستن منوی خدمات" onClick={()=>{close();trigger.current?.focus();}}>×</button>
   <div className="mega-category-list" role="tablist" aria-label="دسته‌بندی خدمات" aria-orientation="vertical">{serviceCategories.map((item,index)=><button key={item.id} id={`service-tab-${item.id}`} role="tab" aria-selected={category===item.id} aria-controls={`service-panel-${item.id}`} tabIndex={category===item.id?0:-1} onKeyDown={event=>changeTab(event,index)} onClick={()=>setCategory(item.id)}><ServiceMenuIcon kind={item.icon}/><span>{item.title}</span></button>)}</div>
   <div className="mega-service-panels">{serviceCategories.map(item=><div key={item.id} id={`service-panel-${item.id}`} role="tabpanel" aria-labelledby={`service-tab-${item.id}`} hidden={category!==item.id} inert={category!==item.id}><div className="mega-service-grid">{menuServices.filter(service=>service.category===item.id).map(service=><article className="mega-service-item" key={service.id}><ServiceMenuIcon kind={item.icon}/><div><Link className="mega-service-title" href={servicePreviewPath(service)} onClick={close}>{service.title}</Link>{!service.destination&&<small className="mega-service-pending">در انتظار فعال‌سازی</small>}<Link className="mega-service-use" href={serviceUsePath(service)} prefetch={false} onClick={close} aria-label={`${service.title}؛ استفاده از خدمت`}>استفاده از خدمت <span aria-hidden="true">←</span></Link></div></article>)}</div></div>)}</div>
   <aside className="mega-app-promo"><strong>اپلیکیشن خودرو چاره</strong><p>خدمات خودرو، یک حساب، یک چاره</p><div className="mega-app-phone"><Image src="/images/app-screens/customer-home-20261121.webp" alt="نمای واقعی صفحه اصلی اپلیکیشن خودرو چاره" width={220} height={470} sizes="180px"/></div><Link href="/app" onClick={close}>دانلود اپلیکیشن ←</Link><Link href="/services/catalog" className="mega-browse-all" onClick={close}>مشاهده همه خدمات</Link></aside>
  </div>
 </header>;
}
