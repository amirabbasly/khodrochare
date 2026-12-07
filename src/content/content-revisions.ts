import { companyRelease, companyServices } from "./company-services";
import { searchOpportunityGuides } from "./search-opportunity-guides";
import { blogContentUpdatedAtIso, type BlogPost } from "./blog";
import { tehranArticleSlugs, tehranRevision } from "./tehran-seo";

/** Only pages substantively revised in this release; do not refresh all dates on every build. */
export const companyUpdatedPaths = new Set([
  ...Object.keys(searchOpportunityGuides),
  ...companyServices.map(service => service.path), "/", "/app", "/about", "/licenses", "/services", "/blog",
  "/امداد-خودرو-آنلاین",
  "/guides/khodrochare-super-app-services", "/blog/roadside-service-invoice-handover",
]);
export const invoiceUpdatedAt = companyRelease.iso;
export function articleModifiedAt(post: BlogPost) {
  return [post.publishedAtIso, post.updatedAtIso ?? post.publishedAtIso ?? blogContentUpdatedAtIso,
    ...(tehranArticleSlugs.has(post.slug) ? [tehranRevision.iso] : [])].filter(Boolean).sort().at(-1)!;
}
