import test from "node:test";
import assert from "node:assert/strict";
import { shouldWatermarkImage } from "../../src/lib/image-branding";
import { inquiryServices, inquiryPath } from "../../src/content/inquiry-services";
import { searchOpportunityGuides } from "../../src/content/search-opportunity-guides";
import { indexablePaths } from "../../scripts/lib/route-inventory";
import sitemap from "../../src/app/sitemap";
import { absoluteUrl, seoMetadata } from "../../src/seo/metadata";

test("manufacturer artwork is excluded while editorial watermark eligibility remains", () => {
  for (const path of ["/images/brands/display/bmw.webp", "/images/brands/toyota.webp", "/images/logos/test.png", "/images/company/roadside.webp"]) assert.equal(shouldWatermarkImage(path), false);
  assert.equal(shouldWatermarkImage("/images/roadside.webp"), true);
  assert.equal(shouldWatermarkImage("/images/roadside.webp", true), false);
});
test("each inquiry intent has a distinct crawlable canonical and real related destinations", () => {
  const entries = sitemap();
  assert.equal(new Set(inquiryServices.map(s => s.keyword)).size, 3);
  for (const service of inquiryServices) {
    const path = inquiryPath(service);
    assert.ok(indexablePaths.includes(path));
    assert.equal(entries.filter(entry => entry.url === absoluteUrl(path)).length, 1);
    assert.equal(seoMetadata({ ...service, path }).alternates?.canonical, absoluteUrl(path));
  }
  for (const [path, guide] of Object.entries(searchOpportunityGuides)) {
    assert.ok(indexablePaths.includes(path), path);
    for (const link of guide.links) { assert.ok(indexablePaths.includes(link.href), link.href); assert.notEqual(link.href, path); }
  }
});
test("titles already containing the brand do not receive another layout suffix", () => {
  const title = "خودرو چاره | خدمات خودرو";
  assert.deepEqual(seoMetadata({ title, description: "خدمات خودرو", path: "/" }).title, { absolute: title });
  assert.equal(seoMetadata({ title: "خدمات خودرو", description: "خدمات خودرو", path: "/services" }).title, "خدمات خودرو");
});
