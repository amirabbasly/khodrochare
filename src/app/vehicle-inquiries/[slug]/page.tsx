import { notFound } from "next/navigation";
import { findInquiryService, inquiryPath, inquiryRelease, inquiryServices } from "@/content/inquiry-services";
import { SubpageShell } from "@/components/site/subpage-shell";
import { LandingSchemas, LinkGrid, Questions, Section } from "@/components/seo/landing-ui";
import { StructuredData } from "@/components/seo/structured-data";
import { absoluteUrl, seoMetadata, siteUrl } from "@/seo/metadata";
import { WebsiteInquiry } from "@/components/website/inquiry-form";
import { WebsiteLicensePoints } from "@/components/website/license-points";
import { WebsiteServiceAvailability } from "@/components/website/service-availability";
export const dynamicParams = false;
export function generateStaticParams() { return inquiryServices.map(service => ({ slug: service.slug })); }
async function resolve(params: Promise<{ slug: string }>) { const service = findInquiryService((await params).slug); if (!service) notFound(); return service; }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const service = await resolve(params);
  return seoMetadata({ title: service.title, description: service.description, path: inquiryPath(service), keywords: [service.keyword, ...service.secondary], image: "/images/company/vehicle-inquiries.webp" });
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const service = await resolve(params); const path = inquiryPath(service); const isTrafficFines = service.slug === "traffic-fines"; const isLicensePoints = service.slug === "license-points";
  return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}>
    <LandingSchemas path={path} title={service.title} description={service.description} image="/images/company/vehicle-inquiries.webp" crumbs={[{ name: "استعلام و پرداخت خودرو", path: "/vehicle-inquiries" }]} />
    <StructuredData data={{ "@context": "https://schema.org", "@type": "Service", "@id": `${absoluteUrl(path)}#service`, name: service.title, description: service.description, url: absoluteUrl(path), serviceType: service.keyword, category: "استعلام و پرداخت خودرو", provider: { "@id": `${siteUrl}/#organization` }, availableChannel: { "@type": "ServiceChannel", serviceUrl: absoluteUrl(path) } }} />
    {isTrafficFines ? <WebsiteInquiry /> : isLicensePoints ? <WebsiteLicensePoints /> : <WebsiteServiceAvailability slug={service.slug} title={service.title} description={service.description}/>}
    {isTrafficFines&&<Section title="هزینه استعلام، بدهی و نتیجه را از هم جدا کنید"><p>پرداخت هزینه دریافت اطلاعات با تسویه جریمه خودرو یکسان نیست. اگر پرداخت یا نتیجه پاسخ روشن نداشت، وضعیت همان سفارش را پیگیری کنید و ارسال دوباره را راه‌حل قطعی ندانید.</p><LinkGrid links={[{title:"راهنمای تصویری هزینه استعلام و رسید",href:"/blog/traffic-fines-inquiry-fee-vs-debt-receipt"},{title:"همه خدمات خودرو چاره",href:"/services"}]}/></Section>}
    {service.sections.map(section => <Section key={section.title} title={section.title}><p>{section.body}</p>{section.bullets && <ol className="list-inside list-decimal space-y-2">{section.bullets.map(item => <li key={item}>{item}</li>)}</ol>}</Section>)}
    <Questions title={`پرسش‌های ${service.title}`} items={service.faqs} />
    <Section title="خدمات و راهنماهای مرتبط"><LinkGrid links={[{ title: "انتخاب خدمت استعلام", href: "/vehicle-inquiries" }, ...inquiryServices.filter(item => item.slug !== service.slug).map(item => ({ title: item.title, href: inquiryPath(item) })), { title: "خرید و فروش خودرو", href: "/car-market" }, { title: "تماس و پیگیری", href: "/contact" }]} /><p className="text-xs text-slate-500">تهیه و بازبینی: تحریریه خودرو چاره · <time dateTime={inquiryRelease}>۱۶ آذر ۱۴۰۵</time></p></Section>
  </SubpageShell>;
}
