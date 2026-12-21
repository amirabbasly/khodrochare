import { PartsStorefront } from "@/components/storefront/parts-storefront";
import { SubpageShell } from "@/components/site/subpage-shell";
import { seoMetadata } from "@/seo/metadata";

export const metadata = seoMetadata({
  title: "سبد خرید لوازم یدکی | خودرو چاره",
  description: "بررسی کالاهای انتخاب‌شده، نشانی تحویل و ثبت پرداخت سفارش فروشگاه لوازم یدکی خودرو چاره.",
  path: "/store/cart",
  noindex: true,
});

export default function StoreCartPage() {
  return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}><PartsStorefront cartOnly /></SubpageShell>;
}
