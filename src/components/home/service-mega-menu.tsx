"use client";
import {useEffect,useRef,useState,type KeyboardEvent} from "react";
import "./service-mega-menu.css";
import Link from "next/link";
import Image from "next/image";
import {usePathname} from "next/navigation";
import {BrandMark,Icon} from "./home-ui";
import {ServiceMenuIcon} from "./service-menu-icon";
import {importantPages,menuServices,mobileServiceGroups,serviceCategories,servicePreviewPath,serviceUsePath,type ServiceCategory} from "@/content/service-menu";

export function ResponsiveSiteHeader(){
 const [open,setOpen]=useState(false),[drawerOpen,setDrawerOpen]=useState(false),[category,setCategory]=useState<ServiceCategory>("payments"),[mobileGroup,setMobileGroup]=useState<string>("rescue"),[darkMode,setDarkMode]=useState(false);
 const trigger=useRef<HTMLButtonElement>(null),panel=useRef<HTMLDivElement>(null),header=useRef<HTMLElement>(null),drawerTrigger=useRef<HTMLButtonElement>(null),drawer=useRef<HTMLElement>(null);
 const pathname=usePathname();
 const close=()=>setOpen(false);
 useEffect(()=>{let enabled=false;try{enabled=window.localStorage.getItem("khodrochare-theme")==="dark";}catch{}document.documentElement.dataset.theme=enabled?"dark":"light";document.documentElement.style.colorScheme=enabled?"dark":"light";setDarkMode(enabled);},[]);
 const toggleTheme=()=>{const enabled=!darkMode;setDarkMode(enabled);try{window.localStorage.setItem("khodrochare-theme",enabled?"dark":"light");}catch{}document.documentElement.dataset.theme=enabled?"dark":"light";document.documentElement.style.colorScheme=enabled?"dark":"light";};
 useEffect(()=>{
  if(!open&&!drawerOpen)return;
  const previous=document.body.style.overflow;document.body.style.overflow="hidden";
  const resize=()=>panel.current?.style.setProperty("--available-menu-height",`${Math.max(80,window.innerHeight-(header.current?.getBoundingClientRect().bottom??150)-8)}px`);
  if(open){resize();window.addEventListener("resize",resize);const firstControl=window.matchMedia("(max-width: 800px)").matches?panel.current?.querySelector<HTMLButtonElement>(".mega-mobile-group > button"):panel.current?.querySelector<HTMLButtonElement>('[role="tab"][aria-selected="true"]');firstControl?.focus();}
  else drawer.current?.querySelector<HTMLElement>('a[href],button:not([disabled])')?.focus();
  const key=(event:globalThis.KeyboardEvent)=>{
   if(event.key==="Escape"){setOpen(false);setDrawerOpen(false);(drawerOpen?drawerTrigger:trigger).current?.focus();}
   if(event.key==="Tab"){
    const scope=drawerOpen?drawer.current:panel.current;
    const nodes=Array.from(scope?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex="0"]')??[]).filter((node):node is HTMLElement=>Boolean(node?.getClientRects().length)&&node!.tabIndex>=0&&!node?.closest('[inert]'));
    const first=nodes[0],last=nodes.at(-1);
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
   }
  };
  const outside=(event:PointerEvent)=>{if(!header.current?.contains(event.target as Node)){setOpen(false);setDrawerOpen(false);}};
  document.addEventListener("keydown",key);document.addEventListener("pointerdown",outside);
  return()=>{window.removeEventListener("resize",resize);document.body.style.overflow=previous;document.removeEventListener("keydown",key);document.removeEventListener("pointerdown",outside);};
 },[open,drawerOpen]);
 function changeTab(event:KeyboardEvent<HTMLButtonElement>,index:number){
  const direction=event.key==="ArrowDown"||event.key==="ArrowLeft"?1:event.key==="ArrowUp"||event.key==="ArrowRight"?-1:0;
  if(!direction&&event.key!=="Home"&&event.key!=="End")return;
  event.preventDefault();const next=event.key==="Home"?0:event.key==="End"?serviceCategories.length-1:(index+direction+serviceCategories.length)%serviceCategories.length;
  setCategory(serviceCategories[next].id);panel.current?.querySelector<HTMLButtonElement>(`#service-tab-${serviceCategories[next].id}`)?.focus();
 }
 return <header ref={header} className="site-header service-mega-header" style={{zIndex:open||drawerOpen?1000:80}} dir="rtl">
  <div className="header-container mega-header-main">
   <BrandMark/>
   <nav className="mega-primary-nav" aria-label="منوی اصلی"><button ref={trigger} className="mega-services-trigger" aria-expanded={open} aria-controls="vehicle-service-mega" onClick={()=>{setDrawerOpen(false);setOpen(!open);}} onKeyDown={event=>{if(event.key==="ArrowDown"){event.preventDefault();setOpen(true);requestAnimationFrame(()=>panel.current?.querySelector<HTMLButtonElement>('[role="tab"][aria-selected="true"]')?.focus());}}}>خدمات خودرو چاره <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={open?"mega-chevron-open":""} aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><Link className="mega-emergency-link" href="/امداد-خودرو" onClick={close}><Icon name="truck" size={21}/>خدمات امدادی</Link><Link className="mega-store-link" href="/store" onClick={close}><span>فروشگاه لوازم یدکی</span><small>ارسال رایگان</small></Link></nav>
   <div className="mega-account-actions"><a href="tel:02182801043" className="mega-support"><Icon name="phone" size={21}/><span>پشتیبانی</span></a><button type="button" className="mega-theme-toggle" aria-label={darkMode?"فعال‌کردن پوسته روشن":"فعال‌کردن پوسته تیره"} aria-pressed={darkMode} title={darkMode?"پوسته روشن":"پوسته تیره"} onClick={toggleTheme}><span aria-hidden="true">{darkMode?"☀":"☾"}</span></button><Link href="/login?next=%2Fprofile" prefetch={false} className="mega-login" onClick={close}>ورود / ثبت‌نام</Link><button ref={drawerTrigger} className="mega-hamburger" aria-label="باز کردن منوی سایت" aria-expanded={drawerOpen} aria-controls="important-pages-drawer" onClick={()=>{setOpen(false);setDrawerOpen(!drawerOpen);}}><span/><span/><span/></button></div>
  </div>
  {(open||drawerOpen)&&<button className="mega-menu-backdrop" type="button" tabIndex={-1} aria-label="بستن منو" onClick={()=>{setOpen(false);setDrawerOpen(false);}}/>}
  <aside ref={drawer} id="important-pages-drawer" className="important-pages-drawer" data-open={drawerOpen} aria-hidden={!drawerOpen} inert={!drawerOpen} role="dialog" aria-modal={drawerOpen?true:undefined} aria-label="صفحات اصلی سایت">
   <div className="drawer-heading"><strong>منوی خودرو چاره</strong><button type="button" aria-label="بستن منو" onClick={()=>{setDrawerOpen(false);drawerTrigger.current?.focus();}}>×</button></div>
   <nav aria-label="صفحات مهم">{importantPages.map(page=><Link key={page.href} href={page.href} aria-current={pathname===page.href?"page":undefined} onClick={()=>setDrawerOpen(false)}>{page.title}<span aria-hidden="true">←</span></Link>)}</nav>
   <div className="drawer-footer"><Link href="/login?next=%2Fprofile" prefetch={false} onClick={()=>setDrawerOpen(false)}>ورود / ثبت‌نام</Link><a href="tel:02182801043">تماس با پشتیبانی</a></div>
  </aside>
  <div ref={panel} id="vehicle-service-mega" className="vehicle-service-mega" data-open={open} aria-hidden={!open} inert={!open} role="dialog" aria-modal={open?true:undefined} aria-label="فهرست خدمات خودرو چاره">
   <button type="button" className="mega-close" aria-label="بستن منوی خدمات" onClick={()=>{close();trigger.current?.focus();}}>×</button>
   <div className="mega-category-list" role="tablist" aria-label="دسته‌بندی خدمات" aria-orientation="vertical">{serviceCategories.map((item,index)=><button key={item.id} id={`service-tab-${item.id}`} role="tab" aria-selected={category===item.id} aria-controls={`service-panel-${item.id}`} tabIndex={category===item.id?0:-1} onKeyDown={event=>changeTab(event,index)} onClick={()=>setCategory(item.id)}><ServiceMenuIcon kind={item.icon}/><span>{item.title}</span></button>)}</div>
   <nav className="mega-mobile-categories" aria-label="دسته‌بندی خدمات">{mobileServiceGroups.map(group=><section key={group.id} className="mega-mobile-group"><button type="button" aria-expanded={mobileGroup===group.id} aria-controls={`mobile-service-list-${group.id}`} onClick={()=>setMobileGroup(mobileGroup===group.id?"":group.id)}><ServiceMenuIcon kind={group.icon}/><span>{group.title}</span><span className="mega-mobile-chevron" aria-hidden="true">⌄</span></button><div id={`mobile-service-list-${group.id}`} className="mega-mobile-service-list" hidden={mobileGroup!==group.id}>{group.serviceIds.map(id=>{const service=menuServices.find(item=>item.id===id);return service?<Link key={service.id} href={serviceUsePath(service)} prefetch={false} onClick={close}>{service.title}<span aria-hidden="true">←</span></Link>:null})}</div></section>)}</nav>
   <div className="mega-service-panels">{serviceCategories.map(item=><div key={item.id} id={`service-panel-${item.id}`} role="tabpanel" aria-labelledby={`service-tab-${item.id}`} hidden={category!==item.id} inert={category!==item.id}><div className="mega-service-grid">{menuServices.filter(service=>service.category===item.id).map(service=><article className="mega-service-item" key={service.id}><ServiceMenuIcon kind={item.icon}/><div><Link className="mega-service-title" href={servicePreviewPath(service)} onClick={close}>{service.title}</Link>{!service.destination&&<small className="mega-service-pending">در انتظار فعال‌سازی</small>}<Link className="mega-service-use" href={serviceUsePath(service)} prefetch={false} onClick={close} aria-label={`${service.title}؛ استفاده از خدمت`}>استفاده از خدمت <span aria-hidden="true">←</span></Link></div></article>)}</div></div>)}</div>
   <aside className="mega-app-promo"><strong>اپلیکیشن خودرو چاره</strong><p>خدمات خودرو، یک حساب، یک چاره</p><div className="mega-app-phone"><Image src="/images/app-screens/customer-home-20261121.webp" alt="نمای واقعی صفحه اصلی اپلیکیشن خودرو چاره" width={220} height={470} sizes="180px"/></div><Link href="/app" onClick={close}>دانلود اپلیکیشن ←</Link><Link href="/services/catalog" className="mega-browse-all" onClick={close}>مشاهده همه خدمات</Link></aside>
  </div>
 </header>;
}
