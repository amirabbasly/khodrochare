import { onlineRequestGuides } from "@/content/online-request-guides";
import { DecisionGuidePage } from "@/components/seo/decision-guide-page";
import { seoMetadata } from "@/seo/metadata";
// These editorial routes must be materialized in every production build.
export const dynamic = "force-static";
export const revalidate = false;

const guide = onlineRequestGuides.find(item => item.path === "/guides/online-roadside-request-information")!;
export const metadata = seoMetadata({ title: guide.title, description: guide.description, path: guide.path });
export default function Page() { return <DecisionGuidePage guide={guide} />; }
