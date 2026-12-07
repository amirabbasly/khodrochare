/* eslint-disable @next/next/no-html-link-for-pages -- Recovery must reload the document after a router/chunk failure. */
"use client";
import { appFailureMessage } from "@/customer-app/lib/api";
export function AppFailure({retry,error}:{retry:()=>void;error?:unknown}){
 const message=typeof navigator!=="undefined"&&!navigator.onLine?"اتصال اینترنت برقرار نیست؛ اینترنت دستگاه را وصل کنید و دوباره تلاش کنید.":appFailureMessage(error);
 const network=/اینترنت|اتصال|زمان اتصال/.test(message);
 return <main dir="rtl" style={{minHeight:'100dvh',display:'grid',placeItems:'center',padding:24,background:'#091729',color:'#edf3ff',fontFamily:'Vazir,Tahoma,sans-serif'}}><section role="alert" style={{width:'100%',maxWidth:440,padding:28,borderRadius:24,background:'#10233b',border:'1px solid #334b69',textAlign:'center',lineHeight:2}}><h1 style={{fontSize:22}}>بارگذاری صفحه انجام نشد</h1><p>{network?"مشکل از اتصال اینترنت یا در دسترس نبودن سرور است.":"در بارگذاری این صفحه مشکلی پیش آمد."}</p><p style={{overflowWrap:'anywhere'}}>{message}</p><button type="button" onClick={retry} style={{minHeight:48,width:'100%',padding:12,border:0,borderRadius:12,background:'#c55113',color:'#fff',font:'inherit',cursor:'pointer'}}>تلاش دوباره</button><a href="/panel/home" style={{display:'block',padding:12,color:'#98410f'}}>بازگشت به خانه</a></section></main>;
}
