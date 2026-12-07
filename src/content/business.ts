export const businessFacts = {
  // Legal identity and existing director/license/address confirmed by the owner.
  legalName: "سیما رایگان ایرانیان",
  registeredBrand: "خودرو چاره",
  managingDirector: "علیرضا سلیمانی",
  licenseDescription: "مجوزهای لازم حوزه‌های فعالیت مجموعه، از جمله جواز یکتا و فعالیت کشوری امداد خودرو",
  companyPositioning: "خودرو چاره؛ اولین و جامع‌ترین سوپر اپلیکیشن خدمات خودرویی در ایران به معرفی مجموعه",
  importExperienceYears: 25,
  automotiveExperienceYears: 15,
  baleUrl: "https://ble.ir/khodrochare",
  coverageSummary: "تهران، کرج، گیلان، مازندران و گلستان",
  emergencyPhone: "02182801043",
  complaintPhone: "02182801043",
  email: "info@khodrochare.ir",
  address: "تهران، خیابان آزادی، جنب تعمیرات یدکی چاره، پلاک ۱۲۱، واحد ۱۴",
  availability: "پاسخ‌گویی ۲۴ ساعته در تمام ۷ روز هفته",
  dispatchTime: "اعزام کمتر از ۱۰ دقیقه در محدوده پوشش پس از تأیید درخواست؛ زمان رسیدن تابع مسیر و ترافیک است",
  experience: "۲۵ سال پیشینه مجموعه در واردات و ۱۵ سال در خدمات خودرویی",
  networkSize: "شبکه نمایندگی‌های مجاز فروش قطعات، تعمیرگاه‌ها، تعمیرکاران آموزش‌دیده و ناوگان امدادی خودرو چاره",
  coverage: "پوشش تهران، کرج و شبکه فعال شمال کشور در گیلان، مازندران و گلستان",
  services: [
    "امداد خودرو در محل",
    "یدک‌کش و خودروبر",
    "مکانیک و دیاگ سیار",
    "باتری و برق خودرو",
    "پنچرگیری و تعویض لاستیک",
    "سوخت‌رسانی اضطراری",
    "کارواش سیار",
    "واردات خودرو و قطعات خاص",
    "فروش قطعات و لوازم یدکی",
    "استعلام و پرداخت خلافی و عوارض جاده‌ای",
    "استعلام نمره منفی گواهینامه",
    "خرید و فروش خودرو با طرح فروش تضمینی ۲۴ ساعته",
    "تولید تجهیزات تخصصی دیاگ، GPS و ریمپ",
  ],
  /**
   * Real team members shown on /about (E-E-A-T). Empty = section hidden.
   * Only add real people with real roles; never placeholder names.
   */
  team: [
    { name: "امیرعباس سلیمانی", role: "مدیر عملیات و هماهنگی امداد", bio: "مسئول هماهنگی شبکه امدادگران، استاندارد انجام خدمت و پیگیری درخواست‌ها در تهران، کرج و شمال کشور." },
    { name: "ابوالفضل سلیمانی", role: "کارشناس فنی و پشتیبانی عملیات", bio: "بررسی فنی درخواست‌ها، راهنمایی امدادگران در محل و نظارت بر کیفیت تعمیر در محل و حمل خودرو." },
    { name: "مهدی صالحی", role: "پشتیبانی و ارتباط با مشتریان", bio: "پاسخ‌گویی به درخواست‌ها، ثبت دقیق اطلاعات خودرو و موقعیت، و پیگیری رضایت مشتری پس از انجام خدمت." },
  ] as readonly { name: string; role: string; bio: string; image?: string }[],
  /**
   * Trust-badge verification links shown in the footer. Empty string = badge hidden.
   * Paste the real verification URLs (enamad.ir trust seal page, e-cer/union page) here.
   */
  trustBadges: { enamadUrl: "https://trustseal.enamad.ir/?id=8810860&Code=wd7JhqszKASC7UMkfKyIV34pBN1X2RTk", enamadLogoUrl: "https://trustseal.enamad.ir/logo.aspx?id=8810860&Code=wd7JhqszKASC7UMkfKyIV34pBN1X2RTk", unionUrl: "" },
} as const;
