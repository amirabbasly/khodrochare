import Link from "next/link";
import { blogPagePath, blogPageSize } from "@/seo/blog-pagination";
type ArticleCard = { slug: string; title: string; excerpt: string; category: string; publishedAt: string; readTime: string };

/** Server-render one slice, keeping the complete archive reachable through real links. */
export function ArticlePagination({ posts, page = 1 }: { posts: ArticleCard[]; page?: number }) {
  const count = Math.max(1, Math.ceil(posts.length / blogPageSize));
  return <div className="scroll-mt-6" data-testid="article-pagination" id="latest-guide-pages">
    <p className="my-4 text-sm text-slate-600">صفحه {page.toLocaleString("fa-IR")} از {count.toLocaleString("fa-IR")}</p>
    <div className="grid gap-5 md:grid-cols-2">{posts.slice((page - 1) * blogPageSize, page * blogPageSize).map(post => <article key={post.slug} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-600"><span>{post.category}</span><span>{post.publishedAt} · {post.readTime}</span></div>
      <h3 className="mt-3 text-lg font-black leading-8 text-ink"><Link href={`/blog/${post.slug}`} prefetch={false}>{post.title}</Link></h3>
      <p className="mt-3 text-sm leading-8 text-slate-600">{post.excerpt}</p>
      <Link href={`/blog/${post.slug}`} prefetch={false} className="mt-3 inline-flex min-h-11 items-center text-sm font-bold text-brand-orange">مطالعه راهنما ←<span className="sr-only"> {post.title}</span></Link>
    </article>)}</div>
    {count > 1 && <nav aria-label="صفحه‌بندی تازه‌ترین راهنماها" className="mt-7 flex flex-wrap items-center justify-center gap-3">
      {page > 1 && <Link rel="prev" href={`${blogPagePath(page - 1)}#latest-guide-pages`} prefetch={false} className="article-page-control">قبلی</Link>}
      {Array.from({ length: count }, (_, index) => index + 1).map(index => <Link key={index} href={`${blogPagePath(index)}#latest-guide-pages`} prefetch={false} aria-label={`صفحه ${index} راهنماها`} aria-current={page === index ? "page" : undefined} className="article-page-control">{index.toLocaleString("fa-IR")}</Link>)}
      {page < count && <Link rel="next" href={`${blogPagePath(page + 1)}#latest-guide-pages`} prefetch={false} className="article-page-control">بعدی</Link>}
    </nav>}
  </div>;
}
