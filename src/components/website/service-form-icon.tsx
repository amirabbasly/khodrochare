import type {ReactNode} from 'react';
export type ServiceFormIconName='car'|'tool'|'pin'|'route'|'check'|'shield'|'arrow'|'search'|'locate'|'phone'|'wallet'|'document'|'water'|'calendar';
const paths:Record<ServiceFormIconName,ReactNode>={
 car:<><path d="m5 10 2-5h10l2 5M4 10h16v8H4zM6 18v2m12-2v2M7 14h1m8 0h1"/><path d="M3 10h18"/></>,
 tool:<><path d="M14 6a5 5 0 0 0-6 6L3 17a3 3 0 0 0 4 4l5-5a5 5 0 0 0 6-6l-3 3-4-4 3-3Z"/><path d="m5.5 18.5.1-.1"/></>,
 pin:<><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
 route:<><circle cx="6" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><path d="M8 5h7a4 4 0 0 1 0 8H9a3 3 0 0 0 0 6h7"/></>,
 check:<path d="m5 12 4 4L19 6"/>,
 shield:<><path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/></>,
 arrow:<path d="M20 12H4m6-6-6 6 6 6"/>,
 search:<><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
 locate:<><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/></>,
 phone:<path d="M5 3h4l2 5-3 2a17 17 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z"/>,
 wallet:<><path d="M20 8V5H6a3 3 0 0 0 0 6h15v9H5a2 2 0 0 1-2-2V8m18 5h-6v4h6"/><path d="M17 15h.1"/></>,
 document:<><path d="M14 3H5v18h14V8l-5-5Zm0 0v5h5M8 12h8m-8 4h5"/></>,
 water:<><path d="M12 2S5 10 5 15a7 7 0 0 0 14 0c0-5-7-13-7-13Z"/><path d="M9 16a3 3 0 0 0 3 3"/></>,
 calendar:<><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18m-13 4h2m4 0h2"/></>,
};
export function ServiceFormIcon({name,size=20}:{name:ServiceFormIconName;size?:number}){return <svg className="web-service-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[name]}</svg>;}
export function WebsiteFormHeading({title,icon='document',level=1,id}:{title:string;icon?:ServiceFormIconName;level?:1|2;id?:string}){return <header className="web-form-page-heading"><span className="web-form-heading-icon"><ServiceFormIcon name={icon} size={25}/></span><div>{level===1?<h1 id={id}>{title}</h1>:<h2 id={id}>{title}</h2>}<p>ثبت درخواست خدمت با چند قدم ساده</p></div></header>;}
