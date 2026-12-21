import {seoMetadata} from '@/seo/metadata';
import {SubpageShell} from '@/components/site/subpage-shell';
import {WebsiteSupportTickets} from '@/components/website/support-tickets';
export const metadata=seoMetadata({title:'ثبت شکایات و پشتیبانی',description:'ثبت و پیگیری شکایات و گفتگو با کارشناس خودرو چاره در سایت.',path:'/support',noindex:true});
export default function Page(){return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}><WebsiteSupportTickets/></SubpageShell>;}
