import { CompanyServicePage } from "@/components/pages/company-service-page";
import { findCompanyService } from "@/content/company-services";
import { seoMetadata } from "@/seo/metadata";
const service = findCompanyService("/friday-market")!;
export const metadata = seoMetadata({ title: service.title, description: service.description, path: service.path, image: service.image });
export default function Page() { return <CompanyServicePage service={service} />; }
