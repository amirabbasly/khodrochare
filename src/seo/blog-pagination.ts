import { blogPosts } from "@/content/blog";
export const blogPageSize = 8;
export const blogPageCount = Math.max(1, Math.ceil((blogPosts.length - 3) / blogPageSize));
export const blogPagePath = (page: number) => page === 1 ? "/blog" : `/blog/page/${page}`;
export const blogArchivePaths = Array.from({ length: blogPageCount - 1 }, (_, index) => blogPagePath(index + 2));
export function parseBlogPage(value: string) {
  if (!/^[1-9]\d*$/.test(value)) return null;
  const page = Number(value);
  return Number.isSafeInteger(page) && page <= blogPageCount ? page : null;
}
