import type { Metadata } from "next";
import { seoMetadata, siteUrl } from "@/seo/metadata";
import { BlogIndexPage } from "@/components/pages/blog-index-page";

export const metadata: Metadata = {
  ...seoMetadata({
    title: "مجله خودرو | راهنمای خدمات و نگهداری",
    description: "مقالات تخصصی درباره امداد خودرو آنلاین، امداد خودرو تهران و کرج، خودروبر، یدک‌کش، مکانیک سیار، باتری و نگهداری خودرو.",
    path: "/blog",
    keywords: ["مجله خودرو", "راهنمای امداد خودرو", "آموزش نگهداری خودرو", "امداد خودرو آنلاین"],
  }),
  alternates: { canonical: "/blog", types: { "application/rss+xml": `${siteUrl}/blog/feed.xml` } },
};

export default function Page() { return <BlogIndexPage />; }
