import {seoMetadata} from '@/seo/metadata';
import {LandingSchemas} from '@/components/seo/landing-ui';
import {SubpageShell} from '@/components/site/subpage-shell';
import {WebsiteLogin} from '@/components/website/account';
export const metadata=seoMetadata({title:'ورود و ثبت‌نام خودرو چاره',description:'مشاهده و پیگیری امن اطلاعات حساب و خدمات خودرو چاره در همین سایت.',path:'/login',noindex:true});
export default function Page(){return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}><LandingSchemas path="/login" title="ورود و ثبت‌نام خودرو چاره" description="اطلاعات حساب و خدمات سایت خودرو چاره"/><WebsiteLogin/></SubpageShell>}
