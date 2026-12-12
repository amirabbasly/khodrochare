import Link from "next/link";

export function StoreSearchPromo() {
  return <section className="ps-ai-section" aria-labelledby="store-search-promo-title" dir="rtl">
    <div>
      <span className="ps-eyebrow">جست‌وجوی قطعه و فروشنده</span>
      <h2 id="store-search-promo-title">پیدا کردن کمترین قیمت با هوش مصنوعی</h2>
      <p>نام قطعه، برند یا کد فنی را جست‌وجو کنید و پیشنهادهای فروشندگان را در جمعه‌بازار خودرو چاره مقایسه کنید.</p>
    </div>
    <Link href="/panel?next=%2Fpanel%2Fhome%3Fview%3Dmarket"><span aria-hidden="true">✦</span>شروع جست‌وجو و مقایسه</Link>
  </section>;
}
