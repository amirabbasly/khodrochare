import { invoiceGuide } from "@/content/roadside-decision-guides";
import { DecisionGuidePage } from "@/components/seo/decision-guide-page";
import { seoMetadata } from "@/seo/metadata";
import { invoiceUpdatedAt } from "@/content/content-revisions";
export const metadata = seoMetadata({ title: invoiceGuide.title, description: invoiceGuide.description, path: invoiceGuide.path, type: "article", modifiedTime: invoiceUpdatedAt });
export default function Page() { return <DecisionGuidePage guide={invoiceGuide} article />; }
