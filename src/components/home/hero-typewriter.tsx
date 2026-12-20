"use client";
import { useEffect, useState } from "react";
const message = "هزار مشکل، یک چاره؛ خودرو چاره";
export function HeroTypewriter(){
 const [length,setLength]=useState(0);
 useEffect(()=>{
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  let timer: ReturnType<typeof setTimeout>;
  let current=0;
  const tick=()=>{current=media.matches?message.length:Math.min(current+1,message.length);setLength(current);if(current<message.length)timer=setTimeout(tick,75);};
  timer=setTimeout(tick,media.matches?0:400);
  return()=>clearTimeout(timer);
 },[]);
 const typed=message.slice(0,length);
 const split=typed.indexOf("؛");
 return <span className="chareh-typewriter" dir="rtl"><span className="sr-only">{message}</span><span aria-hidden="true" className="chareh-typewriter-visual"><span>{split<0?typed:<>{typed.slice(0,split+1)}{" "}<br/>{typed.slice(split+1).trimStart()}</>}</span><span className="chareh-typewriter-cursor">|</span></span></span>;
}
