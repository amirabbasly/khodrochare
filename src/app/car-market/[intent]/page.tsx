import {notFound} from 'next/navigation';
import Link from 'next/link';
import {marketIntents,marketIntentPath} from '@/content/market-growth';
import {SubpageShell} from '@/components/site/subpage-shell';
import {LandingHeader,LandingSchemas,Section,LinkGrid,Questions} from '@/components/seo/landing-ui';
import {StructuredData} from '@/components/seo/structured-data';
import {WebsiteCarMarket} from '@/components/website/car-market';
import {absoluteUrl,seoMetadata,siteUrl} from '@/seo/metadata';
export const dynamicParams=false;
export function generateStaticParams(){return marketIntents.map(item=>({intent:item.slug}));}
async function resolve(params:Promise<{intent:string}>){const {intent}=await params;const item=marketIntents.find(item=>item.slug===intent);if(!item)notFound();return item;}
export async function generateMetadata({params}:{params:Promise<{intent:string}>}){const item=await resolve(params);return seoMetadata({title:item.title,description:item.description,path:marketIntentPath(item.slug),image:'/images/market-guides/'+item.image+'.webp'});}
export default async function Page({params}:{params:Promise<{intent:string}>}){const item=await resolve(params),path=marketIntentPath(item.slug);return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}>
 <LandingSchemas path={path} title={item.title} description={item.description} image={'/images/market-guides/'+item.image+'.webp'} crumbs={[{name:'خرید و فروش خودرو',path:'/car-market'}]}/>
 <StructuredData data={{'@context':'https://schema.org','@type':'Service','@id':absoluteUrl(path)+'#service',name:item.title,description:item.description,url:absoluteUrl(path),category:'خرید و فروش خودرو',provider:{'@id':siteUrl+'/#organization'},availableChannel:{'@type':'ServiceChannel',serviceUrl:absoluteUrl(item.slug==='post-ad'?path:item.action.href)},mainEntityOfPage:{'@id':absoluteUrl(path)+'#webpage'}}}/>
 <LandingHeader title={item.title} intro={item.intro} image={'/images/market-guides/'+item.image+'.webp'} crumbs={[{label:'خرید و فروش خودرو',href:'/car-market'},{label:item.slug==='buy'?'خرید خودرو':item.slug==='sell'?'فروش خودرو':'ثبت آگهی'}]} primaryAction={item.action}/>
 <div className="site-container mt-3 text-xs leading-7 text-slate-500">تصویر مفهومی و تولیدشده با هوش مصنوعی است؛ خودروی موجود برای فروش، مشتری واقعی یا گزارش کارشناسی نیست.</div>
 {item.slug==='post-ad'&&<div id="listing-form" className="scroll-mt-24"><WebsiteCarMarket publish standalone={false}/></div>}
 {item.sections.map(section=><Section key={section.title} title={section.title}><p>{section.body}</p></Section>)}
 <Questions title="پرسش‌های این مسیر" items={item.faqs}/>
 <Section title="راهنما و ادامه مسیر"><LinkGrid label="مسیرهای مرتبط معامله و آگهی خودرو" links={[{title:'راهنمای تصویری مرتبط با این تصمیم',href:'/blog/'+item.article},...marketIntents.filter(other=>other.slug!==item.slug).map(other=>({title:other.title,href:marketIntentPath(other.slug)})),{title:'همه آگهی‌ها',href:'/car-market'},{title:'استعلام خلافی خودرو',href:'/vehicle-inquiries/traffic-fines'},{title:'همه خدمات خودرو چاره',href:'/services'}]}/><p>این صفحه جایگزین بررسی فنی، احراز اختیار فروشنده یا مشاوره حقوقی نیست. برای ابهام در مرحله سامانه، از <Link href="/support" className="font-bold underline">پشتیبانی</Link> پیگیری کنید.</p></Section>
 </SubpageShell>;}
