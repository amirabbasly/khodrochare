import {notFound} from 'next/navigation';
import {decodeRouteParam} from '@/seo/route-params';
import {seoMetadata} from '@/seo/metadata';
import {tehranDistricts,districtPath} from '@/content/tehran-districts';
import {SubpageShell} from '@/components/site/subpage-shell';
import {LandingSchemas,LinkGrid,Section} from '@/components/seo/landing-ui';
const title='امداد خودرو مناطق ۲۲گانه تهران؛ راهنمای دسترسی هر منطقه';
const description='راهنمای مناطق یک تا بیست‌ودو تهران برای اعلام موقعیت، انتخاب تعمیر در محل یا حمل خودرو، دسترسی به محله‌ها و بررسی هزینه پیش از خدمت.';
export const dynamicParams=false;
export function generateStaticParams(){return [{city:'تهران'}];}
async function check(params:Promise<{city:string}>){if(decodeRouteParam((await params).city)!=='تهران')notFound();}
export async function generateMetadata({params}:{params:Promise<{city:string}>}){await check(params);return seoMetadata({title,description,path:'/تهران/districts'});}
export default async function Page({params}:{params:Promise<{city:string}>}){
 await check(params);return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}><LandingSchemas title={title} description={description} path="/تهران/districts" collection crumbs={[{name:'امداد خودرو تهران',path:'/تهران'}]}/><section className="landing-glass site-container mt-8 rounded-2xl p-6 md:p-8" dir="rtl"><h1 className="text-2xl font-black">{title}</h1><p className="mt-4 text-sm leading-8">منطقه را برای مطالعه راهنمای دسترسی انتخاب کنید. هر شماره یک صفحه اصلی دارد؛ نگارش عدد فارسی، لاتین و حروف، صفحه‌های تکراری جدا ندارند. برای ثبت درخواست، لوکیشن و ورودی دقیق خودرو همچنان لازم است.</p><p className="mt-3 text-sm leading-8">نام محله‌های این راهنما نمونه اعلام نشانی است؛ این فهرست نقشه رسمی مرز محله‌ها، نشانی شعب یا تضمین اعزام به هر نقطه نیست. نوع خدمت، ظرفیت، شرایط محل و زمان دسترسی باید برای همان درخواست بررسی شوند.</p></section><Section title="انتخاب منطقه تهران"><LinkGrid label="فهرست مناطق ۲۲گانه تهران" links={tehranDistricts.map(d=>({title:d.title,href:districtPath(d.id),description:'منطقه '+d.word+'؛ راهنمای دسترسی، انتخاب خدمت و هماهنگی هزینه'}))}/></Section><Section title="اگر شماره منطقه را نمی‌دانم؟"><p>از نام محله یا موقعیت دقیق شروع کنید؛ برای دریافت خدمت لازم نیست مرز مناطق را حدس بزنید. نشانی خیابان و جهت حرکت در بزرگراه از شماره منطقه برای دسترسی به خودرو کاربردی‌تر است.</p><LinkGrid links={[{title:'راهنمای محله‌های موجود تهران',href:'/تهران/neighborhoods'},{title:'همه خدمات امداد خودرو تهران',href:'/تهران'},{title:'درخواست بررسی خرابی در محل',href:'/online/roadside-assistance'},{title:'درخواست حمل با کفی',href:'/online/flatbed-carrier'}]}/></Section></SubpageShell>;
}
