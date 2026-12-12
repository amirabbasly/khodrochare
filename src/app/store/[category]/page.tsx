import { notFound } from "next/navigation";
import { PartsStorefront } from "@/components/storefront/parts-storefront";
import { findPartsStoreCategory, partsStoreCategories } from "@/content/parts-store";
import { StructuredData } from "@/components/seo/structured-data";
import { breadcrumbSchema, webPageSchema } from "@/seo/schemas";
import { seoMetadata } from "@/seo/metadata";
import { SubpageShell } from "@/components/site/subpage-shell";

export function generateStaticParams(){return partsStoreCategories.map(({slug})=>({category:slug}));}
export async function generateMetadata({params}:{params:Promise<{category:string}>}){const{category:slug}=await params,category=findPartsStoreCategory(slug);if(!category)return{};return seoMetadata({title:category.title,description:category.description,path:`/store/${category.slug}`,image:category.image,imageAlt:category.imageAlt,keywords:category.keywords});}
export default async function Page({params}:{params:Promise<{category:string}>}){const{category:slug}=await params,category=findPartsStoreCategory(slug);if(!category)notFound();return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false} showStoreSearchPromo><StructuredData data={breadcrumbSchema([{name:"صفحه اصلی",path:"/"},{name:"فروشگاه لوازم یدکی",path:"/store"},{name:category.name}],`/store/${category.slug}`)}/><StructuredData data={webPageSchema({type:"CollectionPage",name:category.title,description:category.description,path:`/store/${category.slug}`,breadcrumb:true,image:category.image})}/><PartsStorefront category={category.slug}/></SubpageShell>;}
