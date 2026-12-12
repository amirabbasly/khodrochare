import Link from "next/link";
import { SubpageShell } from "@/components/site/subpage-shell";
import { LandingHeader, LandingSchemas, Section, Questions, LinkGrid } from "@/components/seo/landing-ui";
import { businessFacts } from "@/content/business";
import { batteryJourneys, type BatteryJourney } from "@/content/battery-journeys";

export function BatteryJourneyPage({ page }: { page: BatteryJourney }) {
 const request = "/panel?next=" + encodeURIComponent("/panel/home?view=service&service=roadside");
 const market = "/panel?next=" + encodeURIComponent("/panel/home?view=market");
 return <SubpageShell showGeneralFaq={false}>
  <LandingSchemas path={page.path} title={page.title} description={page.description} crumbs={[{name:"برق و باتری خودرو",path:"/battery"}]} image="/images/services/battery-replacement-v2.webp" />
  <LandingHeader title={page.title} intro={page.description} image="/images/services/battery-replacement-v2.webp" crumbs={[{label:"برق و باتری",href:"/battery"},{label:page.keyword}]} primaryAction={{label:"شروع درخواست بررسی باتری",href:request}} />
  <Section title="مسیر سریع انتخاب و هماهنگی">
   <p>ارسال رایگان در محدوده‌های تحت پوشش · گارانتی از ۱۲ ماه متناسب با مدل باتری · ارسال فاکتور برای تمام سفارش‌ها</p>
   <div className="flex flex-wrap gap-3"><a className="inline-flex min-h-12 items-center rounded-lg bg-brand-orange px-5 font-bold text-slate-950" href={`tel:${businessFacts.emergencyPhone}`}>تماس برای خدمات باتری: <bdi>{businessFacts.emergencyPhone}</bdi></a><Link className="inline-flex min-h-12 items-center rounded-lg border border-slate-300 px-5 font-bold" href={request}>درخواست آنلاین بررسی و تعویض</Link><Link className="inline-flex min-h-12 items-center rounded-lg border border-slate-300 px-5 font-bold" href={market}>مقایسه پیشنهادهای بازار قطعات</Link></div>
   <p>محدوده معرفی‌شده: {businessFacts.coverageSummary}. برای نشانی دقیق و زمان مراجعه، شرایط همان درخواست را هماهنگ کنید.</p>
  </Section>
  <article data-battery-journey>{page.sections.map(section=><Section key={section.title} title={section.title}>{section.paragraphs.map(text=><p key={text}>{text}</p>)}<h3 className="font-black text-ink">{section.subtitle}</h3><p>{section.detail}</p></Section>)}</article>
  <Questions items={page.faqs} />
  <Section title="راهنماها و خدمات مرتبط"><LinkGrid links={[{title:"مرجع باتری خودرو و انتخاب مشخصات",href:"/battery"},...batteryJourneys.filter(item=>item.path!==page.path).map(item=>({title:item.title,href:item.path})),{title:"تست و تعویض باتری در محل",href:"/services/battery-replacement"},{title:"باتری‌به‌باتری و راه‌اندازی کمکی",href:"/services/jump-start"},{title:"انتخاب بین راه‌اندازی و تعویض",href:"/guides/jump-start-or-battery-replacement"},{title:"راهنمای امداد خودرو آنلاین",href:"/امداد-خودرو-آنلاین"},{title:"پوشش و دسترسی محل",href:"/coverage"}]} /><p>برای شروع، وارد حساب مشتری شوید؛ مشخصات و شرایط قطعه و خدمت را در مسیر همان درخواست بررسی و پیگیری کنید.</p><Link className="inline-flex min-h-12 items-center font-bold text-brand-orange underline" href={request}>ورود و ادامه هماهنگی باتری</Link></Section>
 </SubpageShell>;
}
