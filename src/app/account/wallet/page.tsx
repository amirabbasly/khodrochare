import {seoMetadata} from '@/seo/metadata';
import {LandingSchemas} from '@/components/seo/landing-ui';
import {SubpageShell} from '@/components/site/subpage-shell';
import {WebsiteAccount} from '@/components/website/account';
export const metadata=seoMetadata({title:'کیف پول خودرو چاره',description:'مشاهده و پیگیری امن اطلاعات حساب و خدمات خودرو چاره در همین سایت.',path:'/account/wallet',noindex:true});
export default function Page(){return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}><LandingSchemas path="/account/wallet" title="کیف پول خودرو چاره" description="اطلاعات حساب و خدمات سایت خودرو چاره"/><WebsiteAccount wallet/></SubpageShell>}
