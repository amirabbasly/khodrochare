import { decisionGuideDepth } from "@/content/decision-guide-depth";
import { services } from "@/content/services";
import { guideRelatedPaths, guideRelatedServices } from "@/content/seo-topic-architecture";
import Link from "next/link";
import { SubpageShell } from "@/components/site/subpage-shell";
import { LandingHeader, LandingSchemas, LinkGrid, Questions, Section } from "./landing-ui";
import { StructuredData } from "./structured-data";
import { siteUrl } from "@/seo/metadata";
import { invoiceUpdatedAt } from "@/content/content-revisions";
import { invoiceGuide, roadsideDecisionGuides, type DecisionGuide } from "@/content/roadside-decision-guides";

export function DecisionGuidePage({ guide, article = false }: { guide: DecisionGuide; article?: boolean }) {
  return <SubpageShell showGeneralFaq={false}>
    <LandingSchemas path={guide.path} title={guide.title} description={guide.description} crumbs={[{ name: "مجله خودرو چاره", path: "/blog" }]} />
    {article && <><StructuredData data={{ "@context": "https://schema.org", "@type": "Article", "@id": `${siteUrl}${guide.path}#article`, headline: guide.title, description: guide.description, dateModified: invoiceUpdatedAt, inLanguage: "fa-IR", mainEntityOfPage: { "@id": `${siteUrl}${guide.path}#webpage` }, author: { "@id": `${siteUrl}/#organization` }, publisher: { "@id": `${siteUrl}/#organization` }, image: `${siteUrl}/images/og-cover.jpg` }} /><p className="site-container mt-5 text-xs text-slate-500">بازبینی تحریریه خودرو چاره: <time dateTime={invoiceUpdatedAt}>{new Intl.DateTimeFormat("fa-IR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(invoiceUpdatedAt))}</time></p></>}
    <LandingHeader title={guide.title} intro={guide.description} crumbs={[{ label: "مجله", href: "/blog" }, { label: guide.title }]} primaryAction={{ label: "امداد خودرو آنلاین", href: "/امداد-خودرو-آنلاین" }} />
    {guide.sections.map(section => <Section key={section.title} title={section.title}><p>{section.body}</p>{section.subsections?.map(subsection => <div key={subsection.title}><h3 className="font-black text-ink">{subsection.title}</h3><p>{subsection.body}</p></div>)}{section.bullets && <ul className="list-inside list-disc space-y-2">{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}</Section>)}
    {guide.path === invoiceGuide.path && <Section title="چک‌لیست قابل دریافت برای ثبت و تحویل خدمت"><p>نسخه CSV چک‌لیست را برای پرونده شخصی یا هماهنگی خودروی کاری دریافت کنید. این فایل، الگوی سازمان‌دهی اطلاعات است و اطلاعات شخصی را به سایت ارسال نمی‌کند.</p><a href="/resources/roadside-handover-checklist.csv" download className="inline-flex min-h-11 items-center font-bold text-brand-orange underline">دریافت چک‌لیست فاکتور و تحویل خودرو</a></Section>}
    <article aria-label={`توضیحات تکمیلی ${guide.title}`} data-guide-depth>
      {(decisionGuideDepth[guide.path] ?? []).map(section => <Section key={section.title} title={section.title}><p>{section.body}</p>{section.subsections?.map(subsection => <div key={subsection.title}><h3 className="font-black text-ink">{subsection.title}</h3><p>{subsection.body}</p></div>)}{section.link && <p><Link className="font-bold text-brand-orange underline" href={section.link.href}>{section.link.title}</Link></p>}</Section>)}
    </article>
    <Questions items={guide.faqs} />
    <Section title="خدمات و راهنماهای مرتبط"><LinkGrid links={[
      ...(guideRelatedPaths[guide.path] ?? []).flatMap(path => { const item = roadsideDecisionGuides.find(g => g.path === path); return item ? [{ title: item.title, href: item.path }] : []; }),
      { title: "انتخاب خدمت و امداد خودرو آنلاین", href: "/امداد-خودرو-آنلاین" },
      { title: "نصب اپلیکیشن امداد خودرو", href: "/app" },
      { title: "هزینه خدمات و نرخ‌نامه حمل", href: "/pricing" },
      ...(guideRelatedServices[guide.path] ?? []).flatMap(slug => { const service = services.find(item => item.slug === slug); return service ? [{ title: service.title, href: `/services/${slug}` }] : []; }),
      { title: "هویت مجموعه و مجوزها", href: "/licenses" },
    ]} /><p>راهنمای عملی خودرو چاره برای استفاده آگاهانه از خدمات؛ شرایط هر خدمت از توافق و اسناد همان خدمت مشخص می‌شود. برای هماهنگی یا پیگیری، <Link href="/contact" className="font-bold text-brand-orange underline">با پشتیبانی خودرو چاره در ارتباط باشید</Link>.</p></Section>
  </SubpageShell>;
}
