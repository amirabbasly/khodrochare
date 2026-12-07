import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { load } from "cheerio";
import sitemap from "../../src/app/sitemap";
import { companyServices, companyRelease } from "../../src/content/company-services";
import { businessFacts } from "../../src/content/business";
import { blogPosts } from "../../src/content/blog";
import { articleModifiedAt } from "../../src/content/content-revisions";
import { blogPageSize, blogPageCount, blogArchivePaths, blogPagePath, parseBlogPage } from "../../src/seo/blog-pagination";
import { ArticlePagination } from "../../src/components/seo/article-pagination";
import { seoMetadata, absoluteUrl } from "../../src/seo/metadata";
import { serviceSchema, webPageSchema } from "../../src/seo/schemas";
import { indexablePaths } from "../../scripts/lib/route-inventory";
import { proxy } from "../../src/proxy";
import { NextRequest } from "next/server";

test("owner-confirmed services each have one indexable canonical URL and an accurate service category", () => {
  const entries = sitemap();
  assert.equal(new Set(indexablePaths).size, indexablePaths.length);
  assert.deepEqual(new Set(entries.map(entry => decodeURIComponent(new URL(entry.url).pathname))), new Set(indexablePaths));
  for (const service of companyServices) {
    const metadata = seoMetadata({ ...service, image: service.image });
    assert.equal(metadata.alternates?.canonical, absoluteUrl(service.path));
    assert.equal((metadata.robots as { index: boolean }).index, true);
    const entry = entries.filter(item => item.url === absoluteUrl(service.path));
    assert.equal(entry.length, 1);
    assert.equal(new Date(entry[0].lastModified!).toISOString().slice(0, 10), companyRelease.iso);
    const schema = serviceSchema({ ...service, name: service.title, area: "محدوده پوشش" });
    assert.equal(schema.category, service.category);
    assert.equal(schema.url, absoluteUrl(service.path));
    assert.ok(service.sections.length >= 3);
  }
  assert.equal(businessFacts.importExperienceYears, 25);
  assert.equal(businessFacts.automotiveExperienceYears, 15);
  assert.ok(companyServices[0].title.includes("۲۴"));
});

test("archive pagination renders every article once across slices with crawlable next/previous links", () => {
  const posts = blogPosts.slice(3);
  const seen = new Set<string>();
  for (let page = 1; page <= blogPageCount; page++) {
    const $ = load(renderToStaticMarkup(createElement(ArticlePagination, { posts, page })));
    assert.ok($("article").length <= blogPageSize);
    assert.equal($("[hidden], [inert]").length, 0);
    $("article h3 a").each((_i, node) => { const href = $(node).attr("href")!; assert.ok(!seen.has(href)); seen.add(href); });
    if (page < blogPageCount) assert.equal($("a[rel=next]").attr("href"), `${blogPagePath(page + 1)}#latest-guide-pages`);
    if (page > 1) assert.equal($("a[rel=prev]").attr("href"), `${blogPagePath(page - 1)}#latest-guide-pages`);
  }
  assert.equal(seen.size, posts.length);
  assert.equal(blogArchivePaths.length, blogPageCount - 1);
  for (const invalid of ["0", "02", "-1", "2.1", "Infinity", "99999", "NaN"]) assert.equal(parseBlogPage(invalid), null);
});

test("page images describe their real artwork and article dates cannot regress before a later edit", () => {
  const plain = webPageSchema({ name: "نمونه", description: "نمونه", path: "/about" });
  assert.ok(!("primaryImageOfPage" in plain));
  const page = webPageSchema({ name: "نمونه", description: "نمونه", path: "/imports", image: companyServices[1].image });
  assert.equal(page.primaryImageOfPage?.contentUrl, absoluteUrl(companyServices[1].image));
  assert.equal(page.primaryImageOfPage?.creditText, businessFacts.registeredBrand);
  const post = { ...blogPosts[0], updatedAtIso: "2026-12-06" };
  assert.ok(articleModifiedAt(post) >= post.updatedAtIso);
});

test("case normalization preserves queries and never changes download or verification filenames", () => {
  for (const path of ["/brands/TOYOTA", "/tools/Transport-Selector", "/تهران/brands/Toyota"]) {
    const response = proxy(new NextRequest(`https://khodrochare.ir${path}?source=test`));
    assert.equal(response.status, 308);
    const target = new URL(response.headers.get("location")!);
    assert.equal(decodeURIComponent(target.pathname), path.toLowerCase());
    assert.equal(target.searchParams.get("source"), "test");
  }
  for (const path of ["/downloads/Customer.apk", "/BingSiteAuth.xml"]) {
    const response = proxy(new NextRequest(`https://khodrochare.ir${path}`));
    assert.equal(response.status, 200); assert.equal(response.headers.get("location"), null);
  }
});
