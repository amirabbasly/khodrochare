import {publicServiceRequestPath} from '@/content/business-answer-profile';
import { siteUrl } from "./metadata";
import { businessFacts } from "@/content/business";

const openAllWeek = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  opens: "00:00",
  closes: "23:59",
};

const servedCities = [
  { "@type": "City", name: "تهران", "@id": `${siteUrl}/#city-tehran` },
  { "@type": "City", name: "کرج", "@id": `${siteUrl}/#city-karaj` },
  ...["گیلان", "مازندران", "گلستان"].map((name) => ({ "@type": "AdministrativeArea", name })),
];

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "AutoRepair"],
  "@id": `${siteUrl}/#organization`,
  name: businessFacts.registeredBrand,
  legalName: businessFacts.legalName,
  brand: { "@type": "Brand", name: businessFacts.registeredBrand },
  employee: { "@type": "Person", name: businessFacts.managingDirector, jobTitle: "مدیرعامل" },
  alternateName: ["خودروچاره", "Khodrochare"],
  description:
    "خودرو چاره؛ سوپر اپلیکیشن جامع خدمات خودرویی؛ امداد، کارواش سیار، واردات خودرو و قطعات، استعلام و پرداخت، فروش تضمینی ۲۴ ساعته و تجهیزات دیاگ، GPS و ریمپ. پشتوانه مجموعه: ۲۵ سال واردات و ۱۵ سال خدمات خودرو.",
  url: siteUrl,
  logo: {
    "@type": "ImageObject",
    "@id": `${siteUrl}/#logo`,
    url: `${siteUrl}/images/khodrochare-brand-symbol.webp`,
    contentUrl: `${siteUrl}/images/khodrochare-brand-symbol.webp`,
    caption: "خودرو چاره",
  },
  image: [`${siteUrl}/images/og-cover.jpg`, `${siteUrl}/images/hero-roadside.webp`, `${siteUrl}/images/support-technician-night.webp`],
  telephone: `+98${businessFacts.emergencyPhone.slice(1)}`,
  email: "info@khodrochare.ir",
  sameAs: [
    "https://www.instagram.com/khodrochare_official/",
    "https://x.com/khodrochare",
    businessFacts.baleUrl,
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "خیابان آزادی، جنب تعمیرات یدکی چاره، پلاک ۱۲۱، واحد ۱۴",
    addressLocality: "تهران",
    addressRegion: "تهران",
    addressCountry: "IR",
  },
  areaServed: servedCities,
  serviceArea: servedCities,
  knowsAbout: [...businessFacts.services, "امداد خودرو آنلاین"],
  subjectOf: { "@type": "WebPage", "@id": `${siteUrl}/facts#webpage`, url: `${siteUrl}/facts` },
  slogan: "یک حساب؛ خدمات کامل خودرو",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "خدمات جامع خودرو چاره",
    itemListElement: businessFacts.services.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service, provider: { "@id": `${siteUrl}/#organization` }, areaServed: servedCities },
    })),
  },
  openingHoursSpecification: [openAllWeek],
  contactPoint: [
    { "@type": "ContactPoint", telephone: `+98${businessFacts.emergencyPhone.slice(1)}`, contactType: "emergency", areaServed: ["IR"], availableLanguage: ["fa"], hoursAvailable: openAllWeek },
    { "@type": "ContactPoint", telephone: `+98${businessFacts.emergencyPhone.slice(1)}`, contactType: "customer support", areaServed: ["IR"], availableLanguage: ["fa"], hoursAvailable: openAllWeek },
  ],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: `${siteUrl}/`,
  name: "خودرو چاره",
  alternateName: ["خودروچاره", "khodrochare.ir"],
  description: "سوپر اپلیکیشن خدمات خودرویی خودرو چاره؛ امداد، کارواش، واردات و قطعات، استعلام و پرداخت و خرید و فروش خودرو.",
  inLanguage: "fa-IR",
  publisher: { "@id": `${siteUrl}/#organization` },
};

export function breadcrumbSchema(items: { name: string; path?: string }[], pagePath?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    ...(pagePath ? { "@id": `${siteUrl}${encodeURI(pagePath)}#breadcrumb` } : {}),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.path ? { item: `${siteUrl}${encodeURI(item.path)}` } : {}),
    })),
  };
}

export function serviceSchema({ name, description, path, area, image, category = "امداد خودرو", areaType = "City" }: { name: string; description: string; path: string; area: string; image?: string; category?: string; areaType?: "City" | "AdministrativeArea" | "Place" }) {
  const areaServed = area === "تهران و کرج" ? servedCities.slice(0, 2) : area === "محدوده پوشش" ? servedCities : [{ "@type": areaType, name: area, ...(areaType === "Place" && path.startsWith("/تهران/") ? { containedInPlace: { "@type": "City", "@id": `${siteUrl}/#city-tehran`, name: "تهران" } } : {}) }];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}${encodeURI(path)}#service`,
    name,
    description,
    url: `${siteUrl}${encodeURI(path)}`,
    serviceType: name,
    category,
    areaServed,
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${siteUrl}${encodeURI(publicServiceRequestPath(path))}`,
      servicePhone: { "@type": "ContactPoint", telephone: `+98${businessFacts.emergencyPhone.slice(1)}`, contactType: "emergency", availableLanguage: ["fa"] },
      availableLanguage: ["fa"],
    },
    provider: { "@id": `${siteUrl}/#organization` },
    providerMobility: "dynamic",
    ...(image ? { image: `${siteUrl}${encodeURI(image)}` } : {}),
  };
}

export function faqSchema(items: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
  };
}

export function itemListSchema({ name, path, items }: { name: string; path: string; items: { name: string; path: string }[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${siteUrl}${encodeURI(path)}#itemlist`,
    name,
    numberOfItems: items.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: `${siteUrl}${encodeURI(item.path)}`,
    })),
  };
}

export function articleSchema({ title, description, path, image, publishedAt, modifiedAt, section, keywords, timeRequired, wordCount, citations, author }: { title: string; description: string; path: string; image: string; publishedAt: string; modifiedAt?: string; section?: string; keywords?: string[]; timeRequired?: string; wordCount?: number; citations?: { title: string; url: string }[]; author?: { name: string; role: string; path: string } }) {
  const url = `${siteUrl}${encodeURI(path)}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: title.length > 110 ? `${title.slice(0, 107)}...` : title,
    name: title,
    description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${url}#webpage` },
    isPartOf: { "@id": `${siteUrl}/#website` },
    image: { "@type": "ImageObject", url: `${siteUrl}${encodeURI(image)}`, contentUrl: `${siteUrl}${encodeURI(image)}`, creditText: businessFacts.registeredBrand, copyrightNotice: `© ${businessFacts.registeredBrand}`, creator: { "@id": `${siteUrl}/#organization` } },
    datePublished: publishedAt,
    dateModified: modifiedAt ?? publishedAt,
    ...(section ? { articleSection: section } : {}),
    ...(keywords?.length ? { keywords: keywords.join(", ") } : {}),
    ...(timeRequired ? { timeRequired } : {}),
    ...(wordCount ? { wordCount } : {}),
    ...(citations?.length ? { citation: citations.map((source) => ({ "@type": "WebPage", name: source.title, url: source.url })) } : {}),
    author: author ? { "@type": "Person", "@id": `${siteUrl}${encodeURI(author.path)}#${encodeURIComponent(author.name)}`, name: author.name, jobTitle: author.role, url: `${siteUrl}${encodeURI(author.path)}`, worksFor: { "@id": `${siteUrl}/#organization` } } : { "@id": `${siteUrl}/#organization` },
    publisher: { "@id": `${siteUrl}/#organization` },
    inLanguage: "fa-IR",
  };
}

export function reviewSchema({ name, service, dateIso, rating, text, path, title }: { name: string; service: string; dateIso: string; rating: number; text: string; path: string; title?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    ...(title ? { name: title } : {}),
    author: { "@type": "Person", name },
    datePublished: dateIso,
    reviewBody: text,
    reviewRating: { "@type": "Rating", ratingValue: rating, bestRating: 5, worstRating: 1 },
    itemReviewed: { "@id": `${siteUrl}/#organization`, name: `خودرو چاره — ${service}` },
    url: `${siteUrl}${encodeURI(path)}`,
    inLanguage: "fa-IR",
  };
}

export function personSchema({ name, role, bio, image, path }: { name: string; role: string; bio: string; image?: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}${encodeURI(path)}#${encodeURIComponent(name)}`,
    name,
    jobTitle: role,
    description: bio,
    worksFor: { "@id": `${siteUrl}/#organization` },
    url: `${siteUrl}${encodeURI(path)}`,
    ...(image ? { image: `${siteUrl}${encodeURI(image)}` } : {}),
  };
}

export function webPageSchema({ type = "WebPage", name, description, path, breadcrumb = false, image }: { type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "FAQPage"; name: string; description: string; path: string; breadcrumb?: boolean; image?: string }) {
  const url = `${siteUrl}${encodeURI(path)}`;
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "fa-IR",
    about: { "@id": `${siteUrl}/#organization` },
    isPartOf: { "@id": `${siteUrl}/#website` },
    ...(image ? { primaryImageOfPage: { "@type": "ImageObject", "@id": `${url}#primaryimage`, url: `${siteUrl}${encodeURI(image)}`, contentUrl: `${siteUrl}${encodeURI(image)}`, creditText: businessFacts.registeredBrand, copyrightNotice: `© ${businessFacts.registeredBrand}`, creator: { "@id": `${siteUrl}/#organization` } } } : {}),
    ...(breadcrumb ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
  };
}
