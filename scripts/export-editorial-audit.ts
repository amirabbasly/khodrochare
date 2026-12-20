import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { blogPosts, supplementalArticleSections } from "../src/content/blog";
import { absoluteUrl } from "../src/seo/metadata";
import { sectionText } from "../src/content/editorial-types";

const csvCell = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`;
const imageCounts = new Map<string, number>();
for (const post of blogPosts) for (const image of [post.image, post.supportingImage?.src].filter((value): value is string => Boolean(value))) imageCounts.set(image, (imageCounts.get(image) ?? 0) + 1);

const columns = ["url", "title", "category", "published_at", "updated_at", "body_words", "faq_count", "source_count", "related_article_count", "image", "image_alt", "supporting_image", "supporting_image_alt", "articles_sharing_image"];
const rows = blogPosts.map((post) => {
  const sections = [...post.sections, ...(supplementalArticleSections[post.slug] ?? [])];
  const words = sections.map(sectionText).join(" ").trim().split(/\s+/u).filter(Boolean).length;
  return [
    absoluteUrl(`/blog/${post.slug}`), post.title, post.category, post.publishedAtIso,
    post.updatedAtIso ?? post.publishedAtIso, words, post.faqs?.length ?? 0,
    post.sources?.length ?? 0, post.relatedSlugs?.length ?? 0, post.image,
    post.imageAlt ?? post.title, post.supportingImage?.src ?? "", post.supportingImage?.alt ?? "",
    imageCounts.get(post.image) ?? 1,
  ].map(csvCell).join(",");
});
async function main() {
  const output = resolve(process.cwd(), "docs/seo/editorial-inventory-2026-12-20.csv");
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, `\uFEFF${columns.map(csvCell).join(",")}\r\n${rows.join("\r\n")}\r\n`, "utf8");
  console.log(`Wrote ${rows.length} article records to ${output}`);
}

void main();
