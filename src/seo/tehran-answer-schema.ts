import type {TehranAnswerBrief} from '@/content/tehran-answer-briefs';
import {absoluteUrl,siteUrl} from './metadata';
/** Augment the existing page/service IDs; never mint a competing business or FAQPage. */
export function tehranAnswerSchema(brief:TehranAnswerBrief){
 const url=absoluteUrl(brief.path),id=url+'#tehran-quick-answer';
 return {'@context':'https://schema.org','@type':'WebPage','@id':url+'#webpage',url,mainEntity:{'@id':url+'#service'},about:{'@id':siteUrl+'/#organization'},hasPart:{'@type':'WebPageElement','@id':id,url:id,name:brief.heading,inLanguage:'fa-IR',text:[brief.answer,brief.prepare,brief.cost,brief.limit].join('\n'),isPartOf:{'@id':url+'#webpage'}},citation:[{ '@type':'WebPage',url:absoluteUrl('/contact'),name:'راه ارتباط و هویت ارائه‌دهنده'},{'@type':'WebPage',url:absoluteUrl('/pricing'),name:'مبنای هزینه و محدودیت برآورد'}]};
}
