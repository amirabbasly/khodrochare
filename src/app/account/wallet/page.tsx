import {SubpageShell} from '@/components/site/subpage-shell';
import {WebsiteAccount} from '@/components/website/account';
export const metadata={title:'کیف پول خودرو چاره',robots:{index:false,follow:false}};
export default function Page(){return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}><WebsiteAccount wallet/></SubpageShell>}
