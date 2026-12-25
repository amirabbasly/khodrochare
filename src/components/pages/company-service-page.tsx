import {marketHubCopy,marketIntents,marketIntentPath} from '@/content/market-growth';
import type {ReactNode} from "react";
import { webServicePath, webLoginPath } from "@/lib/web-services";
import { inquiryServices, inquiryPath } from "@/content/inquiry-services";
import Link from "next/link";
import { businessFacts } from "@/content/business";
import { companyRelease, companyServices, type CompanyService } from "@/content/company-services";
import { customerAppUrl } from "@/content/app-links";
import { SubpageShell } from "@/components/site/subpage-shell";
import { AnswerBox, LandingHeader, LandingSchemas, LinkGrid, Questions, Section } from "@/components/seo/landing-ui";
import { StructuredData } from "@/components/seo/structured-data";
import { serviceSchema } from "@/seo/schemas";

export function CompanyServicePage({ service: originalService, operational }: { service: CompanyService; operational?:ReactNode }) {
  const service:CompanyService=originalService.path==='/car-market'?{...originalService,...marketHubCopy}:originalService;
  const webDestination = webServicePath(service.path);
  return <SubpageShell showGeneralFaq={false} showWebServiceEntry={!operational}>
    {operational&&<div id="website-start">{operational}</div>}
    <LandingSchemas path={service.path} title={service.title} description={service.description} image={service.image} />
    <StructuredData data={serviceSchema({ name: service.title, description: service.description, path: service.path, area: "محدوده پوشش", image: service.image, category: service.category })} />
    <LandingHeader title={service.title} intro={service.intro} image={service.image} crumbs={[{ label: service.category }]} primaryAction={{ label: "مشاهده و شروع خدمت", href: operational ? "#website-start" : webDestination ? webLoginPath(webDestination) : customerAppUrl }} />
    <AnswerBox updatedAt={companyRelease}><p>{businessFacts.companyPositioning}؛ با پشتوانه {businessFacts.importExperienceYears} سال پیشینه واردات و {businessFacts.automotiveExperienceYears} سال خدمات خودرویی مجموعه. برای هماهنگی این خدمت از فرم همین سایت یا شماره <a href={`tel:${businessFacts.emergencyPhone}`} dir="ltr" className="font-bold underline">{businessFacts.emergencyPhone}</a> استفاده کنید.</p></AnswerBox>
    {service.path === "/car-market" && <><Section title="خرید، فروش یا ثبت آگهی؟"><LinkGrid label="مسیرهای تخصصی بازار خودرو" links={marketIntents.map(item=>({title:item.title,href:marketIntentPath(item.slug)}))}/></Section><Section id="publish" title="ثبت آگهی رایگان"><p><Link href="/online/create-listing">ثبت مشخصات، تصویر و انتشار آگهی در سایت ←</Link></p></Section><Section id="showrooms" title="نمایشگاه‌های خودرو"><p><Link href="/online/showrooms">صفحه نمایشگاه‌ها و وضعیت دسترسی ←</Link></p></Section></>}
    {service.path === "/vehicle-inquiries" && <Section title="انتخاب خدمت استعلام و پرداخت"><LinkGrid links={inquiryServices.map(item => ({ title: item.title, href: inquiryPath(item) }))} /></Section>}
    {service.sections.map(section => <Section key={section.title} title={section.title}><p>{section.body}</p>{section.bullets && <ul className="list-inside list-disc space-y-2">{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}</Section>)}
    <Questions title={`پرسش‌های ${service.category}`} items={service.faqs} />
    <Section title="خدمات مکمل در سوپر اپلیکیشن"><LinkGrid links={companyServices.filter(item => item.path !== service.path).map(item => ({ title: item.category, href: item.path }))} /></Section>
    <Section title="شبکه خدمات، مجوزها و پشتیبانی"><p>{businessFacts.networkSize} در {businessFacts.coverageSummary} فعالیت می‌کند. مجموعه طبق اعلام مدیریت مجوزهای لازم حوزه‌های فعالیت خود را دارد. اطلاعات هویت حقوقی و مسیر بررسی مجوزها و تماس در صفحات زیر آمده است.</p><LinkGrid links={[{ title: "مجوزها و هویت حقوقی", href: "/licenses" }, { title: "پوشش و شبکه خدمات", href: "/coverage" }, { title: "خدمات امداد و نگهداری", href: "/services" }, { title: "درباره خودرو چاره", href: "/about" }]} /><p><Link href="/app" className="font-bold text-brand-orange underline">دانلود و ورود به اپلیکیشن</Link> · <Link href="/contact" className="font-bold text-brand-orange underline">هماهنگی با پشتیبانی</Link></p></Section>
  </SubpageShell>;
}
