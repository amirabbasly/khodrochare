import type { Metadata } from "next";
import { BrandedImage as Image } from "@/components/site/branded-image";
import { CompanyOverview } from "@/components/site/company-overview";
import Link from "next/link";
import { Icon } from "@/components/home/home-ui";
import { ServiceMenuIcon } from "@/components/home/service-menu-icon";
import { SubpageShell } from "@/components/site/subpage-shell";
import { services } from "@/content/services";
import { menuServices, serviceCategories } from "@/content/service-menu";
import { StructuredData } from "@/components/seo/structured-data";
import { breadcrumbSchema, itemListSchema, webPageSchema } from "@/seo/schemas";
import { seoMetadata } from "@/seo/metadata";

export const metadata: Metadata = seoMetadata({
  title: "خدمات خودرو؛ امداد، واردات، قطعات و استعلام",
  description: "خدمات کامل خودرو چاره؛ امداد و کارواش سیار، واردات خودرو و قطعات، استعلام و پرداخت، تجهیزات تخصصی و خرید و فروش تضمینی ۲۴ ساعته خودرو.",
  path: "/services",
  keywords: ["خدمات امداد خودرو", "خدمات خودرو در محل", "یدک کش", "مکانیک سیار", "کارواش سیار"],
});

export default function ServicesPage() {
  return (
    <SubpageShell>
      <StructuredData data={breadcrumbSchema([{ name: "صفحه اصلی", path: "/" }, { name: "خدمات" }], "/services")} />
      <StructuredData data={webPageSchema({ type: "CollectionPage", name: "خدمات امداد خودرو و خدمات خودرو در محل", description: "فهرست کامل خدمات امداد خودرو، حمل خودرو و خدمات در محل خودرو چاره در تهران، کرج و شمال.", path: "/services", breadcrumb: true })} />
      <StructuredData data={itemListSchema({ name: "خدمات خودرو چاره", path: "/services", items: services.map((service) => ({ name: service.title, path: `/services/${service.slug}` })) })} />
      <section className="site-container pb-8 pt-12 text-center md:pt-16">
        <span className="inline-flex rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-black text-brand-orange">خدمات خودرو در تهران، کرج و شمال</span>
        <h1 className="mx-auto mt-5 max-w-3xl text-3xl font-black leading-[1.55] md:text-5xl">هر مشکل خودرو، یک مسیر روشن برای حل‌شدن</h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-slate-500">خدمت موردنیاز را انتخاب کنید، جزئیات و شرایط را بخوانید و برای اعزام متخصص یا هماهنگی خدمت در محل درخواست بفرستید.</p>
      </section>
      <section className="site-container grid gap-4 pb-4 md:grid-cols-2 xl:grid-cols-3" aria-label="فهرست خدمات خودرو">
        {services.map((service) => (
          <Link key={service.slug} href={`/services/${service.slug}`} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(15,30,48,.15)]">
            <div className="relative h-52 overflow-hidden"><Image src={service.image} alt={`${service.title} خودرو چاره`} fill sizes="(min-width:1280px) 33vw,(min-width:768px) 50vw,100vw" className="object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" /><span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-ink shadow-lg"><Icon name={service.icon} size={22} /></span></div>
            <div className="p-5"><p className="text-[10px] font-black text-brand-orange">{service.eyebrow}</p><h2 className="mt-2 text-xl font-black">{service.shortTitle}</h2><p className="mt-3 min-h-14 text-xs leading-7 text-slate-500">{service.summary}</p><div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs"><span className="text-slate-400">{service.eta}</span><strong className="text-brand-orange">جزئیات خدمت ←</strong></div></div>
          </Link>
        ))}
      </section>
      <section id="service-modules" className="site-container mt-12 min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-card sm:p-5 md:p-9" dir="rtl" aria-labelledby="service-modules-title">
        <div className="max-w-3xl">
          <p className="text-xs font-black text-brand-orange">خدمات اپلیکیشن و مسیرهای آنلاین</p>
          <h2 id="service-modules-title" className="mt-2 text-xl font-black leading-tight sm:text-2xl md:text-3xl">همه ماژول‌های خدمات خودرو چاره</h2>
          <p className="mt-3 text-sm leading-8 text-slate-600">از استعلام‌های خودرویی و پرداخت‌ها تا امداد و نگهداری، خریدوفروش، واردات و قطعات؛ فهرست زیر ماژول‌های ارائه‌شده در تجربه دیجیتال خودرو چاره را بر اساس موضوع نشان می‌دهد. برای جزئیات هر موضوع، راهنمای مرتبط را ببینید؛ فعال‌بودن ثبت نهایی هر درخواست در پنل و شرایط همان خدمت مشخص می‌شود.</p>
        </div>
        <div className="mt-5 grid min-w-0 grid-cols-3 gap-2 sm:mt-7 sm:gap-3 lg:grid-cols-2 lg:gap-5">
          {serviceCategories.map((category) => {
            const categoryPath = category.id === "payments" || category.id === "documents" ? "/vehicle-inquiries" : category.id === "trade" ? "/car-market" : category.id === "parts" ? "/store" : category.id === "motor" ? "/services" : category.id === "insurance" ? "/app" : "/services";
            return <section key={category.id} id={`module-${category.id}`} className="min-w-0 rounded-xl border border-slate-200 p-2 sm:p-3 lg:p-5">
              <div className="flex min-h-[76px] flex-col items-center justify-center gap-1 text-center lg:min-h-0 lg:flex-row lg:justify-start lg:gap-2 lg:text-right">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-brand-orange sm:h-8 sm:w-8"><ServiceMenuIcon kind={category.icon} /></span>
                <h3 className="line-clamp-2 min-w-0 text-[10px] font-extrabold leading-4 sm:text-xs lg:text-lg">{category.title}</h3>
              </div>
              <ul className="mt-4 hidden min-w-0 grid-cols-2 gap-3 lg:grid">
                {menuServices.filter((service) => service.category === category.id).map((service) => <li key={service.id} className="min-w-0 overflow-hidden rounded-lg bg-slate-50 p-2 sm:p-3">
                  <h4 className="truncate text-[11px] font-bold leading-5 text-ink sm:text-sm">{service.title}</h4>
                  <p className="mt-1 line-clamp-2 text-[10px] leading-4 text-slate-600 sm:text-xs sm:leading-6">{service.description}</p>
                  <Link href={service.guide ?? categoryPath} className="mt-1 inline-flex min-h-8 max-w-full items-center truncate text-[10px] font-bold leading-4 text-brand-orange sm:mt-2 sm:min-h-9 sm:text-xs">{service.guide ? "راهنمای این خدمت ←" : `جزئیات ${category.title} ←`}</Link>
                </li>)}
              </ul>
            </section>;
          })}
        </div>
      </section>
      <section className="site-container mt-12 grid gap-8 rounded-2xl bg-white p-7 shadow-card md:p-10" dir="rtl">
        <div><h2 className="text-2xl font-black md:text-3xl">خدمات امداد خودرو و خدمات خودرو در محل در تهران، کرج و شمال</h2><p className="mt-4 text-sm leading-8 text-slate-600">خودرو چاره مسیر دریافت کمک را از لحظه اعلام مشکل کوتاه می‌کند: شرح نشانه‌ها، انتخاب نوع خدمت، ثبت موقعیت و هماهنگی هزینه پیش از شروع. این ساختار برای زمان‌هایی طراحی شده که خودرو در خیابان، پارکینگ، محل کار یا مسیر متوقف شده و تصمیم سریع لازم است.</p><p className="mt-3 text-sm leading-8 text-slate-600">از کارواش سیار و سرویس‌های دوره‌ای تا باتری به باتری، تعویض لاستیک، مکانیک سیار، خودروبر کفی و یدک‌کش، هر صفحه توضیح می‌دهد خدمت برای چه موقعیتی مناسب است و چه زمانی باید خودرو به تعمیرگاه منتقل شود.</p></div>
        <div><h2 className="text-xl font-black">راهنمای انتخاب خدمت مناسب</h2><ul className="mt-4 grid gap-3 text-sm leading-7 text-slate-600 md:grid-cols-2"><li className="rounded-xl bg-slate-50 p-4">اگر خودرو روشن نمی‌شود، ابتدا باتری، امداد در محل یا دیاگ سیار را بررسی کنید.</li><li className="rounded-xl bg-slate-50 p-4">اگر خودرو نباید حرکت کند، کفی و خودروبر یا یدک‌کش گزینه ایمن‌تری است.</li><li className="rounded-xl bg-slate-50 p-4">برای پنچری و کم‌بادشدن لاستیک، ادامه رانندگی نکنید و خدمت پنچری سیار بگیرید.</li><li className="rounded-xl bg-slate-50 p-4">در شرایط تصادف، ابتدا محل را ایمن کنید و سپس برای انتقال خودرو درخواست ثبت کنید.</li></ul></div>
        <div className="border-t border-slate-100 pt-6"><h2 className="text-xl font-black">پوشش و هماهنگی امداد</h2><p className="mt-3 text-sm leading-8 text-slate-600">تمرکز عملیاتی فعلی خودرو چاره تهران، کرج و شمال است. زمان اعزام، نوع متخصص و هزینه به موقعیت، نوع خودرو و خدمت انتخاب‌شده بستگی دارد و پیش از شروع کار با شما هماهنگ می‌شود.</p><Link href="/coverage" className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-ink px-5 text-sm font-black text-white">دیدن محدوده پوشش</Link></div>
      </section>
      <CompanyOverview />
    </SubpageShell>
  );
}
