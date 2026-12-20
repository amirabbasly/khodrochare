/** Lucide-compatible geometry used by the Akam reference; decorative SVG. */
export function ReferenceArrow({direction='left',size=20}:{direction?:'left'|'right';size?:number}){
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={direction==='right'?'m9 18 6-6-6-6':'m15 18-6-6 6-6'}/></svg>;
}
export function ReferenceArrowLeft({size=16}:{size?:number}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7M5 12h14"/></svg>}
