"use client";

import {useEffect,useState} from "react";
import {publicStoreImage} from "./store-image-url";

type Props={src:string|null|undefined;fallback:string;alt:string;className?:string;loading?:"eager"|"lazy"};

export function StoreProductImage({src,fallback,alt,className,loading="lazy"}:Props){
 const [current,setCurrent]=useState(src||fallback);
 useEffect(()=>setCurrent(src||fallback),[src,fallback]);
 return <img className={className} src={current} alt={alt} loading={loading} decoding="async" onError={()=>{if(current!==fallback)setCurrent(fallback);}}/>;
}
