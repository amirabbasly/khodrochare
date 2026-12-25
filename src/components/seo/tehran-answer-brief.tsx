import Link from 'next/link';
import {businessFacts} from '@/content/business';
import {tehranHubAnswer,tehranServiceAnswer} from '@/content/tehran-answer-briefs';
import {tehranAnswerSchema} from '@/seo/tehran-answer-schema';
import {StructuredData} from './structured-data';
import {Section} from './landing-ui';
/** Visible, server-rendered summary shared with structured data; no live dispatch claims. */
export function TehranAnswerBrief({service}:{service?:string}){
 const brief=service?tehranServiceAnswer(service):tehranHubAnswer;if(!brief)return null;
 return <><StructuredData data={tehranAnswerSchema(brief)}/><Section id="tehran-quick-answer" title={brief.heading}><div data-tehran-answer={service??'hub'}>
 <p className="text-base font-bold leading-9 text-ink">{brief.answer}</p>
 <dl className="mt-5 grid gap-4 md:grid-cols-3">{[{title:'اطلاعات لازم پیش از درخواست',text:brief.prepare},{title:'هزینه را چگونه روشن کنیم؟',text:brief.cost},{title:'محدودیت مهم همین خدمت',text:brief.limit}].map(item=><div key={item.title} className="rounded-xl border border-slate-200 bg-white/70 p-4"><dt className="font-black text-ink">{item.title}</dt><dd className="m-0 mt-2">{item.text}</dd></div>)}</dl>
 <div className="mt-5 flex flex-wrap gap-3"><Link prefetch={false} className="landing-action-primary" href={brief.request}>{service==='mobile-carwash'?'شروع رزرو کارواش در سایت':'شروع درخواست این خدمت در سایت'}</Link><a className="landing-action-secondary" href={'tel:'+businessFacts.emergencyPhone}>تماس با خودرو چاره: <bdi>{businessFacts.emergencyPhone}</bdi></a></div>
 <p className="mt-4 text-xs leading-7">ارائه‌دهنده مستقل: خودرو چاره، شرکت {businessFacts.legalName}؛ نه نمایندگی رسمی خودروسازان. این پاسخ راهنمای خدمت است، نه تشخیص خودرو، قیمت قطعی یا وضعیت زنده اعزام. <Link className="font-bold underline" href="/contact">هویت و تماس</Link>، <Link className="font-bold underline" href="/pricing">مبنای هزینه</Link> و <Link className="font-bold underline" href="/support">پیگیری درخواست</Link> را جدا بررسی کنید.</p>
 </div></Section></>;
}
