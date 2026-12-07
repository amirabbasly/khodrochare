import { notFound, permanentRedirect } from "next/navigation";
import { BlogIndexPage } from "@/components/pages/blog-index-page";
import { blogArchivePaths, blogPagePath, parseBlogPage } from "@/seo/blog-pagination";
import { seoMetadata } from "@/seo/metadata";
export const dynamicParams = false;
export function generateStaticParams() { return blogArchivePaths.map(path => ({ page: path.split("/").at(-1)! })); }
async function resolve(params: Promise<{ page: string }>) {
  const page = parseBlogPage((await params).page);
  if (!page) notFound();
  if (page === 1) permanentRedirect("/blog");
  return page;
}
export async function generateMetadata({ params }: { params: Promise<{ page: string }> }) {
  const page = await resolve(params);
  return seoMetadata({ title: `راهنماهای خدمات خودرو؛ صفحه ${page.toLocaleString("fa-IR")}`, description: `صفحه ${page.toLocaleString("fa-IR")} مجله خودرو چاره؛ مجموعه راهنماهای امداد، حمل، نگهداری و خدمات خودرو، همراه لینک به مطالب و صفحات خدمات مرتبط.`, path: blogPagePath(page) });
}
export default async function Page({ params }: { params: Promise<{ page: string }> }) { return <BlogIndexPage currentPage={await resolve(params)} />; }
