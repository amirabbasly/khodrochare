import { PartsStorefront } from "@/components/storefront/parts-storefront";
import { StructuredData } from "@/components/seo/structured-data";
import { breadcrumbSchema, webPageSchema } from "@/seo/schemas";
import { seoMetadata } from "@/seo/metadata";
import { SubpageShell } from "@/components/site/subpage-shell";

const title="فروشگاه لوازم یدکی خودرو چاره | روغن موتور، باتری و قطعات مصرفی";
const description="خرید و استعلام روغن موتور، باتری و قطعات مصرفی خودرو از فروشگاه لوازم یدکی خودرو چاره؛ مشخصات محصول و موجودی را ببینید، آنلاین سفارش دهید و رایگان تحویل بگیرید.";
export const metadata=seoMetadata({title,description,path:"/store",image:"/images/products/store-consumables-branded.webp",imageAlt:"فروشگاه قطعات مصرفی خودرو چاره",keywords:["فروشگاه لوازم یدکی خودرو","خرید قطعات خودرو","خرید روغن موتور","خرید باتری خودرو","قطعات مصرفی خودرو","ارسال رایگان لوازم یدکی"]});
export default function Page(){return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false} showStoreSearchPromo><StructuredData data={breadcrumbSchema([{name:"صفحه اصلی",path:"/"},{name:"فروشگاه لوازم یدکی"}],"/store")}/><StructuredData data={webPageSchema({type:"CollectionPage",name:title,description,path:"/store",breadcrumb:true,image:"/images/products/store-consumables-branded.webp"})}/><PartsStorefront/></SubpageShell>;}
