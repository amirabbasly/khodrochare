import {seoMetadata} from '@/seo/metadata';
import {LandingSchemas} from '@/components/seo/landing-ui';
import {SubpageShell} from '@/components/site/subpage-shell';
import {WebsiteAccount} from '@/components/website/account';
export const metadata=seoMetadata({title:'حساب خودرو چاره',description:'مشاهده و پیگیری امن اطلاعات حساب و خدمات خودرو چاره در همین سایت.',path:'/account',noindex:true});
export default function Page(){return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}><LandingSchemas path="/account" title="حساب خودرو چاره" description="اطلاعات حساب و خدمات سایت خودرو چاره"/><WebsiteAccount/></SubpageShell>}
