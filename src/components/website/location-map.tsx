'use client';
import {useEffect,useRef,useState} from 'react';
import type {Map as LeafletMap,Marker,Polyline,TileLayer,LeafletMouseEvent} from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {ServiceFormIcon} from './service-form-icon';
export type WebsiteMapPoint={latitude:string;longitude:string;label:string};
type Kind='origin'|'destination';
type Props={label?:string;origin:WebsiteMapPoint;destination?:WebsiteMapPoint;disabled?:boolean;onPick:(kind:Kind,point:WebsiteMapPoint)=>void};
const tileSources=['https://tile.openstreetmap.org/{z}/{x}/{y}.png','https://tile.openstreetmap.de/{z}/{x}/{y}.png','https://tile.openstreetmap.fr/hot/{z}/{x}/{y}.png'];
const attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>';
function coordinates(p:WebsiteMapPoint|undefined):[number,number]|null{if(!p?.latitude.trim()||!p.longitude.trim())return null;const lat=Number(p.latitude),lng=Number(p.longitude);return Number.isFinite(lat)&&Number.isFinite(lng)&&Math.abs(lat)<=90&&Math.abs(lng)<=180?[lat,lng]:null;}
export function WebsiteLocationMap({label,origin,destination,disabled=false,onPick}:Props){
 const container=useRef<HTMLDivElement>(null),map=useRef<LeafletMap|null>(null),markers=useRef<Partial<Record<Kind,Marker>>>({}),line=useRef<Polyline|null>(null),callbacks=useRef({onPick,disabled,origin,destination});
 const[active,setActive]=useState<Kind>('origin'),[ready,setReady]=useState(false),[error,setError]=useState(''),[tileError,setTileError]=useState(false),[attempt,setAttempt]=useState(0);
 const activeRef=useRef<Kind>('origin'),locationAttempt=useRef(0),alive=useRef(false);
 const[locating,setLocating]=useState(false),[locationError,setLocationError]=useState('');
 useEffect(()=>{alive.current=true;locationAttempt.current++;return()=>{alive.current=false;};},[]);
 useEffect(()=>{callbacks.current={onPick,disabled,origin,destination};},[onPick,disabled,origin,destination]);
 useEffect(()=>{activeRef.current=active;},[active]);
 useEffect(()=>{
  let disposed=false,observer:ResizeObserver|undefined,frame=0,tiles:TileLayer|undefined,stop:()=>void=()=>{};
  async function init(){const L=(await import('leaflet')).default;if(disposed||!container.current)return;
   const initial=coordinates(callbacks.current.origin)||[35.6892,51.389] as [number,number];
   const instance=L.map(container.current,{center:initial,zoom:12,scrollWheelZoom:false,zoomControl:true,attributionControl:true});map.current=instance;
   instance.attributionControl.setPrefix(false);
   instance.zoomControl.setPosition('topleft');instance.zoomControl.getContainer()?.setAttribute('aria-label','بزرگ‌نمایی نقشه');
   let source=0,failed=0,loaded=0;
   const attach=()=>{if(disposed)return;tiles=L.tileLayer(tileSources[source],{maxZoom:19,attribution,referrerPolicy:'no-referrer'});tiles.on('tileload',()=>{if(!disposed){loaded++;setTileError(false);}});tiles.on('tileerror',()=>{if(disposed)return;failed++;if(loaded===0&&failed>=4){failed=0;if(source<tileSources.length-1){source++;tiles?.remove();attach();}else setTileError(true);}});tiles.addTo(instance);};attach();
   const choose=(lat:number,lng:number,kind:Kind)=>{if(callbacks.current.disabled||disposed)return;locationAttempt.current++;setLocating(false);setLocationError('');callbacks.current.onPick(kind,{latitude:lat.toFixed(6),longitude:lng.toFixed(6),label:kind==='origin'?'مبدأ انتخاب‌شده روی نقشه':'مقصد انتخاب‌شده روی نقشه'});if(callbacks.current.destination&&kind==='origin'&&!coordinates(callbacks.current.destination)){activeRef.current='destination';setActive('destination');}};
   const click=(e:LeafletMouseEvent)=>choose(e.latlng.lat,e.latlng.lng,activeRef.current);instance.on('click',click);
   // Pins are draggable; keyboard users can pan the map and select its centre.
   const sync=()=>{if(disposed)return;for(const kind of ['origin','destination'] as const){const point=coordinates(callbacks.current[kind]);if(!point){markers.current[kind]?.remove();delete markers.current[kind];continue;}
     if(!markers.current[kind]){const icon=L.divIcon({className:'website-map-marker',html:'<span class="website-map-pin website-map-pin--'+kind+'"><b>'+(kind==='origin'?'۱':'۲')+'</b></span>',iconSize:[34,44],iconAnchor:[17,43]});const marker=L.marker(point,{icon,draggable:!callbacks.current.disabled,title:kind==='origin'?'مبدأ؛ برای تغییر جابه‌جا کنید':'مقصد؛ برای تغییر جابه‌جا کنید',keyboard:true}).addTo(instance);marker.on('dragend',()=>{const p=marker.getLatLng();choose(p.lat,p.lng,kind);});markers.current[kind]=marker;}else{markers.current[kind]!.setLatLng(point);if(callbacks.current.disabled)markers.current[kind]!.dragging?.disable();else markers.current[kind]!.dragging?.enable();}}
    const a=coordinates(callbacks.current.origin),b=coordinates(callbacks.current.destination);line.current?.remove();line.current=null;if(a&&b)line.current=L.polyline([a,b],{color:'#0b2d6b',weight:3,dashArray:'7 8',interactive:false}).addTo(instance);
   };
   const syncListener=()=>sync();container.current?.addEventListener('website-map-sync',syncListener);sync();
   const resize=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(!disposed)instance.invalidateSize({pan:false});});};observer=new ResizeObserver(resize);observer.observe(container.current!);resize();
   stop=()=>{instance.off('click',click);container.current?.removeEventListener('website-map-sync',syncListener);};
   if(!disposed)setReady(true);
  }
  init().catch(()=>{if(!disposed)setError('نقشه بارگذاری نشد. دوباره تلاش کنید.');});
  return()=>{disposed=true;cancelAnimationFrame(frame);observer?.disconnect();stop();tiles?.remove();map.current?.remove();map.current=null;markers.current={};line.current=null;};
 },[attempt]);
 const originKey=origin.latitude+','+origin.longitude,destinationKey=destination?.latitude+','+destination?.longitude;
 useEffect(()=>{if(!ready)return;const timer=setTimeout(()=>{container.current?.dispatchEvent(new Event('website-map-sync'));const a=coordinates(origin),b=coordinates(destination),instance=map.current;if(!instance)return;if(a&&b)instance.fitBounds([a,b],{padding:[35,35],maxZoom:15,animate:false});else if(a)instance.panTo(a,{animate:false});},180);return()=>clearTimeout(timer);},[originKey,destinationKey,disabled,ready,origin,destination]);
 function locate(){
  if(disabled||locating||!ready)return;setLocationError('');
  if(!navigator.geolocation){setLocationError('مرورگر شما از موقعیت‌یابی پشتیبانی نمی‌کند؛ روی نقشه نقطه را انتخاب کنید.');return;}
  const request=++locationAttempt.current,kind=activeRef.current;setLocating(true);
  navigator.geolocation.getCurrentPosition(position=>{
   if(!alive.current||request!==locationAttempt.current)return;setLocating(false);if(callbacks.current.disabled)return;
   const {latitude,longitude}=position.coords;if(!Number.isFinite(latitude)||!Number.isFinite(longitude)||Math.abs(latitude)>90||Math.abs(longitude)>180){setLocationError('موقعیت دریافتی معتبر نیست؛ دوباره تلاش کنید یا روی نقشه بزنید.');return;}
   callbacks.current.onPick(kind,{latitude:latitude.toFixed(6),longitude:longitude.toFixed(6),label:'موقعیت انتخاب‌شده از دستگاه'});map.current?.setView([latitude,longitude],15,{animate:false});
   if(callbacks.current.destination&&kind==='origin'&&!coordinates(callbacks.current.destination)){activeRef.current='destination';setActive('destination');}
  },cause=>{if(!alive.current||request!==locationAttempt.current)return;setLocating(false);setLocationError(cause.code===1?'دسترسی به موقعیت مکانی داده نشد. از تنظیمات مرورگر اجازه دهید یا روی نقشه بزنید.':cause.code===3?'دریافت موقعیت بیش از حد طول کشید؛ دوباره تلاش کنید یا روی نقشه بزنید.':'موقعیت دریافت نشد؛ دوباره تلاش کنید یا روی نقشه بزنید.');},{timeout:15000,maximumAge:0,enableHighAccuracy:true});
 }
 function pickCentre(){const centre=map.current?.getCenter();if(!centre||disabled)return;onPick(active,{latitude:centre.lat.toFixed(6),longitude:centre.lng.toFixed(6),label:active==='origin'?'مبدأ انتخاب‌شده روی نقشه':'مقصد انتخاب‌شده روی نقشه'});if(destination&&active==='origin'){activeRef.current='destination';setActive('destination');}}
 return <section className="website-location-map" aria-label={label||(destination?'نقشه انتخاب مبدأ و مقصد حمل':'نقشه انتخاب موقعیت امداد')}>
  {destination&&<div className="website-map-tabs" role="group" aria-label="انتخاب نقطه حمل"><button type="button" aria-pressed={active==='origin'} disabled={disabled} onClick={()=>{activeRef.current='origin';setActive('origin');}}><span>۱</span>انتخاب مبدأ</button><button type="button" aria-pressed={active==='destination'} disabled={disabled} onClick={()=>{activeRef.current='destination';setActive('destination');}}><span>۲</span>انتخاب مقصد</button></div>}
  <div className="website-map-canvas" ref={container} role="region" aria-label="نقشه تعاملی؛ برای انتخاب موقعیت روی نقشه بزنید" aria-busy={!ready&&!error}/>
  {!ready&&!error&&<p role="status">در حال بارگذاری نقشه…</p>}
  <div className="website-map-footer"><p>{destination?(active==='origin'?'مبدأ حمل را روی نقشه انتخاب کنید.':'مقصد حمل را روی نقشه انتخاب کنید.'):'روی نقشه بزنید یا پین را جابه‌جا کنید.'}</p><div className="website-map-actions"><button type="button" className="website-secondary" disabled={!ready||disabled||locating} aria-busy={locating} onClick={locate}><ServiceFormIcon name="locate" size={16}/>{locating?'در حال دریافت موقعیت…':'موقعیت من رو پیدا کن'}</button><button type="button" className="website-secondary" disabled={!ready||disabled} onClick={pickCentre}><ServiceFormIcon name="pin" size={16}/>انتخاب مرکز نقشه</button></div></div>
  {locationError&&<p className="website-map-location-error" role="alert">{locationError}</p>}
  <div className="website-map-selection" role="status" aria-live="polite"><span>{coordinates(origin)?(destination?'مبدأ انتخاب شد':'موقعیت انتخاب شد'):'موقعیت را روی نقشه انتخاب کنید'}</span>{destination&&<span>{coordinates(destination)?'مقصد انتخاب شد':'مقصد هنوز انتخاب نشده است'}</span>}</div>
  {destination&&coordinates(origin)&&coordinates(destination)&&<p className="website-map-route-note">خط نقطه‌چین فقط اتصال مبدأ و مقصد است؛ مسیر جاده و مبلغ از سرور محاسبه می‌شود.</p>}
  {(error||tileError)&&<div className="website-map-error" role="alert"><p>{error||'تصویر نقشه دریافت نشد؛ اتصال اینترنت را بررسی و دوباره تلاش کنید.'}</p><button type="button" className="website-secondary" onClick={()=>{setReady(false);setError('');setTileError(false);setAttempt(n=>n+1);}}>بارگذاری دوباره نقشه</button></div>}
 </section>;
}
