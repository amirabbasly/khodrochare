import { StoreAdmin } from "@/components/storefront/store-admin";
import { seoMetadata } from "@/seo/metadata";
import { SubpageShell } from "@/components/site/subpage-shell";
export const metadata=seoMetadata({title:"مدیریت فروشگاه قطعات خودرو",description:"مدیریت محصولات و سفارش‌های فروشگاه لوازم یدکی خودرو چاره.",path:"/panel/store/manage",noindex:true});
export default function Page(){return <SubpageShell showGeneralFaq={false}><StoreAdmin/></SubpageShell>;}
