import { SubpageShell } from "@/components/site/subpage-shell";
import { LandingHeader, LandingSchemas, Section } from "@/components/seo/landing-ui";
import { seoMetadata } from "@/seo/metadata";
const title = "منبع تصاویر و شیوه بازنشر محتوای خودرو چاره";
const description = "اطلاعات انتساب متن‌ها و تصاویر اختصاصی خودرو چاره، تفاوت تصاویر مفهومی با عکس‌های واقعی و مسیر هماهنگی برای بازنشر محتوا.";
export const metadata = seoMetadata({ title, description, path: "/image-rights" });
export default function Page() {
  return <SubpageShell showGeneralFaq={false}><LandingSchemas path="/image-rights" title={title} description={description} />
    <LandingHeader title={title} intro={description} crumbs={[{ label: "منبع و بازنشر محتوا" }]} />
    <Section title="انتساب به خودرو چاره"><p>متن‌های تحریریه و تصاویر اختصاصی این سایت با نام خودرو چاره منتشر می‌شوند. برای دریافت نسخه مناسب انتشار یا هماهنگی استفاده از محتوای اختصاصی، با info@khodrochare.ir تماس بگیرید و نشانی صفحه، نوع استفاده و محل انتشار را مشخص کنید. نشان‌ها و علائم دیگر مجموعه‌ها به صاحبان آن‌ها تعلق دارند.</p></Section>
    <Section title="تصویر مفهومی و عکس واقعی"><p>بخشی از تصاویر معرفی خدمات، تصویرسازی اختصاصی با ابزارهای مولد هستند؛ این تصاویر برای توضیح نوع خدمت تولید شده‌اند و سند حضور یک نیروی مشخص، نشانی شعبه، موجودی کالا یا تجهیزات واقعی مجموعه نیستند. نماهای واقعی اپلیکیشن، نشان‌های رسمی و اطلاعات استعلام از این تصاویر نمایشی جدا هستند.</p></Section>
    <Section title="واترمارک و منبع"><p>نشان خودرو چاره روی تصاویر نمایشی برای شناسایی منبع قرار گرفته است. واترمارک مانع فنی قطعی برای کپی نیست. اگر محتوا با اجازه بازنشر می‌شود، نام مجموعه، پیوند صفحه اصلی محتوا و نشان موجود در تصویر حفظ شوند.</p></Section>
  </SubpageShell>;
}
