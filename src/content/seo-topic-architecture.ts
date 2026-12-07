const superApp = "/guides/khodrochare-super-app-services";
export const onlineAssistanceHub = "/امداد-خودرو-آنلاین";
const preparation = "/guides/online-roadside-request-information";
const batteryChoice = "/guides/jump-start-or-battery-replacement";
const night = "/guides/night-roadside-access-planning";
const mechanic = "/guides/mobile-mechanic-visit-preparation";
const destination = "/guides/online-towing-destination-coordination";
const company = "/guides/company-car-roadside-coordination";
const access = "/guides/roadside-service-building-access";
const provider = "/guides/verify-roadside-provider";
const invoice = "/blog/roadside-service-invoice-handover";

/** Explicit relevance, capped at three supporting guides per service. */
export const serviceGuidePaths: Record<string, string[]> = {
 "roadside-assistance": [provider, preparation, company],
 "tow-truck": [destination, invoice, access],
 "flatbed-carrier": [destination, invoice, access],
 "mobile-mechanic": [mechanic, access, company],
 "mobile-diagnostics": [mechanic, company],
 "jump-start": [batteryChoice, night, access],
 "battery-replacement": [batteryChoice, access, invoice],
 "flat-tire": [access, night],
 "fuel-delivery": [provider, night],
 "vehicle-access": [provider, access],
 "pre-trip-check": [mechanic, company],
 "mobile-carwash": [access, superApp],
};
export const guideRelatedServices: Record<string, string[]> = {
 [superApp]: ["roadside-assistance", "mobile-carwash"],
 [preparation]: ["roadside-assistance", "mobile-mechanic"],
 [batteryChoice]: ["jump-start", "battery-replacement"],
 [night]: ["roadside-assistance", "jump-start"],
 [mechanic]: ["mobile-mechanic", "mobile-diagnostics"],
 [destination]: ["tow-truck", "flatbed-carrier"],
 [company]: ["roadside-assistance", "mobile-mechanic"],
 [access]: ["roadside-assistance", "flatbed-carrier"],
 [provider]: ["roadside-assistance", "vehicle-access"],
 [invoice]: ["tow-truck", "battery-replacement"],
};
export const guideRelatedPaths: Record<string, string[]> = {
 [superApp]: [preparation, provider, invoice],
 [preparation]: [provider, superApp, access],
 [batteryChoice]: [preparation, night, invoice],
 [night]: [destination, batteryChoice, provider],
 [mechanic]: [access, company, invoice],
 [destination]: [invoice, access, night],
 [company]: [invoice, mechanic, provider],
 [access]: [mechanic, destination, night],
 [provider]: [preparation, invoice, night],
 [invoice]: [destination, provider, company],
};
export const keywordOwnership = [
 { keyword:"استعلام خلافی خودرو", path:"/vehicle-inquiries/traffic-fines", intent:"استعلام و پرداخت", secondary:["پرداخت خلافی خودرو","پیگیری پرداخت خلافی"], question:"استعلام و پرداخت خلافی را از کجا شروع کنم؟" },
 { keyword:"پرداخت عوارض آزادراهی", path:"/vehicle-inquiries/freeway-tolls", intent:"استعلام و پرداخت عوارض", secondary:["استعلام عوارض آزادراهی","عوارض جاده ای خودرو"], question:"عوارض آزادراهی خودرو را چگونه پیگیری کنم؟" },
 { keyword:"استعلام نمره منفی گواهینامه", path:"/vehicle-inquiries/license-points", intent:"استعلام وضعیت گواهینامه", secondary:["نمره منفی رانندگی"], question:"نمره منفی با خلافی خودرو چه تفاوتی دارد؟" },
 { keyword:"واردات خودرو و قطعات خاص", path:"/imports", intent:"تأمین و واردات", secondary:["قطعه وارداتی","سفارش قطعات خاص"], question:"برای بررسی امکان واردات چه مشخصاتی لازم است؟" },
 { keyword:"فروش تضمینی خودرو در ۲۴ ساعت", path:"/car-market", intent:"معامله خودرو", secondary:["خرید و فروش خودرو","کارشناسی خودرو"], question:"پذیرش و زمان شروع طرح فروش چگونه مشخص می‌شود؟" },
 { keyword:"استعلام خلافی و عوارض خودرو", path:"/vehicle-inquiries", intent:"استعلام و پرداخت", secondary:["نمره منفی گواهینامه","پرداخت عوارض جاده‌ای"], question:"از کدام بخش اپلیکیشن برای استعلام اقدام کنم؟" },
 { keyword:"تجهیزات دیاگ و GPS", path:"/automotive-electronics", intent:"تجهیزات تخصصی", secondary:["تولید تجهیزات خودرو","تجهیزات ریمپ"], question:"سازگاری تجهیز با خودرو چگونه بررسی می‌شود؟" },
 { keyword:"مقایسه قیمت لوازم یدکی", path:"/friday-market", intent:"بازار فروشندگان", secondary:["جمعه بازار قطعات","فروشندگان قطعات خودرو"], question:"چطور پیشنهادهای هم‌مشخصات را مقایسه کنم؟" },
 { keyword:"فروش قطعات خودرو", path:"/store", intent:"تأمین و نصب قطعه", secondary:["خرید لوازم یدکی","تأمین قطعات خودرو"], question:"برای سفارش و نصب قطعه چه اطلاعاتی بدهم؟" },
 { keyword:"امداد خودرو آنلاین", path:onlineAssistanceHub, intent:"انتخاب و شروع خدمت؛ مالک پیشنهادی تا تحلیل GSC", secondary:["خدمات امداد خودرو آنلاین","اعزام آنلاین امدادگر"], question:"چطور خدمت مناسب را آنلاین انتخاب کنم؟" },
 { keyword:"درخواست آنلاین امداد خودرو", path:onlineAssistanceHub, intent:"تراکنشی", secondary:["ثبت درخواست امداد","درخواست امداد خودرو آنلاین"], question:"برای شروع خدمت از کدام مسیر وارد شوم؟" },
 { keyword:"اپلیکیشن امداد خودرو", path:"/app", intent:"نصب و ورود", secondary:["دانلود اپ امداد خودرو","نسخه آیفون امداد خودرو"], question:"نسخه اندروید و وب را از کجا دریافت کنم؟" },
 { keyword:"امداد خودرو شبانه‌روزی", path:night, intent:"هماهنگی شبانه", secondary:["امداد در شب","تحویل خودرو شبانه"], question:"در شب چه اطلاعاتی برای دسترسی و مقصد آماده کنم؟" },
 { keyword:"امداد خودرو در محل", path:"/services/roadside-assistance", intent:"انتخاب خدمت", secondary:["خدمات فوری خودرو","خدمات خودرو در محل"], question:"کدام خدمت در محل مناسب است؟" },
 { keyword:"یدک‌کش آنلاین", path:"/services/tow-truck", intent:"حمل", secondary:["اعزام یدک کش","درخواست یدک کش آنلاین"], question:"چه اطلاعاتی برای انتخاب یدک کش لازم است؟" },
 { keyword:"خودروبر آنلاین", path:"/services/flatbed-carrier", intent:"حمل با کفی", secondary:["حمل خودرو با خودروبر","خودروبر کفی"], question:"چه زمانی حمل با کفی مناسب است؟" },
 { keyword:"مکانیک سیار", path:"/services/mobile-mechanic", intent:"عیب‌یابی و تعمیر", secondary:["تعمیر خودرو در محل","مکانیک در محل"], question:"دامنه تعمیرات سیار چیست؟" },
 { keyword:"باتری به باتری خودرو", path:"/services/jump-start", intent:"خدمت باتری", secondary:["جامپ استارت","استارت ضعیف"], question:"چه زمانی باتری به باتری انتخاب می‌شود؟" },
 { keyword:"تعویض باتری در محل", path:"/services/battery-replacement", intent:"خدمت تعویض", secondary:["نصب باتری خودرو","باتری سیار"], question:"پیش از تعویض باتری چه مواردی بررسی می‌شود؟" },
 { keyword:"برق و باتری خودرو", path:"/battery", intent:"هاب تخصصی", secondary:["مشکل شارژ باتری","انتخاب خدمت برق خودرو"], question:"مشکل باتری یا مدار شارژ را چگونه بررسی کنیم؟" },
 { keyword:"پنچرگیری سیار", path:"/services/flat-tire", intent:"خدمت چرخ", secondary:["تعویض لاستیک در محل","امداد پنچری"], question:"برای خدمت چرخ چه اطلاعاتی اعلام کنم؟" },
 { keyword:"دیاگ سیار", path:"/services/mobile-diagnostics", intent:"عیب‌یابی تخصصی", secondary:["دیاگ در محل","خواندن خطای خودرو"], question:"برای انتخاب دستگاه چه مشخصاتی لازم است؟" },
 { keyword:"هزینه امداد خودرو", path:"/pricing", intent:"برآورد هزینه", secondary:["قیمت یدک کش","هزینه حمل خودرو"], question:"اجزای هزینه خدمت چگونه تفکیک می‌شوند؟" },
 { keyword:"امداد خودرو تهران", path:"/تهران", intent:"محلی", secondary:["امداد آنلاین تهران","خدمات خودرو تهران"], question:"اطلاعات دسترسی در تهران چیست؟" },
 { keyword:"امداد خودرو کرج", path:"/کرج", intent:"محلی", secondary:["امداد آنلاین کرج","خدمات سیار کرج"], question:"محل و جهت مسیر در کرج را چگونه اعلام کنم؟" },
 { keyword:"امداد خودرو شمال", path:"/شمال", intent:"منطقه‌ای", secondary:["امداد گیلان و مازندران","امداد گلستان"], question:"کدام شهر و مسیر را برای پوشش بررسی کنم؟" },
 { keyword:"انتخاب امدادگر معتبر", path:provider, intent:"ارزیابی ارائه‌دهنده", secondary:["هویت امدادگر","مجوز امداد خودرو"], question:"مشخصات فرد و خدمت را چگونه تطبیق دهم؟" },
 { keyword:"فاکتور امداد خودرو", path:invoice, intent:"سند قابل پیگیری", secondary:["صورت جلسه تحویل خودروبر","رسید خدمات خودرو"], question:"در فاکتور و تحویل چه اطلاعاتی ثبت کنم؟" },
 { keyword:"امداد خودروی شرکتی", path:company, intent:"هماهنگی چندنقشی", secondary:["امداد خودروی کاری","راننده و مسئول خودرو"], question:"مسئول هماهنگی و تأیید هزینه چه کسی باشد؟" },
 { keyword:"امداد خودرو در پارکینگ", path:access, intent:"دسترسی محل", secondary:["امداد در مجتمع","رمپ و ورودی پارکینگ"], question:"چه اطلاعاتی برای دسترسی متخصص لازم است؟" },
];
