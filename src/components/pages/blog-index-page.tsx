import {onlineSecurityArticle} from '@/content/blog-online-security';
import {marketGrowthArticles} from '@/content/blog-market-growth';
import { roadsideDecisionGuides } from "@/content/roadside-decision-guides";
import { ArticlePagination } from "@/components/seo/article-pagination";

import { BrandedImage as Image } from "@/components/site/branded-image";
import Link from "next/link";
import { SubpageShell } from "@/components/site/subpage-shell";
import { blogPosts } from "@/content/blog";
import { StructuredData } from "@/components/seo/structured-data";
import { breadcrumbSchema, itemListSchema, webPageSchema } from "@/seo/schemas";
import { blogPagePath, blogPageSize } from "@/seo/blog-pagination";

const topics = [
  ["خرید خودرو", "/car-market/buy"],
  ["ثبت آگهی", "/car-market/post-ad"],
  ["استعلام خلافی", "/vehicle-inquiries/traffic-fines"],
  ["امداد خودرو آنلاین", "/services/roadside-assistance"],
  ["امداد خودرو تهران", "/تهران"],
  ["امداد خودرو کرج", "/کرج"],
  ["یدک‌کش و خودروبر", "/services/flatbed-carrier"],
  ["مکانیک سیار", "/services/mobile-mechanic"],
  ["باتری و برق", "/services/battery-replacement"],
] as const;

export function BlogIndexPage({ currentPage = 1 }: { currentPage?: number }) {
  const [lead, second, third, ...posts] = blogPosts;
  const path = blogPagePath(currentPage);
  const listedPosts = currentPage === 1 ? [lead, second, third, ...posts.slice(0, blogPageSize)] : posts.slice((currentPage - 1) * blogPageSize, currentPage * blogPageSize);
  return <SubpageShell>
    <StructuredData data={breadcrumbSchema([{ name: "صفحه اصلی", path: "/" }, { name: "مجله خودرو چاره" }], path)} />
    <StructuredData data={webPageSchema({ type: "CollectionPage", name: "مجله خودرو چاره", description: "مقالات تخصصی امداد خودرو، حمل خودرو، مکانیک سیار و نگهداری خودرو.", path, breadcrumb: true })} />
    <StructuredData data={itemListSchema({ name: "مقالات مجله خودرو چاره", path, items: listedPosts.map((post) => ({ name: post.title, path: `/blog/${post.slug}` })) })} />
    <div className="bg-[#f6f6f4] pb-16" dir="rtl">{currentPage===1&&<section className="site-container py-6" aria-label="مقاله جدید امداد خودرو آنلاین"><Link className="grid overflow-hidden rounded-2xl border border-orange-200 bg-white md:grid-cols-[280px_1fr]" href={'/blog/'+onlineSecurityArticle.slug}><div className="relative min-h-44"><Image src={onlineSecurityArticle.image} alt={onlineSecurityArticle.imageAlt??onlineSecurityArticle.title} fill sizes="(max-width:768px) 100vw,280px" className="object-cover"/></div><div className="p-6"><p className="text-xs font-bold">راهنمای جدید خدمات اینترنتی</p><h2 className="mt-2 text-xl font-black">{onlineSecurityArticle.title}</h2><p className="mt-3 text-sm leading-8">{onlineSecurityArticle.excerpt}</p></div></Link></section>}{currentPage===1&&<section className="site-container py-8" aria-label="راهنماهای خرید، آگهی و استعلام"><h2 className="text-2xl font-black">راهنماهای خریدوفروش، آگهی و پرداخت</h2><div className="mt-5 grid gap-5 md:grid-cols-3">{marketGrowthArticles.map(post=><Link key={post.slug} href={'/blog/'+post.slug} className="overflow-hidden rounded-2xl border border-slate-200 bg-white"><div className="relative aspect-video"><Image src={post.image} alt={post.imageAlt??post.title} fill sizes="(max-width:768px) 100vw,33vw" loading="lazy" className="object-cover"/></div><div className="p-5"><h3 className="font-black">{post.title}</h3><p className="mt-3 text-sm leading-8">{post.excerpt}</p></div></Link>)}</div></section>}
      <section className="border-b border-slate-200 bg-white"><div className="site-container flex min-h-14 items-center gap-4 overflow-hidden"><strong className="shrink-0 rounded-lg bg-brand-orange px-4 py-2 text-xs text-white">آخرین مطالب</strong><div className="flex min-w-0 items-center gap-8 overflow-hidden whitespace-nowrap text-xs font-bold text-slate-600">{blogPosts.slice(0, 5).map(post => <Link key={post.slug} href={`/blog/${post.slug}`} className="hover:text-brand-orange">{post.title}</Link>)}</div></div></section>
      <section className="site-container py-8 md:py-12">
        <div className="flex flex-wrap items-end justify-between gap-5"><div><span className="text-xs font-black text-brand-orange">مجله خودرو چاره</span><h1 className="mt-2 text-3xl font-black tracking-tight text-ink md:text-5xl">راهنمای خریدوفروش، استعلام و نگهداری خودرو{currentPage > 1 ? `؛ صفحه ${currentPage.toLocaleString("fa-IR")}` : ""}</h1><p className="mt-4 max-w-3xl text-sm leading-8 text-slate-600">از مقایسه آگهی و ثبت خودرو تا استعلام خلافی، نگهداری و خدمات سیار؛ هر راهنما با مسیر مرتبط ادامه پیدا می‌کند.</p></div><div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-center shadow-sm"><strong className="block text-2xl text-ink">{blogPosts.length.toLocaleString("fa-IR")}</strong><span className="text-xs text-slate-500">مقاله تخصصی</span></div></div>
        <nav className="mt-7 flex gap-2 overflow-x-auto pb-2" aria-label="موضوعات مجله">{topics.map(([label, href], index) => <Link key={href} href={href} className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-black ${index === 0 ? "border-brand-orange bg-brand-orange text-white" : "border-slate-200 bg-white text-slate-600 hover:border-brand-orange hover:text-brand-orange"}`}>{label}</Link>)}</nav>
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.35fr_.65fr]">
          <Link href={`/blog/${lead.slug}`} className="group relative min-h-[430px] overflow-hidden rounded-3xl bg-ink shadow-card md:min-h-[540px]"><Image src={lead.image} alt={lead.title} fill priority sizes="(min-width:1024px) 66vw,100vw" className="object-cover transition duration-500 group-hover:scale-[1.03]"/><div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"/><div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-9"><span className="rounded-md bg-brand-orange px-3 py-2 text-[11px] font-black">{lead.category}</span><h2 className="mt-4 max-w-3xl text-2xl font-black leading-[1.7] md:text-4xl">{lead.title}</h2><p className="mt-3 max-w-2xl text-sm leading-8 text-slate-200">{lead.excerpt}</p><span className="mt-4 block text-xs text-slate-300">{lead.publishedAt} · {lead.readTime} مطالعه</span></div></Link>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">{[second, third].map(post => <Link key={post.slug} href={`/blog/${post.slug}`} className="group relative min-h-[255px] overflow-hidden rounded-3xl bg-ink shadow-card"><Image src={post.image} alt={post.title} fill sizes="(min-width:1024px) 32vw,50vw" className="object-cover transition duration-500 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent"/><div className="absolute inset-x-0 bottom-0 p-5 text-white"><span className="text-[10px] font-black text-orange-300">{post.category}</span><h2 className="mt-2 text-lg font-black leading-8">{post.title}</h2><span className="mt-2 block text-[10px] text-slate-300">{post.readTime} مطالعه</span></div></Link>)}</div>
        </div>
      </section>
      <section className="site-container grid gap-8 lg:grid-cols-[1fr_320px]">
        <div><div className="flex items-center justify-between border-b-2 border-ink pb-3"><h2 className="text-2xl font-black">تازه‌ترین راهنماها</h2><Link href="/services" className="text-xs font-black text-brand-orange">همه خدمات ←</Link></div><ArticlePagination page={currentPage} posts={posts.map(({ slug, title, excerpt, category, publishedAt, readTime }) => ({ slug, title, excerpt, category, publishedAt, readTime }))} /></div>
        <aside><div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><h2 className="border-b-2 border-brand-orange pb-3 text-lg font-black">راهنمای خدمات فوری</h2><div className="mt-4 space-y-3">{topics.slice(0, 5).map(([label, href], index) => <Link key={href} href={href} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 hover:bg-orange-50"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ink text-xs font-black text-white">{(index + 1).toLocaleString("fa-IR")}</span><strong className="text-xs leading-6">{label}</strong></Link>)}</div><div className="mt-6 rounded-xl bg-ink p-5 text-white"><strong>خودرو در مسیر متوقف شده؟</strong><p className="mt-2 text-xs leading-7 text-slate-300">راهنمای هماهنگی آنلاین را ببینید یا مستقیم تماس بگیرید.</p><Link href="/app" className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-brand-orange px-4 text-xs font-black">راهنمای درخواست فوری</Link></div></div></aside>
      </section>
      <section className="site-container mt-8"><h2 className="text-xl font-black text-ink">راهنماهای انتخاب و پیگیری خدمات</h2><div className="mt-4 grid gap-4 md:grid-cols-2">{roadsideDecisionGuides.map(guide => <Link key={guide.path} href={guide.path} className="rounded-2xl border border-slate-200 p-5"><h3 className="font-bold text-ink">{guide.title}</h3><p className="mt-2 text-sm leading-7 text-slate-500">{guide.description}</p></Link>)}</div></section>
    </div>
  </SubpageShell>;
}
