import Link from 'next/link';
import {SubpageShell} from '@/components/site/subpage-shell';
import {LandingHeader,LandingSchemas,Section,LinkGrid} from '@/components/seo/landing-ui';
import {StructuredData} from '@/components/seo/structured-data';
import {itemListSchema} from '@/seo/schemas';
import {seoMetadata} from '@/seo/metadata';
import {publicServiceDirectory,additionalServiceGuides,serviceCategories} from '@/content/public-service-directory';

const title='خدمات خودرو چاره؛ خریدوفروش، آگهی، خلافی، قطعات و خدمات سیار';
const description='مرجع مسیرهای خدمات خودرو چاره؛ خرید و فروش خودرو، ثبت آگهی، استعلام خلافی و گواهینامه، قطعات، واردات و خدمات سیار؛ با تفکیک مسیر ثبت، حساب و خدمات درحال‌تکمیل.';
export const metadata=seoMetadata({title,description,path:'/services',image:'/images/company/car-market.webp'});
export default function ServicesPage(){return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}>
 <LandingSchemas path="/services" title={title} description={description} collection/>
 <StructuredData data={itemListSchema({name:'فهرست موضوعی خدمات خودرو چاره',path:'/services',items:publicServiceDirectory.map(item=>({name:item.title,path:item.path}))})}/>
 <LandingHeader title="خدمات خودرویی خودرو چاره؛ از معامله تا نگهداری" intro={description} image="/images/company/car-market.webp" crumbs={[{label:'همه خدمات خودرو'}]} primaryAction={{label:'انتخاب موضوع خدمت',href:'#service-categories'}}/>
 <Section title="یک فهرست، با وضعیت روشن هر مسیر"><p>خودرو چاره فقط مسیر امداد نیست؛ خریدوفروش و ثبت آگهی، استعلام‌ها، قطعات، واردات و خدمات سیار هم در این فهرست معرفی می‌شوند. داشتن نام خدمت در فهرست به معنی فعال‌بودن ثبت نهایی آن نیست. کارت‌ها بین مسیر ثبت یا مشاهده، حساب و صفحه معرفی/وضعیت دسترسی فرق می‌گذارند. تأیید ثبت، نتیجه استعلام، موجودی کالا یا انتشار آگهی فقط از پاسخ معتبر همان سامانه مشخص می‌شود.</p><LinkGrid label="مسیرهای اصلی خدمات خودرو" links={[{title:'خرید خودرو',href:'/car-market/buy'},{title:'فروش خودرو',href:'/car-market/sell'},{title:'ثبت آگهی خودرو',href:'/car-market/post-ad'},{title:'استعلام خلافی خودرو',href:'/vehicle-inquiries/traffic-fines'},{title:'فروشگاه قطعات',href:'/store'},{title:'واردات خودرو و قطعه',href:'/imports'}]}/></Section>
 <Section id="service-categories" title="خدمات را بر اساس موضوع پیدا کنید"><nav aria-label="موضوعات خدمات خودرو" className="flex flex-wrap gap-4">{serviceCategories.map(category=><a className="font-bold underline" key={category.id} href={'#services-'+category.id}>{category.title}</a>)}</nav></Section>
 {serviceCategories.map(category=><Section key={category.id} id={'services-'+category.id} title={category.title}><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-service-category={category.id}>{publicServiceDirectory.filter(item=>item.category===category.id).map(item=><article key={item.id} data-public-service={item.id} className="rounded-xl border border-slate-200 p-4"><h3 className="font-black text-ink"><Link prefetch={false} href={item.path}>{item.title}</Link></h3><p>{item.description}</p><p className="mt-3 text-xs font-bold">{item.stateLabel}</p><Link prefetch={false} className="mt-3 inline-block min-h-11 font-bold underline" href={item.path}>راهنما و مسیر این خدمت</Link></article>)}</div></Section>)}
 <Section title="راهنماهای تخصصی تکمیلی"><LinkGrid label="سایر راهنماهای خدمات فنی خودرو" links={additionalServiceGuides.map(service=>({title:service.shortTitle,href:'/services/'+service.slug,description:service.summary}))}/></Section>
 <Section title="پیش از ثبت یا پرداخت"><p>برای هر خدمت، شرایط، دامنه کار و مبلغ همان مسیر را بخوانید. راهنمای عمومی قیمت قطعی، موجودی یا تأیید هویت و کیفیت طرف معامله نیست. اطلاعات مالک، مدارک و اطلاعات بانکی را در بخش عمومی منتشر نکنید. خدمات حضوری به موقعیت و ظرفیت وابسته‌اند؛ خدمات مالی و اطلاعاتی هم به پاسخ سرویس‌دهنده مربوط وابسته‌اند.</p><LinkGrid links={[{title:'هویت و اطلاعات مرجع',href:'/facts'},{title:'پشتیبانی و پیگیری',href:'/support'},{title:'حریم خصوصی',href:'/privacy'},{title:'راهنماهای خرید، آگهی و پرداخت',href:'/blog'}]}/></Section>
 </SubpageShell>;}
