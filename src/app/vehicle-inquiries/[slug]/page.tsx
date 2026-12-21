import Link from "next/link";
import { notFound } from "next/navigation";
import { findInquiryService, inquiryPath, inquiryRelease, inquiryServices } from "@/content/inquiry-services";
import { customerAppUrl } from "@/content/app-links";
import { SubpageShell } from "@/components/site/subpage-shell";
import { LandingHeader, LandingSchemas, LinkGrid, Questions, Section } from "@/components/seo/landing-ui";
import { StructuredData } from "@/components/seo/structured-data";
import { absoluteUrl, seoMetadata, siteUrl } from "@/seo/metadata";
import { WebsiteInquiry } from "@/components/website/inquiry-form";
import { LicensePointsCheckout } from "@/components/inquiries/license-points-checkout";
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
    <StructuredData data={{ "@context": "https://schema.org", "@type": "Service", "@id": `${absoluteUrl(path)}#service`, name: service.title, description: service.description, url: absoluteUrl(path), serviceType: service.keyword, category: "استعلام و پرداخت خودرو", provider: { "@id": `${siteUrl}/#organization` }, availableChannel: { "@type": "ServiceChannel", serviceUrl: isTrafficFines || isLicensePoints ? absoluteUrl(path) : customerAppUrl } }} />
    {isTrafficFines ? <WebsiteInquiry /> : isLicensePoints ? <LicensePointsCheckout /> : <>
      <LandingHeader title={service.title} intro={service.intro} image="/images/company/vehicle-inquiries.webp" crumbs={[{ label: "استعلام و پرداخت", href: "/vehicle-inquiries" }, { label: service.title }]} primaryAction={{ label: "شروع استعلام", href: "#start-inquiry" }} />
      <Section id="start-inquiry" title="شروع خدمت"><p>این خدمت از مسیر رسمی اپلیکیشن خودرو چاره ارائه می‌شود. برای این خدمت در سایت، ثبت سفارش یا پرداخت مستقلی فعال نشده است.</p><Link href={customerAppUrl} prefetch={false} data-app-entry="customer" className="inline-flex min-h-12 items-center rounded-lg bg-brand-orange px-5 font-bold text-slate-950">ورود به اپلیکیشن خودرو چاره ←</Link><p><Link href="/app" className="font-bold text-brand-orange underline">راهنمای دانلود و نصب</Link> · <Link href="/privacy" className="font-bold text-brand-orange underline">حریم خصوصی</Link></p></Section>
    </>}
    {service.sections.map(section => <Section key={section.title} title={section.title}><p>{section.body}</p>{section.bullets && <ol className="list-inside list-decimal space-y-2">{section.bullets.map(item => <li key={item}>{item}</li>)}</ol>}</Section>)}
    <Questions title={`پرسش‌های ${service.title}`} items={service.faqs} />
    <Section title="خدمات و راهنماهای مرتبط"><LinkGrid links={[{ title: "انتخاب خدمت استعلام", href: "/vehicle-inquiries" }, ...inquiryServices.filter(item => item.slug !== service.slug).map(item => ({ title: item.title, href: inquiryPath(item) })), { title: "خرید و فروش خودرو", href: "/car-market" }, { title: "تماس و پیگیری", href: "/contact" }]} /><p className="text-xs text-slate-500">تهیه و بازبینی: تحریریه خودرو چاره · <time dateTime={inquiryRelease}>۱۶ آذر ۱۴۰۵</time></p></Section>
  </SubpageShell>;
}
