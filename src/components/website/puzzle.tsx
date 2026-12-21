'use client';
import {useEffect,useState} from 'react';
import {websiteApi} from './api';
type Challenge={id:string;y:number;image:string};
export function WebsitePuzzle({endpoint,onProof}:{endpoint:string;onProof:(proof:string)=>Promise<void>}){
 const[c,setC]=useState<Challenge|null>(null),[x,setX]=useState(0),[error,setError]=useState(''),[busy,setBusy]=useState(false),[attempt,setAttempt]=useState(0);
 useEffect(()=>{let active=true;websiteApi<Challenge>(endpoint,{}).then(v=>{if(active){setC(v);setX(0);}}).catch(e=>{if(active)setError(e.message);});return()=>{active=false;};},[endpoint,attempt]);
 return <fieldset className="web-captcha" disabled={busy}><legend>پازل تأیید انتشار</legend>{c&&<><svg viewBox="0 0 320 160" role="img" aria-label="قطعه را با لغزنده روی جای خالی قرار دهید"><image href={/^data:image\/svg\+xml;base64,[A-Za-z0-9+/=]+$/.test(c.image)?c.image:undefined} width="320" height="160"/><path d="M0 0H14C10 -13 32 -13 28 0H42V14C55 10 55 32 42 28V42H28C32 55 10 55 14 42H0V28C-13 32 -13 10 0 14Z" transform={`translate(${x} ${c.y})`} fill="#ff7a00" stroke="white" strokeWidth="2"/></svg><label>جابه‌جایی قطعه<input dir="ltr" type="range" min="0" max="280" value={x} onChange={e=>setX(Number(e.target.value))}/></label><button onClick={async()=>{setBusy(true);setError('');try{const result=await websiteApi<{proof:string}>(endpoint+'/solve',{id:c.id,x});await onProof(result.proof);}catch(e){setError((e as Error).message);setC(null);}finally{setBusy(false);}}}>تأیید و انتشار رایگان</button></>}{error&&<p className="website-error" role="alert">{error}</p>}<button className="website-secondary" onClick={()=>{setC(null);setError('');setAttempt(v=>v+1);}}>پازل تازه</button></fieldset>;
}
