import { LatestCarListings } from "@/components/home/latest-car-listings";
import { CompanyOverview } from "@/components/site/company-overview";
import { HomeFeedback } from "@/components/home/home-feedback";
import { AssistanceComparisonSection, RequestJourneySection } from "@/components/home/service-promise";
import type { Metadata } from "next";
import { AiChat } from "@/components/home/ai-chat";
import { ResponsiveSiteHeader } from "@/components/home/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteFaq } from "@/components/site/site-faq";
import { StructuredData } from "@/components/seo/structured-data";
import { faqSchema, serviceSchema } from "@/seo/schemas";
import { faqItems } from "@/content/faq";
import { defaultOgImage, siteName, siteUrl } from "@/seo/metadata";
import { itemListSchema, webPageSchema } from "@/seo/schemas";
import { services } from "@/content/services";
import {
  AppSection,
  ContactCta,
  FeatureBanners,
  HeroSection,
  MagazineSection,
  SeoServiceHub,
  ServiceStrip,
  TrustSection,
} from "@/components/home/home-sections";

const homeTitle = "خودرو چاره | سوپر اپلیکیشن جامع خدمات خودرویی";
const homeDescription =
  "خودرو چاره؛ امداد خودرو، کارواش سیار، واردات و قطعات، استعلام و پرداخت و فروش تضمینی خودرو در ۲۴ ساعت؛ پشتوانه ۲۵ سال واردات و ۱۵ سال خدمات خودرویی.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: `${siteUrl}/` },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: `${siteUrl}/`,
    siteName,
    locale: "fa_IR",
    type: "website",
    images: [{ url: defaultOgImage.url, width: defaultOgImage.width, height: defaultOgImage.height, alt: "امداد خودرو آنلاین خودرو چاره" }],
  },
  twitter: { card: "summary_large_image", title: homeTitle, description: homeDescription, images: [defaultOgImage.url] },
};

export default function Home() {
  return (
    <main id="main-content" className="home-landing min-h-screen overflow-hidden">
      <StructuredData data={webPageSchema({ name: "امداد خودرو تهران، کرج و شمال", description: "راهنمای امداد خودرو، یدک‌کش، خودروبر، مکانیک سیار و باتری در تهران، کرج و شمال.", path: "/" })} />
      <StructuredData data={serviceSchema({ name: "امداد خودرو آنلاین شبانه‌روزی", description: "هماهنگی امداد خودرو، یدک‌کش، خودروبر، مکانیک سیار و امداد در محل در تهران، کرج و شمال", path: "/", area: "محدوده پوشش", image: "/images/hero-roadside.webp" })} />
      <StructuredData data={itemListSchema({ name: "خدمات امداد خودرو خودرو چاره", path: "/", items: services.map((service) => ({ name: service.title, path: `/services/${service.slug}` })) })} />
      <StructuredData data={faqSchema(faqItems)} />
      <ResponsiveSiteHeader />
      <HeroSection />
      <ServiceStrip />
      <LatestCarListings />
      <FeatureBanners />
      <CompanyOverview />
      <SeoServiceHub />
      <RequestJourneySection />
      <AssistanceComparisonSection />
      <AppSection />
      <TrustSection />
      <MagazineSection />
      <HomeFeedback />
      <ContactCta />
      <SiteFaq />
      <SiteFooter />
      <AiChat />
    </main>
  );
}
