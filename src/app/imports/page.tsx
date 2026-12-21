import {WebsiteImportRequest} from "@/components/website/import-request";
import { CompanyServicePage } from "@/components/pages/company-service-page";
import { findCompanyService } from "@/content/company-services";
import { seoMetadata } from "@/seo/metadata";
const service = findCompanyService("/imports")!;
export const metadata = seoMetadata({ title: service.title, description: service.description, path: service.path, image: service.image });
export default function Page() { return <CompanyServicePage service={service} operational={<><WebsiteImportRequest standalone={false}/><div className="site-container" id="parts"><a href="/online/special-parts">درخواست واردات قطعات خاص</a></div></>} />; }
