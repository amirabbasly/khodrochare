import type { Metadata } from "next";
import { PartsStorefront } from "@/components/storefront/parts-storefront";
import { SubpageShell } from "@/components/site/subpage-shell";

export const metadata: Metadata = {
  title: "سبد خرید لوازم یدکی | خودرو چاره",
  description: "بررسی کالاهای انتخاب‌شده، نشانی تحویل و ثبت پرداخت سفارش فروشگاه لوازم یدکی خودرو چاره.",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://khodrochare.ir/store/cart" },
};

export default function StoreCartPage() {
  return <SubpageShell showGeneralFaq={false} showWebServiceEntry={false}><PartsStorefront cartOnly /></SubpageShell>;
}
