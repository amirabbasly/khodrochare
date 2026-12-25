import {marketHubCopy} from '@/content/market-growth';
import {WebsiteCarMarket} from "@/components/website/car-market";
import { CompanyServicePage } from "@/components/pages/company-service-page";
import { findCompanyService } from "@/content/company-services";
import { seoMetadata } from "@/seo/metadata";
const service = findCompanyService("/car-market")!;
export const metadata = seoMetadata({ title: marketHubCopy.title, description: marketHubCopy.description, path: service.path, image: service.image });
export default function Page() { return <CompanyServicePage service={service} operational={<WebsiteCarMarket standalone={false}/>} />; }
