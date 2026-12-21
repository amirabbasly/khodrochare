import {websiteServiceEntries} from "../../src/content/website-services";
import { batteryJourneys } from "../../src/content/battery-journeys";
import { inquiryServices, inquiryPath } from "../../src/content/inquiry-services";
import { roadsideDecisionGuides } from "../../src/content/roadside-decision-guides";
import { companyServices } from "../../src/content/company-services";
import { blogArchivePaths } from "../../src/seo/blog-pagination";
import { assistanceRegions, regionalBrandPath } from "../../src/content/assistance-regions";
import { tools } from "../../src/content/tools";
import { allCities, northernProvinces } from "../../src/content/coverage";
import { brandProfiles } from "../../src/content/brands";
import { neighborhoods } from "../../src/content/neighborhoods";
import { roadProfiles } from "../../src/content/roads";
import { blogPosts } from "../../src/content/blog";
import { services } from "../../src/content/services";
import { partsStoreCategories } from "../../src/content/parts-store";
import { persianServiceRoutes } from "../../src/seo/internal-links";
import { seoRegions } from "../../src/seo/locations";
export const indexablePaths = [
  ...batteryJourneys.map(page => page.path),
  ...inquiryServices.map(inquiryPath),
  "/image-rights",
  ...companyServices.map(service => service.path), ...blogArchivePaths,
  ...roadsideDecisionGuides.map(guide => guide.path),
  ...assistanceRegions.flatMap(region => [`/${region.slug}/brands`, ...brandProfiles.map(brand => regionalBrandPath(region.slug, brand.slug))]),
  "/tools", ...tools.map((tool) => `/tools/${tool.slug}`),
  "/", "/services", "/coverage", "/blog", "/rules", "/app", "/assistant", "/about", "/team", "/contact", "/pricing",
  "/امداد-خودرو", "/امداد-خودرو-آنلاین", "/شمال", "/brands", "/roads", "/editorial-policy", "/privacy",
  "/partners", "/press", "/licenses", "/battery", "/safir",
  ...allCities.flatMap((city) => [`/${city.slug}`, ...persianServiceRoutes.map((route) => `/${city.slug}/${route.slug}`)]),
  ...northernProvinces.map((province) => `/${province.slug}`),
  ...Object.values(seoRegions).map((region) => `/${region.citySlug}/${region.slug}`),
  ...neighborhoods.map((area) => `/${area.citySlug}/${area.slug}`),
  ...brandProfiles.map((brand) => `/brands/${brand.slug}`),
  ...roadProfiles.map((road) => `/roads/${road.slug}`),
  ...services.map((service) => `/services/${service.slug}`),
  ...partsStoreCategories.map((category) => `/store/${category.slug}`),
  ...blogPosts.map((post) => `/blog/${post.slug}`),
].sort();
// The cart is useful to customers but should not appear as a search result.
export const nonindexablePaths: string[] = ["/store/cart", "/login", "/account", "/account/wallet", "/requests", "/orders", ...websiteServiceEntries.map(e=>`/online/${e.slug}`)];
export const invalidPaths = [
  "/blog/page/0", "/blog/page/99999", "/blog/page/02", "/blog/page/not-a-page",
  "/tools/not-a-tool", "/online/not-a-service", "/requests/not-an-id",
  "/رشت/brands", "/شمال/brands/missing-brand",
  "/not-a-real-page", "/کرج/شمال-تهران", "/رشت/شمال-تهران", "/گیلان/یدک-کش",
  "/تهران/گوهردشت", "/کرج/سعادت-آباد", "/تهران/خدمت-نامعتبر", "/چالوس/شمال-تهران",
  "/brands/missing-brand", "/roads/missing-road", "/services/missing-service", "/blog/missing-post",
];
