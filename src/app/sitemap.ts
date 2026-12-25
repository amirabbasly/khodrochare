import {serviceDetailGuides} from '@/content/service-detail-guides';
import {marketIntents,marketIntentPath} from '@/content/market-growth';
import {tehranEditorialVisuals,tehranVisualsForPath} from '@/content/tehran-editorial-visuals';
import {tehranDistricts,districtPath} from '@/content/tehran-districts';
import { batteryJourneys } from "@/content/battery-journeys";
import { inquiryServices, inquiryPath, inquiryRelease } from "@/content/inquiry-services";
import { roadsideDecisionGuides } from "@/content/roadside-decision-guides";
import { companyRelease, companyServices } from "@/content/company-services";
import { articleModifiedAt, companyUpdatedPaths } from "@/content/content-revisions";
import { blogArchivePaths } from "@/seo/blog-pagination";
import { tehranRevision, tehranArticleSlugs } from "@/content/tehran-seo";
import { serviceKnowledgeRevision } from "@/content/service-knowledge";
import { onlineContentRelease, onlinePath } from "@/content/online-assistance";
import { importedBrandGuides, importedBrandUpdatedAt } from "@/content/imported-brand-guides";
import { intentRelease } from "@/content/search-intent-guides";
import { assistanceRegions, regionalBrandPath } from "@/content/assistance-regions";
import { tools, toolsUpdatedAt } from "@/content/tools";
import { growthUpdatedAt, growthUpdatedPaths } from "@/content/growth-updates";
import { searchOpportunityGuides } from "@/content/search-opportunity-guides";
import type { MetadataRoute } from "next";
import { northernProvinces, coverageUpdatedAt } from "@/content/coverage";
import { neighborhoods } from "@/content/neighborhoods";
import { brandProfiles } from "@/content/brands";
import { roadProfiles } from "@/content/roads";
import { blogPosts } from "@/content/blog";
import { services } from "@/content/services";
import { persianServiceRoutes } from "@/seo/internal-links";
import { seoLocations, seoRegions } from "@/seo/locations";
import { absoluteUrl } from "@/seo/metadata";
import { partsStoreCategories } from "@/content/parts-store";

/**
 * Persian slugs must be percent-encoded (RFC 3986) inside sitemap.xml, otherwise the
 * URLs do not match the canonical tags Next.js renders and crawlers may treat them
 * as separate (or invalid) locations. `absoluteUrl()` handles the encoding.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const articleDates = new Map(blogPosts.map(post => [absoluteUrl(`/blog/${post.slug}`), new Date(articleModifiedAt(post))]));
  const pages: MetadataRoute.Sitemap = [
    ...serviceDetailGuides.map(item=>({url:absoluteUrl(item.path)})),
    ...marketIntents.map(item=>({url:absoluteUrl(marketIntentPath(item.slug)),images:[absoluteUrl("/images/market-guides/"+item.image+".webp")]})),
    {url:absoluteUrl("/facts")},
    {url:absoluteUrl("/تهران/neighborhoods")},
    {url:absoluteUrl("/تهران/districts")},
    ...tehranDistricts.map(d => ({url:absoluteUrl(districtPath(d.id))})),
    ...batteryJourneys.map(page => ({url:absoluteUrl(page.path)})),
    ...inquiryServices.map(service => ({ url: absoluteUrl(inquiryPath(service)), lastModified: new Date(inquiryRelease) })),
    { url: absoluteUrl("/image-rights"), lastModified: new Date(companyRelease.iso) },
    ...companyServices.map(service => ({ url: absoluteUrl(service.path), lastModified: new Date(companyRelease.iso), images: [absoluteUrl(service.image)] })),
    ...partsStoreCategories.map(category => ({ url: absoluteUrl(`/store/${category.slug}`), lastModified: new Date(companyRelease.iso), changeFrequency: "weekly" as const, priority: 0.75, images: [absoluteUrl(category.image)] })),
    ...blogArchivePaths.map(path => ({ url: absoluteUrl(path), changeFrequency: "weekly" as const })),
    ...roadsideDecisionGuides.map(guide => ({ url: absoluteUrl(guide.path), changeFrequency: "monthly" as const, priority: 0.5 })),
    { url: absoluteUrl("/team"), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/safir"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/battery"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/"), changeFrequency: "daily", priority: 1, images: [absoluteUrl("/images/hero-roadside.webp")] },
    { url: absoluteUrl("/services"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/coverage"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/blog"), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/rules"), changeFrequency: "yearly", priority: 0.3 },
    { url: absoluteUrl("/app"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/assistant"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/about"), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/contact"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/pricing"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/partners"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/press"), changeFrequency: "monthly", priority: 0.5 },
  ];

  const cityPages: MetadataRoute.Sitemap = Object.values(seoLocations).flatMap((location) => [
    {
      url: absoluteUrl(`/${location.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.9,
      images: [absoluteUrl("/images/support-technician-night.webp")],
    },
    ...persianServiceRoutes.map((route) => {
      const service = services.find((item) => item.slug === route.serviceSlug);
      return {
        url: absoluteUrl(`/${location.slug}/${route.slug}`),
        changeFrequency: "monthly" as const,
        priority: 0.8,
        ...(service ? { images: [absoluteUrl(service.image)] } : {}),
      };
    }),
  ]);

  const regionPages: MetadataRoute.Sitemap = Object.values(seoRegions).map((region) => ({
    url: absoluteUrl(`/${region.citySlug}/${region.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.8,
    images: [absoluteUrl(region.image)],
  }));

  const servicePages: MetadataRoute.Sitemap = services.map((service) => ({
    url: absoluteUrl(`/services/${service.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
    images: [absoluteUrl(service.image)],
  }));

  const postPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(articleModifiedAt(post)),
    changeFrequency: "monthly" as const,
    priority: 0.7,
    images: [absoluteUrl(post.image)],
  }));

  const newPages = [
    "/امداد-خودرو", "/امداد-خودرو-آنلاین", "/شمال", "/brands", "/roads", "/editorial-policy", "/privacy", "/licenses",
    ...northernProvinces.map((province) => `/${province.slug}`),
    ...brandProfiles.map((brand) => `/brands/${brand.slug}`),
    ...neighborhoods.map((area) => `/${area.citySlug}/${area.slug}`),
    ...roadProfiles.map((road) => `/roads/${road.slug}`),
  ].map((path) => ({ url: absoluteUrl(path), lastModified: new Date(`${coverageUpdatedAt}T00:00:00.000Z`) }));
  const toolPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/tools"), lastModified: new Date(toolsUpdatedAt) },
    ...tools.map((tool) => ({ url: absoluteUrl(`/tools/${tool.slug}`), lastModified: new Date(toolsUpdatedAt), images: [absoluteUrl(tool.image)] })),
  ];
  const regionalPages = assistanceRegions.flatMap(region => [
    { url: absoluteUrl(`/${region.slug}/brands`) },
    ...brandProfiles.map(brand => ({ url: absoluteUrl(regionalBrandPath(region.slug, brand.slug)) })),
  ]);
  const revisedServicePaths = new Set(serviceKnowledgeRevision.slugs.map(slug => `/services/${slug}`));
  const onlineHubPaths = new Set([onlinePath, "/app"]);
  const importedBrandPaths = new Set(Object.keys(importedBrandGuides).map(slug => `/brands/${slug}`));
  const intentUpdatedPaths = new Set(["/امداد-خودرو-آنلاین", "/pricing", "/battery", "/شمال", "/roads/tehran-north"]);
  return [...regionalPages, ...pages, ...cityPages, ...regionPages, ...servicePages, ...postPages, ...newPages, ...toolPages].map((page) => {
    const path = decodeURIComponent(new URL(page.url).pathname);
    if (path.startsWith("/تهران") || path === "/roads/tehran-highways" || tehranArticleSlugs.has(path.replace("/blog/", ""))) return { ...page, lastModified: new Date(tehranRevision.iso) };
    if (revisedServicePaths.has(path)) return { ...page, lastModified: new Date(serviceKnowledgeRevision.iso) };
    if (onlineHubPaths.has(path)) return { ...page, lastModified: new Date(onlineContentRelease.iso) };
    if (importedBrandPaths.has(path)) return { ...page, lastModified: new Date(importedBrandUpdatedAt.iso) };
    if (intentUpdatedPaths.has(path)) return { ...page, lastModified: new Date(intentRelease.iso) };
    if (growthUpdatedPaths.has(path)) return { ...page, lastModified: new Date(growthUpdatedAt) };
    return page;
  }).map((page: MetadataRoute.Sitemap[number]) => {
    const path = decodeURIComponent(new URL(page.url).pathname);
    if (companyUpdatedPaths.has(path)) return { ...page, lastModified: new Date(searchOpportunityGuides[path]?.lastModified ?? companyRelease.iso) };
    if (articleDates.has(page.url)) return { ...page, lastModified: articleDates.get(page.url)! };
    return page;
  }).map((page: MetadataRoute.Sitemap[number]) => {
    const path = decodeURIComponent(new URL(page.url).pathname);
    const visuals = tehranVisualsForPath(path).map(name => absoluteUrl('/images/tehran-guides/'+tehranEditorialVisuals[name].file+'.webp'));
    return visuals.length ? {...page, images: [...new Set([...(page.images ?? []), ...visuals])]} : page;
  });
}
