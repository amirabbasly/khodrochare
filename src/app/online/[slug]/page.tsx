import {WebsiteDiagnosticOffer} from '@/components/website/diagnostic-offer';
import {notFound} from 'next/navigation';
import {websiteServiceEntries as entries} from '@/content/website-services';
import {seoMetadata} from '@/seo/metadata';
import {LandingSchemas} from '@/components/seo/landing-ui';
import {PartsStorefront} from '@/components/storefront/parts-storefront';
import {serviceRequestKind} from '@/lib/website/service-catalog';
import {SubpageShell} from '@/components/site/subpage-shell';
import {WebsiteServiceRequest} from '@/components/website/service-request';
import {WebsiteServiceAvailability} from '@/components/website/service-availability';
import {WebsiteImportRequest} from '@/components/website/import-request';
import {WebsiteInquiry} from '@/components/website/inquiry-form';
import {WebsiteLicensePoints} from '@/components/website/license-points';
import {WebsiteCarMarket} from '@/components/website/car-market';
import {WebsiteAccount} from '@/components/website/account';
export const dynamicParams=false;
export function generateStaticParams(){return entries.map(e=>({slug:e.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const entry=entries.find(e=>e.slug===slug);return seoMetadata({title:(entry?.title||'خدمت')+' در سایت',description:entry?.description||'خدمات آنلاین خودرو چاره در سایت؛ مشاهده فرم و وضعیت دسترسی خدمت.',path:'/online/'+slug,noindex:true});}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const{slug}=await params,entry=entries.find(e=>e.slug===slug);if(!entry)notFound();const kind=serviceRequestKind(slug);
 const content=slug==='electronics'?<WebsiteDiagnosticOffer/>:slug==='parts-store'?<PartsStorefront/>:kind?<WebsiteServiceRequest slug={slug} title={entry.title} kind={kind} standalone/>:slug==='traffic-fines'?<WebsiteInquiry/>:slug==='license-points'?<WebsiteLicensePoints/>:slug==='car-imports'||slug==='special-parts'?<WebsiteImportRequest parts={slug==='special-parts'}/>:slug==='car-market'||slug==='create-listing'?<WebsiteCarMarket publish={slug==='create-listing'}/>:slug==='payment-platform'?<WebsiteAccount wallet/>:<WebsiteServiceAvailability slug={slug} title={entry.title} description={entry.description}/>;
 return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}><LandingSchemas path={"/online/"+slug} title={entry.title} description={entry.description}/>{content}</SubpageShell>;
}
