import {notFound} from 'next/navigation';
import {SubpageShell} from '@/components/site/subpage-shell';
import {WebsiteListingDetail} from '@/components/website/listing-detail';
import {uuidPattern} from '@/lib/website/service-catalog';
import {seoMetadata} from '@/seo/metadata';
export const dynamic='force-dynamic';
export async function generateMetadata({params}:{params:Promise<{id:string}>}){const {id}=await params;return seoMetadata({title:'جزئیات آگهی خودرو',description:'تصاویر، مشخصات و اطلاعات فروشنده آگهی خودرو در تالار خودرو چاره.',path:'/car-market/listing/'+id,noindex:true});}
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;if(!uuidPattern.test(id))notFound();return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}><WebsiteListingDetail id={id}/></SubpageShell>;}
