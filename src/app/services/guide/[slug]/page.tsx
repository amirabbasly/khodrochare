import {notFound} from 'next/navigation';
import {serviceDetailGuides} from '@/content/service-detail-guides';
import {SubpageShell} from '@/components/site/subpage-shell';
import {LandingHeader,LandingSchemas,Section,LinkGrid,Questions} from '@/components/seo/landing-ui';
import {seoMetadata} from '@/seo/metadata';
export const dynamicParams=false;
export function generateStaticParams(){return serviceDetailGuides.map(item=>({slug:item.id}));}
async function resolve(params:Promise<{slug:string}>){const {slug}=await params;const item=serviceDetailGuides.find(item=>item.id===slug);if(!item)notFound();return item;}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const item=await resolve(params);return seoMetadata({title:item.title+'؛ راهنما و وضعیت دسترسی در خودرو چاره',description:item.purpose,path:item.path});}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const item=await resolve(params);const action={label:item.account?'ورود به حساب و مشاهده سوابق':item.hasForm?'رفتن به فرم درخواست کارشناسی':'بررسی وضعیت این بخش',href:item.account?'/account':'/online/'+item.id};
 return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}><LandingSchemas path={item.path} title={item.title} description={item.purpose} crumbs={[{name:'همه خدمات خودرو',path:'/services'}]}/><LandingHeader title={item.title+'؛ راهنما و وضعیت دسترسی'} intro={item.purpose} crumbs={[{label:'همه خدمات',href:'/services'},{label:item.title}]} primaryAction={action}/>
 <Section title="وضعیت این خدمت در سایت"><p>{item.account?'این موضوع از حساب کاربری دنبال می‌شود. راهنما، دسترسی به همه امکانات حساب یا انجام نهایی عملیات را تضمین نمی‌کند.':item.hasForm?'فرم ثبت درخواست کارشناسی در سایت وجود دارد. ثبت درخواست با تأیید سفارش، پرداخت احتمالی، پذیرش و انجام بازدید متفاوت است.':'ثبت نهایی آنلاین این بخش در نسخه فعلی در حال تکمیل است. این صفحه راهنماست؛ امکان سفارش، صدور، رزرو یا پرداخت فعال برای این بخش وعده داده نمی‌شود.'}</p></Section>
 <Section title="این خدمت را با چه چیزی اشتباه نگیریم؟"><p>{item.distinction}</p></Section>
 <Section title="پیش از اقدام چه چیزهایی را روشن کنیم؟"><ul className="list-disc pr-5">{item.checklist.map(point=><li key={point}>{point}</li>)}</ul><p>اطلاعات هویتی و مدارک را فقط در مسیر رسمی و با اختیار صاحب اطلاعات وارد کنید. برای پیگیری، نام خدمت، مرحله و شناسه درخواست احتمالی را نگه دارید؛ رمز ورود، رمز بانکی و کد یک‌بارمصرف را به اشخاص نفرستید.</p></Section>
 <Questions items={[{question:'آیا معرفی '+item.title+' به معنی انجام قطعی آن است؟',answer:item.account?'خیر. وضعیت امکانات و سابقه از داخل حساب مشخص می‌شود.':item.hasForm?'خیر. فرم درخواست با پذیرش، زمان هماهنگی و انجام کارشناسی مراحل جدا دارد.':'خیر. ثبت نهایی آنلاین این بخش در حال تکمیل است؛ معرفی خدمت به معنی فعال‌بودن عملیات نیست.'},{question:'آیا این راهنما مبلغ یا الزامات قانونی روز را تعیین می‌کند؟',answer:'خیر. مبلغ، مقررات و شرایط روز باید از مسیر معتبر همان خدمت یا مرجع ذی‌صلاح بررسی شوند. این صفحه نرخ‌نامه یا مجوز رسمی نیست.'}]}/>
 <Section title="ادامه از مسیر درست"><LinkGrid links={[{title:action.label,href:action.href},{title:'همه خدمات خودرو چاره',href:'/services'},{title:'انتخاب استعلام خودرو',href:'/vehicle-inquiries'},{title:'پشتیبانی و پیگیری',href:'/support'},{title:'حریم خصوصی',href:'/privacy'}]}/></Section>
 </SubpageShell>;
}
