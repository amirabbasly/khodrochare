import {SubpageShell} from '@/components/site/subpage-shell';
import {WebsiteLogin} from '@/components/website/account';
export const metadata={title:'ورود و ثبت‌نام خودرو چاره',robots:{index:false,follow:false}};
export default function Page(){return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}><WebsiteLogin/></SubpageShell>}
