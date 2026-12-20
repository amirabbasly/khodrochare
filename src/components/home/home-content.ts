export const navLinks = [
  { label: "جمعه بازار لوازم یدکی", href: "/friday-market" },
  { label: "تالار خرید و فروش خودرو", href: "/car-market" },
  { label: "امداد آنلاین", href: "/امداد-خودرو-آنلاین" },
  { label: "خدمات", href: "/services" },
  { label: "برق و باتری", href: "/battery" },
  { label: "پوشش مناطق", href: "/coverage" },
  { label: "برندها", href: "/brands" },
  { label: "هزینه خدمات", href: "/pricing" },
  { label: "مجله", href: "/blog" },
] as const;

export const serviceTiles = [
  { title: "امداد و یدک‌کش", image: "/images/service-icons/towing.svg", href: "/services/tow-truck" },
  { title: "مکانیک سیار", image: "/images/service-icons/mechanic.svg", href: "/services/mobile-mechanic" },
  { title: "باتری و برق", image: "/images/service-icons/battery.svg", href: "/battery" },
  { title: "قطعات یدکی", image: "/images/service-icons/parts.svg", href: "/store" },
  { title: "کارواش سیار", image: "/images/service-icons/carwash.svg", href: "/services/mobile-carwash" },
  { title: "خرید و فروش خودرو", image: "/images/service-icons/market.svg", href: "/car-market" },
  { title: "استعلام خودرو", image: "/images/service-icons/inquiry.svg", href: "/vehicle-inquiries" },
  { title: "همه خدمات", image: "/images/service-icons/all-services.svg", href: "/services/catalog" },
] as const;

export const miniServices = [
  {
    title: "باتری و برق",
    desc: "تست باتری، باتری به باتری و رفع ایراد برقی خودرو در محل.",
    image: "/images/service-battery.webp",
    position: "70% center",
  },
  {
    title: "مکانیک سیار",
    desc: "اعزام مکانیک متخصص برای عیب‌یابی و تعمیرات سبک در محل.",
    image: "/images/company/mechanic.webp",
    position: "70% center",
  },
  {
    title: "لوازم یدکی",
    desc: "ارسال قطعات مصرفی و اصلی با ضمانت اصالت کالا.",
    image: "/images/company/parts-store.webp",
    position: "76% center",
  },
] as const;

export const products = [
  { title: "تیغه برف‌پاک‌کن", price: "۷۵۰,۰۰۰", image: "/images/products/wiper.webp", rating: "۴.۸" },
  { title: "روغن موتور", price: "۱,۲۵۰,۰۰۰", image: "/images/products/oil.webp", rating: "۴.۹" },
  { title: "لنت ترمز جلو", price: "۹۹۰,۰۰۰", image: "/images/products/brake.png", rating: "۴.۷" },
  { title: "فیلتر روغن", price: "۳۲۰,۰۰۰", image: "/images/products/filter.png", rating: "۴.۹" },
  { title: "باتری خودرو", price: "۲,۴۶۰,۰۰۰", image: "/images/products/battery.webp", rating: "۴.۸" },
] as const;

export const processSteps = [
  { title: "آماده‌سازی اطلاعات", desc: "نوع خدمت، خودرو و محل توقف را مشخص کنید.", icon: "form" },
  { title: "تأیید و اعزام", desc: "ظرفیت، زمان و هزینه با اپراتور هماهنگ می‌شود.", icon: "truck" },
  { title: "پیگیری هماهنگی", desc: "برای تأیید وضعیت، با پشتیبانی در تماس باشید.", icon: "pin" },
] as const;

export const trustItems = [
  { title: "خدمات مطمئن", desc: "انتخاب خدمت متناسب", image: "/images/trust-safe.svg" },
  { title: "قیمت منصفانه", desc: "اعلام هزینه پیش از شروع", image: "/images/trust-price.svg" },
  { title: "پیگیری خدمت", desc: "هماهنگی رسید و شرایط ضمانت", image: "/images/quality-guarantee.svg" },
] as const;

export const brands = [
  { key: "ikco", name: "ایران خودرو" },
  { key: "saipa", name: "سایپا" },
  { key: "hyundai", name: "هیوندای" },
  { key: "kia", name: "کیا" },
  { key: "toyota", name: "تویوتا" },
  { key: "mazda", name: "مزدا" },
  { key: "mvm", name: "مدیران خودرو" },
  { key: "chery", name: "چری" },
] as const;

export const legalNavLinks = [
  { label: "صفحه اصلی", href: "/" },
  { label: "خدمات", href: "/services" },
  { label: "برق و باتری", href: "/battery" },
  { label: "فروشگاه", href: "/store" },
  { label: "قوانین و مقررات", href: "/rules" },
  { label: "تماس", href: "/#contact" },
] as const;
