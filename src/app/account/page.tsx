import {SubpageShell} from '@/components/site/subpage-shell';
import {WebsiteAccount} from '@/components/website/account';
export const metadata={title:'حساب خودرو چاره',robots:{index:false,follow:false}};
export default function Page(){return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}><WebsiteAccount/></SubpageShell>}
