import {seoMetadata} from '@/seo/metadata';
import {LandingSchemas} from '@/components/seo/landing-ui';
import {SubpageShell} from '@/components/site/subpage-shell';
import {WebsiteRequests} from '@/components/website/requests';
export const metadata=seoMetadata({title:'درخواست‌های من',description:'مشاهده و پیگیری امن اطلاعات حساب و خدمات خودرو چاره در همین سایت.',path:'/requests',noindex:true});
export default function Page(){return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}><LandingSchemas path="/requests" title="درخواست‌های من" description="اطلاعات حساب و خدمات سایت خودرو چاره"/><WebsiteRequests/></SubpageShell>}
