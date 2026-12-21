import {WebsiteInquiry} from "@/components/website/inquiry-form";
import { webServicePath, webLoginPath } from "@/lib/web-services";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findInquiryService, inquiryPath, inquiryRelease, inquiryServices } from "@/content/inquiry-services";
import { customerAppUrl } from "@/content/app-links";
import { SubpageShell } from "@/components/site/subpage-shell";
import { LandingHeader, LandingSchemas, LinkGrid, Questions, Section } from "@/components/seo/landing-ui";
import { StructuredData } from "@/components/seo/structured-data";
import { absoluteUrl, seoMetadata, siteUrl } from "@/seo/metadata";
export const dynamicParams = false;
export function generateStaticParams() { return inquiryServices.map(service => ({ slug: service.slug })); }
async function resolve(params: Promise<{ slug: string }>) { const service = findInquiryService((await params).slug); if (!service) notFound(); return service; }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const service = await resolve(params);
  return seoMetadata({ title: service.title, description: service.slug==='traffic-fines'?'فرم استعلام خلافی خودرو در سایت خودرو چاره؛ ورود پلاک و اطلاعات مالک، پرداخت هزینه استعلام و پیگیری نتیجه با تأیید سمت سرور.':service.description, path: inquiryPath(service), keywords: [service.keyword, ...service.secondary], image: "/images/company/vehicle-inquiries.webp" });
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const service = await resolve(params); const path = inquiryPath(service); const webDestination = webServicePath(path); const entryUrl = webDestination ? webLoginPath(webDestination) : customerAppUrl;
  if(service.slug==='traffic-fines')return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}><LandingSchemas path={path} title={service.title} description="فرم استعلام خلافی در سایت خودرو چاره و پیگیری سفارش پس از تأیید پرداخت" image="/images/company/vehicle-inquiries.webp" crumbs={[{name:"استعلام و پرداخت خودرو",path:"/vehicle-inquiries"}]}/><WebsiteInquiry/><Section title="راهنمای استعلام خلافی"><p>در فرم بالای همین صفحه اطلاعات مالک و پلاک را وارد کنید. پرداخت هزینه استعلام در درگاه رسمی انجام می‌شود؛ نمایش نتیجه منوط به تأیید پرداخت و پاسخ سرویس مرجع است. پرداخت هزینه استعلام با تسویه اصل جریمه تفاوت دارد.</p><LinkGrid links={[{title:"حساب سایت",href:"/account"},{title:"کیف پول",href:"/account/wallet"},{title:"تماس و پیگیری",href:"/contact"}]}/></Section></SubpageShell>;
  return <SubpageShell showGeneralFaq={false}>
    <LandingSchemas path={path} title={service.title} description={service.description} image="/images/company/vehicle-inquiries.webp" crumbs={[{ name: "استعلام و پرداخت خودرو", path: "/vehicle-inquiries" }]} />
    <StructuredData data={{ "@context": "https://schema.org", "@type": "Service", "@id": `${absoluteUrl(path)}#service`, name: service.title, description: service.description, url: absoluteUrl(path), serviceType: service.keyword, category: "استعلام و پرداخت خودرو", provider: { "@id": `${siteUrl}/#organization` }, availableChannel: { "@type": "ServiceChannel", serviceUrl: webDestination ? absoluteUrl(entryUrl) : customerAppUrl } }} />
    <LandingHeader title={service.title} intro={service.intro} image="/images/company/vehicle-inquiries.webp" crumbs={[{ label: "استعلام و پرداخت", href: "/vehicle-inquiries" }, { label: service.title }]} primaryAction={{ label: "شروع استعلام", href: "#start-inquiry" }} />
    <Section id="start-inquiry" title="ورود به مسیر رسمی خدمت"><p>استعلام و پرداخت در اپلیکیشن مشتریان انجام می‌شود؛ این وب‌صفحه فرم استعلام یا درگاه پرداخت نیست.</p><Link href={entryUrl} prefetch={false} data-app-entry="customer" className="inline-flex min-h-12 items-center rounded-lg bg-brand-orange px-5 font-bold text-slate-950">{webDestination ? "شروع در سایت: " : "ورود به اپلیکیشن: "}{service.title} ←</Link><p><Link href="/app" className="font-bold text-brand-orange underline">راهنمای دانلود و نصب</Link> · <Link href="/privacy" className="font-bold text-brand-orange underline">حریم خصوصی</Link></p></Section>
    {service.sections.map(section => <Section key={section.title} title={section.title}><p>{section.body}</p>{section.bullets && <ol className="list-inside list-decimal space-y-2">{section.bullets.map(item => <li key={item}>{item}</li>)}</ol>}</Section>)}
    <Questions title={`پرسش‌های ${service.title}`} items={service.faqs} />
    <Section title="خدمات و راهنماهای مرتبط"><LinkGrid links={[{ title: "انتخاب خدمت استعلام", href: "/vehicle-inquiries" }, ...inquiryServices.filter(item => item.slug !== service.slug).map(item => ({ title: item.title, href: inquiryPath(item) })), { title: "خرید و فروش خودرو", href: "/car-market" }, { title: "تماس و پیگیری", href: "/contact" }]} /><p className="text-xs text-slate-500">تهیه و بازبینی: تحریریه خودرو چاره · <time dateTime={inquiryRelease}>۱۶ آذر ۱۴۰۵</time></p></Section>
  </SubpageShell>;
}
