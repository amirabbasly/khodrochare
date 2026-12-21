import {notFound} from 'next/navigation';
import {SubpageShell} from '@/components/site/subpage-shell';
import {WebsiteRequests} from '@/components/website/requests';
import {uuidPattern} from '@/lib/website/service-catalog';
export const metadata={title:'پیگیری درخواست | خودرو چاره',robots:{index:false,follow:false}};
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;if(!uuidPattern.test(id))notFound();return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}><WebsiteRequests id={id}/></SubpageShell>}
