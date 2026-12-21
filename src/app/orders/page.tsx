import {SubpageShell} from '@/components/site/subpage-shell';
import {WebsiteStoreOrders} from '@/components/website/store-orders';
import {seoMetadata} from '@/seo/metadata';
import {LandingSchemas} from '@/components/seo/landing-ui';
export const metadata=seoMetadata({title:'سفارش‌های فروشگاه من',description:'مشاهده امن وضعیت واقعی سفارش‌ها و پرداخت‌های فروشگاه خودرو چاره در سایت.',path:'/orders',noindex:true});
export default function Page(){return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}><LandingSchemas path="/orders" title="سفارش‌های فروشگاه من" description="پیگیری سفارش‌های فروشگاه خودرو چاره"/><WebsiteStoreOrders/></SubpageShell>}
