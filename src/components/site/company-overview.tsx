import Link from "next/link";
import { businessFacts } from "@/content/business";
import { companyServices } from "@/content/company-services";

export function CompanyOverview() {
  return <section className="site-container mt-10 rounded-3xl border border-white/15 bg-[#07152f] p-6 text-white md:p-9" aria-labelledby="company-services-title" dir="rtl">
    <p className="text-xs font-bold text-orange-300">یک حساب؛ خدمات کامل خودرو</p>
    <h2 id="company-services-title" className="mt-3 text-2xl font-black leading-relaxed md:text-3xl">خودرو چاره؛ سوپر اپلیکیشن جامع خدمات خودرویی</h2>
    <p className="mt-4 max-w-4xl text-sm leading-8 text-slate-200">از امداد خودرو و کارواش سیار تا واردات، خرید و فروش، قطعات و استعلام‌های خودرو؛ با پشتوانه {businessFacts.importExperienceYears} سال پیشینه واردات و {businessFacts.automotiveExperienceYears} سال خدمات خودرویی مجموعه. خودرو چاره خود را اولین و جامع‌ترین سوپر اپلیکیشن خدمات خودرویی در ایران معرفی می‌کند.</p>
    <nav aria-label="خدمات کامل خودرو چاره" className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{companyServices.map(service => <Link key={service.path} href={service.path} prefetch={false} className="rounded-xl border border-white/20 bg-white/5 p-4 text-sm font-bold transition hover:border-orange-300 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-300">{service.category} ←</Link>)}</nav>
    <div className="mt-5 flex flex-wrap items-center gap-3"><Link href="/panel" prefetch={false} className="inline-flex min-h-12 items-center rounded-xl bg-brand-orange px-5 text-sm font-black text-slate-950">ورود و ثبت‌نام در پنل خدمات</Link><Link href="/panel?next=%2Fpanel%2Fhome%3Fview%3Dwallet" prefetch={false} className="inline-flex min-h-12 items-center rounded-xl border border-white/25 px-5 text-sm font-bold">کیف پول و سوابق حساب ←</Link></div>
    <p className="mt-5 text-sm leading-8 text-slate-200">{businessFacts.networkSize} در {businessFacts.coverageSummary}. {businessFacts.dispatchTime}.</p>
    <p className="mt-3 text-xs leading-7 text-slate-300"><Link href="/licenses" className="underline">مجوزها و هویت مجموعه</Link> · <Link href="/coverage" className="underline">محدوده پوشش</Link> · <Link href="/app" className="underline">دانلود و ورود به اپلیکیشن</Link></p>
  </section>;
}
