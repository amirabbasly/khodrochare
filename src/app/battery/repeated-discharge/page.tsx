import { batteryJourneys } from "@/content/battery-journeys";
import { BatteryJourneyPage } from "@/components/battery/battery-journey-page";
import { seoMetadata } from "@/seo/metadata";
export const dynamic = "force-static";
export const revalidate = false;
const page = batteryJourneys.find(item=>item.path === "/battery/repeated-discharge")!;
export const metadata = seoMetadata({title:page.title,description:page.description,path:page.path,image:"/images/services/battery-replacement-v2.webp"});
export default function Page(){return <BatteryJourneyPage page={page} />;}
