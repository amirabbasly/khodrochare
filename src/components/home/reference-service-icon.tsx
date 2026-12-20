import type { ReactNode } from "react";
const icons: Record<string, ReactNode> = {
 tow:<><path d="M2 6h12v11H2zM14 10h4l4 4v3h-8M5 6V3h10l-4 3"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
 wrench:<path d="M14 3a6 6 0 0 0-6 8L2 17a3 3 0 0 0 5 5l7-7a6 6 0 0 0 7-8l-4 4-4-4 4-4z"/>,
 wash:<><path d="m4 12 3-6h10l3 6M3 12h18v7H3zM6 19v2m12-2v2M7 15h1m8 0h1M8 2v1m8-1v1"/></>,
 maintenance:<><rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4m8-4v4M4 10h16m-11 5 2 2 4-4"/></>,
 toll:<><path d="M3 21h18M6 21V9h12v12M3 9l9-6 9 6M9 21l1-9m5 9-1-9M12 14v3"/></>,
 document:<><path d="M5 3h10l4 4v14H5zM15 3v5h4M8 12h8m-8 4h6"/></>,
 license:<><rect x="2" y="5" width="20" height="15" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M5 17q3-5 6 0m3-7h5m-5 4h5"/></>,
 car:<><path d="m4 11 3-6h10l3 6M3 11h18v8H3zM6 19v2m12-2v2M7 15h1m8 0h1"/></>,
 listing:<><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M12 12v6m-3-3h6"/></>,
 inspection:<><circle cx="15" cy="8" r="5"/><path d="m19 12 3 3M3 14l2-6h4M2 14h12v6H2zM5 20v2m6-5h1m-8 0h1"/></>,
 parts:<><path d="m3 7 9-4 9 4v12l-9 4-9-4zM3 7l9 4 9-4M12 11v12M8 5l9 4"/></>,
 'price-ai':<><rect x="3" y="7" width="18" height="14" rx="4"/><path d="M12 3v4M8 12h.01M16 12h.01M8 17h8"/></>,
 import:<><path d="M3 16h18v5H3zM5 16l2-5h10l2 5M12 2v6m-3-3 3 3 3-3M6 19h1m10 0h1"/></>,
 shield:<><path d="m12 2 9 4v6q0 7-9 11Q3 19 3 12V6zM8 12l3 3 5-6"/></>,
 'insured-car':<><path d="m12 2 9 4v6q0 7-9 11Q3 19 3 12V6zM7 14l2-5h6l2 5v4H7zM7 14h10"/></>,
 menu:<path d="M4 6h16M4 12h16M4 18h16"/>,
 grid:<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
 bag:<><path d="M4 7h16v14H4zM8 7V5a4 4 0 0 1 8 0v2"/></>,
 moon:<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>,
};
/** Match the reference's Lucide visual system without adding a client dependency. */
export function ReferenceServiceIcon({name,size=22}:{name:string;size?:number}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]??icons.car}</svg>;}
