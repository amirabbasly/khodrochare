"use client";
// Adapted from Akam HomeFeatureSlider (1db5eee), MIT; see docs/third-party.
import Link from 'next/link';
import {ReferenceArrow,ReferenceArrowLeft} from './reference-arrow';
import Image from 'next/image';
import {useEffect,useState} from 'react';
import './feature-slider.css';
const slides=[
 {title:'خودرو چاره همراه شماست',desc:'برای امداد در محل و حمل خودرو، مسیر دریافت خدمات را با خودرو چاره آغاز کنید.',href:'/services/tow-truck',label:'خدمات امداد خودرو'},
 {title:'خودروی تمیز، در محل شما',desc:'با خدمات کارواش سیار و شرایط شست‌وشوی خودرو در محل آشنا شوید.',href:'/services/mobile-carwash',label:'خدمات کارواش سیار'},
 {title:'مسیر خرید و فروش خودرو',desc:'آگهی‌های خودرو را ببینید یا برای فروش خودروی خود آگهی ثبت کنید.',href:'/car-market',label:'ورود به تالار خودرو'},
];
export function FeatureBanners(){
 const [index,setIndex]=useState(0),[paused,setPaused]=useState(false),[hovered,setHovered]=useState(false),[reduced,setReduced]=useState(true);
 useEffect(()=>{const q=matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setReduced(q.matches);update();q.addEventListener('change',update);return()=>q.removeEventListener('change',update)},[]);
 useEffect(()=>{if(paused||hovered||reduced)return;const timer=setInterval(()=>setIndex(i=>(i+1)%slides.length),7000);return()=>clearInterval(timer)},[paused,hovered,reduced]);
 const slide=slides[index];
 return <section id="services" className="chareh-feature-slider" dir="rtl" aria-label="خدمات خودرو چاره" aria-roledescription="carousel" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocus={()=>setHovered(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setHovered(false)}}><div className="chareh-feature-panel"><div className="chareh-feature-copy" aria-live={paused||hovered||reduced?'polite':'off'}><span>خودرو چاره، همراه شما</span><h2>{slide.title}</h2><p>{slide.desc}</p><Link href={slide.href}>{slide.label} <ReferenceArrowLeft/></Link></div><div className="chareh-feature-art"><Image src="/images/home-vector/slider-advisor-light.webp" alt="" fill sizes="(max-width:560px) 40vw, 45vw"/></div><button className="chareh-feature-next" onClick={()=>setIndex(i=>(i+1)%slides.length)} type="button" aria-label="اسلاید بعدی"><ReferenceArrow direction="right"/></button></div><div className="chareh-feature-controls"><button type="button" onClick={()=>setIndex(i=>(i+slides.length-1)%slides.length)} aria-label="اسلاید قبلی"><ReferenceArrow size={15}/ ></button>{slides.map((x,i)=><button type="button" key={x.title} className="chareh-feature-dot" onClick={()=>setIndex(i)} aria-label={'نمایش اسلاید '+(i+1)} aria-current={i===index?'true':undefined}/>)}{!reduced&&<button type="button" onClick={()=>setPaused(p=>!p)} aria-label={paused?'پخش خودکار اسلایدها':'توقف پخش خودکار اسلایدها'}>{paused?'▷':'Ⅱ'}</button>}</div></section>;
}
