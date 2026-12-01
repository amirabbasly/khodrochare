import { superAppServicesGuide as guide } from "@/content/super-app-services-guide";
import { DecisionGuidePage } from "@/components/seo/decision-guide-page";
import { seoMetadata } from "@/seo/metadata";
export const dynamic = "force-static";
export const revalidate = false;
export const metadata = seoMetadata({ title: guide.title, description: guide.description, path: guide.path });
export default function Page() { return <DecisionGuidePage guide={guide} />; }
