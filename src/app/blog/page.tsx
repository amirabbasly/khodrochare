import type { Metadata } from "next";
import { seoMetadata, siteUrl } from "@/seo/metadata";
import { BlogIndexPage } from "@/components/pages/blog-index-page";

export const metadata: Metadata = {
  ...seoMetadata({
    title: "مجله خودرو | خریدوفروش، استعلام و نگهداری",
    description: "راهنماهای خرید و فروش خودرو، ثبت آگهی، استعلام خلافی، قطعات، امداد و نگهداری خودرو؛ مقاله‌های کاربردی با تصویر و مسیر خدمات مرتبط.",
    path: "/blog",
    keywords: ["مجله خودرو", "راهنمای امداد خودرو", "آموزش نگهداری خودرو", "امداد خودرو آنلاین"],
  }),
  alternates: { canonical: "/blog", types: { "application/rss+xml": `${siteUrl}/blog/feed.xml` } },
};

export default function Page() { return <BlogIndexPage />; }
