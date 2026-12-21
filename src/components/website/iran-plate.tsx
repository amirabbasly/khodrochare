'use client';
import Image from 'next/image';
import {digits,plateLetters,type PlateParts} from '@/lib/website/validation';
export function WebsitePlate({value,onChange}:{value:PlateParts;onChange:(v:PlateParts)=>void}){
 const update=(key:keyof PlateParts,s:string)=>onChange({...value,[key]:key==='letter'?s:digits(s).replace(/\D/g,'').slice(0,key==='three'?3:2)});
 return <fieldset className="web-plate"><legend>پلاک خودرو</legend><div dir="ltr"><span className="web-plate-band"><Image src="/images/website/iran-flag.svg" width={25} height={15} alt="پرچم ایران" unoptimized/><small>I.R.<br/>IRAN</small></span><input aria-label="دو رقم پلاک" placeholder="۱۲" inputMode="numeric" autoComplete="off" value={value.two} onChange={e=>update('two',e.target.value)} maxLength={2} required/><select aria-label="حرف پلاک" value={value.letter} onChange={e=>update('letter',e.target.value)}>{plateLetters.map(l=><option key={l}>{l}</option>)}</select><input aria-label="بخش میانی پلاک" placeholder="۳۴۵" inputMode="numeric" autoComplete="off" value={value.three} onChange={e=>update('three',e.target.value)} maxLength={3} required/><label className="web-plate-code">ایران<input aria-label="کد ایران پلاک" placeholder="۶۷" inputMode="numeric" autoComplete="off" value={value.code} onChange={e=>update('code',e.target.value)} maxLength={2} required/></label></div></fieldset>;
}
