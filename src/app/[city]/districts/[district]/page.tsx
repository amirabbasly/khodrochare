import {DistrictDecisionGuide} from '@/components/seo/district-decision-guide';
import {districtDecisions} from '@/content/tehran-district-decisions';
import {DistrictAccessDiagram} from '@/components/seo/district-access-diagram';
import {notFound} from 'next/navigation';
import {decodeRouteParam} from '@/seo/route-params';
import {seoMetadata} from '@/seo/metadata';
import {tehranDistricts,districtPath} from '@/content/tehran-districts';
import {SubpageShell} from '@/components/site/subpage-shell';
import {LandingSchemas,Section,LinkGrid,Questions,SafetyNote} from '@/components/seo/landing-ui';
import {TehranServiceActions} from '@/components/seo/tehran-service-actions';
import {businessFacts} from '@/content/business';
export const dynamicParams=false;
export function generateStaticParams(){return tehranDistricts.map(d=>({city:'تهران',district:d.id}));}
async function resolve(params:Promise<{city:string;district:string}>){const p=await params;const district=tehranDistricts.find(d=>d.id===p.district);if(decodeRouteParam(p.city)!=='تهران'||!district)notFound();return district;}
export async function generateMetadata({params}:{params:Promise<{city:string;district:string}>}){const d=await resolve(params);return seoMetadata({title:d.title,description:d.description,path:districtPath(d.id)});}
export default async function Page({params}:{params:Promise<{city:string;district:string}>}){
 const d=await resolve(params);
 return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}><LandingSchemas title={d.title} description={d.description} path={districtPath(d.id)} area={'منطقه '+d.number+' تهران'} areaType="Place" crumbs={[{name:'امداد خودرو تهران',path:'/تهران'},{name:'راهنمای مناطق تهران',path:'/تهران/districts'}]}/>
<section className="landing-glass site-container mt-8 rounded-2xl p-6 text-sm leading-8 md:p-8" dir="rtl"><h1 className="text-2xl font-black text-ink">{d.title}</h1><p>{d.description}</p><p>منطقه {d.number}، منطقه {d.id} و منطقه {d.word} در این راهنما به یک محدوده اشاره دارند. نام محله‌ها برای اعلام نشانی است، نه تعیین مرز رسمی یا معرفی شعبه و امدادگر مستقر. امکان خدمت و زمان رسیدن با نقطه دقیق، دسترسی و ظرفیت همان درخواست بررسی می‌شود.</p><a className="landing-action-primary" href={'tel:'+businessFacts.emergencyPhone}>تماس برای هماهنگی <bdi>{businessFacts.emergencyPhone}</bdi></a><DistrictAccessDiagram number={d.number}/></section>
 {d.sections.map(section=><Section key={section.title} title={section.title}><p>{section.body}</p></Section>)}
 <Section title="راهنمای محله و انتخاب خدمت مرتبط"><LinkGrid links={[...d.links,{title:'راهنمای هر ۲۲ منطقه تهران',href:'/تهران/districts'},{title:'فهرست محله‌های تهران',href:'/تهران/neighborhoods'},{title:'همه خدمات و مناطق تهران',href:'/تهران'},{title:'انتخاب روش حمل با کفی',href:'/تهران/خودروبر'},{title:'عیب‌یابی با مکانیک سیار',href:'/تهران/مکانیک-سیار'}]}/></Section>
 <DistrictDecisionGuide id={d.id}/>
 <TehranServiceActions/>
 <Questions title={'پرسش‌های درخواست امداد در منطقه '+d.number} items={[{question:districtDecisions[d.id].question,answer:districtDecisions[d.id].answer},{question:'آیا داشتن صفحه منطقه به معنی شعبه ثابت در آن است؟',answer:'خیر. این صفحه راهنمای اعلام موقعیت و انتخاب خدمت است، نه نشانی شعبه. پذیرش و زمان اعزام پس از بررسی ظرفیت و دسترسی اعلام می‌شود.'},{question:'برای استعلام هزینه چه اطلاعاتی آماده کنم؟',answer:'نوع خدمت، مدل و گیربکس، لوکیشن و شرایط دسترسی را بگویید؛ برای حمل، مقصد، وضعیت چرخ و رمپ هم لازم است. هزینه حضور، اجرت، قطعه و حمل را جدا بررسی کنید.'}]}/><SafetyNote/></SubpageShell>;
}
