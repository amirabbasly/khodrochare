"use client";
import { useEffect, useState } from "react";
const messages = ["هزار مشکل، یک چاره؛ خودرو چاره", "همه خدمات خودروت رو یکجا و مطمئن بگیر"];
export function HeroTypewriter(){
 const [frame,setFrame]=useState({index:0,length:0});
 useEffect(()=>{
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  let timer: ReturnType<typeof setTimeout>;
  let index=0,length=0,deleting=false;
  const tick=()=>{
   if(media.matches){setFrame({index:0,length:messages[0].length});return;}
   length+=deleting?-1:1;setFrame({index,length});
   let delay=deleting?35:75;
   if(!deleting&&length===messages[index].length){if(!window.matchMedia('(max-width: 560px)').matches)return;deleting=true;delay=2000;}
   else if(deleting&&length===0){deleting=false;index=(index+1)%messages.length;delay=350;}
   timer=setTimeout(tick,delay);
  };
  timer=setTimeout(tick,400);
  return()=>clearTimeout(timer);
 },[]);
 const typed=messages[frame.index].slice(0,frame.length),split=typed.indexOf("؛");
 return <span className="chareh-typewriter" dir="rtl"><span className="sr-only">{messages[0]}</span><span aria-hidden="true" className="chareh-typewriter-visual"><span>{split<0?typed:<>{typed.slice(0,split+1)}{" "}<br/>{typed.slice(split+1).trimStart()}</>}<span className="chareh-typewriter-cursor">|</span></span></span></span>;
}
