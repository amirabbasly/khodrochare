import {notFound} from 'next/navigation';
import {decodeRouteParam} from '@/seo/route-params';
import {seoMetadata} from '@/seo/metadata';
import {neighborhoods} from '@/content/neighborhoods';
import {SubpageShell} from '@/components/site/subpage-shell';
import {Section,LinkGrid,LandingSchemas} from '@/components/seo/landing-ui';
import {TehranServiceActions} from '@/components/seo/tehran-service-actions';
const title='راهنمای محله‌های تهران؛ انتخاب محدوده برای درخواست امداد';
const description='فهرست راهنماهای محله‌ای موجود خودرو چاره در تهران؛ دسترسی، نشانه‌های محلی، انتخاب تعمیر یا حمل و لینک مستقیم صفحات مرتبط.';
export const dynamicParams=false;
export function generateStaticParams(){return [{city:'تهران'}];}
async function check(params:Promise<{city:string}>){if(decodeRouteParam((await params).city)!=='تهران')notFound();}
export async function generateMetadata({params}:{params:Promise<{city:string}>}){await check(params);return seoMetadata({title,description,path:'/تهران/neighborhoods'});}
export default async function Page({params}:{params:Promise<{city:string}>}){
 await check(params);const areas=neighborhoods.filter(n=>n.citySlug==='تهران');
 const regions=[['شمال-تهران','شمال تهران'],['غرب-تهران','غرب تهران'],['شرق-تهران','شرق تهران'],['مرکز-تهران','مرکز تهران'],['جنوب-تهران','جنوب تهران']];
 return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}><LandingSchemas title={title} description={description} path="/تهران/neighborhoods" collection crumbs={[{name:'امداد خودرو تهران',path:'/تهران'}]}/><Section title="انتخاب راهنمای محله"><h1 className="text-2xl font-black">{title}</h1><p>در این فهرست {areas.length.toLocaleString('fa-IR')} راهنمای محله‌ای موجود در سایت را می‌بینید؛ این عدد شمار همه محله‌های رسمی تهران یا ظرفیت لحظه‌ای شبکه نیست. نام محدوده به‌تنهایی برای اعزام کافی نیست؛ موقعیت دقیق، خیابان و ورودی قابل دسترس را هنگام درخواست مشخص کنید.</p><p>پهنه‌ها برای یافتن راهنمای دسترسی‌اند، نه مرز رسمی مناطق شهرداری. اگر نام محل شما در فهرست نیست، پوشش یا عدم پوشش را از نبود صفحه نتیجه نگیرید؛ امکان خدمت با لوکیشن و ظرفیت بررسی می‌شود.</p><LinkGrid links={regions.map(([slug,name])=>({title:name,href:'#'+slug}))}/></Section>
 {regions.map(([slug,name])=><Section key={slug} id={slug} title={'راهنمای محله‌های '+name}><LinkGrid label={'محله‌های '+name} links={areas.filter(n=>n.regionSlug===slug).map(n=>({title:'امداد خودرو '+n.name,href:'/تهران/'+n.slug,description:n.landmarks.join('، ')}))}/><p><a href={'/تهران/'+slug} className="font-bold underline">راهنمای دسترسی و خدمات {name}</a></p></Section>)}
 <TehranServiceActions/></SubpageShell>;
}
