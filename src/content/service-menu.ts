import { webLoginPath } from "@/lib/web-services";
export type MenuIcon = "payment" | "shield" | "document" | "repair" | "car" | "parts" | "motor";
export const serviceCategories = [
  {id:"payments",title:"استعلام و پرداخت",icon:"payment"},
  {id:"insurance",title:"خدمات بیمه",icon:"shield"},
  {id:"documents",title:"مدارک و اسناد",icon:"document"},
  {id:"maintenance",title:"خدمات تعمیر و نگهداری",icon:"repair"},
  {id:"trade",title:"خدمات خرید و فروش",icon:"car"},
  {id:"parts",title:"قطعات و لوازم یدکی",icon:"parts"},
  {id:"motor",title:"خدمات موتور",icon:"motor"},
] as const;
export type ServiceCategory = typeof serviceCategories[number]["id"];
export type MenuService = {id:string;title:string;category:ServiceCategory;description:string;guide?:string;destination?:string};
export const menuServices: MenuService[] = [
  {id:"traffic-fines",title:"خلافی خودرو",category:"payments",description:"استعلام خلافی، بررسی نتیجه و پیگیری سفارش در حساب خودرو چاره.",guide:"/vehicle-inquiries/traffic-fines",destination:"/panel/home?view=fines"},
  {id:"payment-platform",title:"سکوی پرداخت",category:"payments",description:"مشاهده کیف پول، روش‌های شارژ و سوابق پرداخت حساب.",destination:"/panel/home?view=wallet"},
  {id:"traffic-plan",title:"طرح ترافیک",category:"payments",description:"معرفی خدمت مرتبط با طرح ترافیک و وضعیت دسترسی آن در پنل."},
  {id:"freeway-tolls",title:"عوارض آزادراهی",category:"payments",description:"راهنمای استعلام و پرداخت عوارض مسیرهای آزادراهی.",guide:"/vehicle-inquiries/freeway-tolls"},
  {id:"municipal-tolls",title:"عوارض شهرداری خودرو",category:"payments",description:"معرفی عوارض شهری خودرو و وضعیت ارائه خدمت در پنل."},
  {id:"transfer-tax",title:"پرداخت مالیات نقل و انتقال خودرو",category:"payments",description:"معرفی خدمت مالیات نقل و انتقال و وضعیت فعال‌سازی آن."},
  {id:"notification-subscription",title:"اشتراک اطلاع‌رسانی خودرو چاره",category:"payments",description:"مشاهده اعلان‌ها و اطلاع‌رسانی‌های ثبت‌شده حساب در پنل وب.",destination:"/panel/home?view=notifications"},
  {id:"license-points",title:"نمره منفی گواهینامه",category:"payments",description:"شروع استعلام نمره منفی و پیگیری نتیجه در حساب.",guide:"/vehicle-inquiries/license-points",destination:"/panel/home?view=license"},
  {id:"third-party-insurance",title:"بیمه شخص ثالث خودرو",category:"insurance",description:"مشاهده وضعیت ارائه خدمت بیمه شخص ثالث در خودرو چاره."},
  {id:"body-insurance",title:"بیمه بدنه خودرو",category:"insurance",description:"معرفی خدمت بیمه بدنه و وضعیت دسترسی آنلاین آن."},
  {id:"roadside-insurance",title:"بیمه امدادی خودرو",category:"insurance",description:"بررسی وضعیت ارائه خدمات بیمه امدادی و شرایط معرفی‌شده مجموعه."},
  {id:"vehicle-card",title:"کارت خودرو",category:"documents",description:"معرفی خدمات مرتبط با کارت خودرو و وضعیت ارائه آن."},
  {id:"fuel-card",title:"کارت سوخت",category:"documents",description:"مشاهده وضعیت خدمات مربوط به کارت سوخت."},
  {id:"driving-license",title:"گواهینامه رانندگی",category:"documents",description:"مشاهده خدمات مرتبط با گواهینامه؛ استعلام نمره منفی از بخش استعلام‌ها در دسترس است."},
  {id:"vehicle-plate",title:"پلاک و تعویض پلاک",category:"documents",description:"معرفی خدمات پلاک خودرو و وضعیت دسترسی آنلاین آن."},
  {id:"technical-inspection",title:"معاینه فنی خودرو",category:"documents",description:"معرفی خدمت معاینه فنی و وضعیت ارائه آن در پنل."},
  {id:"roadside-assistance",title:"امداد خودرو",category:"maintenance",description:"ثبت درخواست امداد و تعمیر در محل از پنل مشتریان.",guide:"/services/roadside-assistance",destination:"/panel/home?view=service&service=roadside"},
  {id:"vehicle-transport",title:"حمل خودرو",category:"maintenance",description:"ثبت درخواست حمل خودرو و بررسی مسیر در حساب مشتری.",guide:"/services/flatbed-carrier",destination:"/panel/home?view=service&service=transport"},
  {id:"mobile-mechanic",title:"مکانیک سیار",category:"maintenance",description:"ثبت درخواست تعمیر در محل و پیگیری وضعیت خدمت.",guide:"/services/mobile-mechanic",destination:"/panel/home?view=service&service=roadside"},
  {id:"mobile-carwash",title:"کارواش سیار",category:"maintenance",description:"انتخاب مشخصات خودرو و خدمات شست‌وشو برای ثبت درخواست.",guide:"/services/mobile-carwash",destination:"/panel/home?view=service&service=carwash"},
  {id:"periodic-service",title:"سرویس دوره‌ای خودرو در محل",category:"maintenance",description:"انتخاب خدمات نگهداری و ثبت درخواست سرویس دوره‌ای.",destination:"/panel/home?view=service&service=maintenance"},
  {id:"battery",title:"باتری و برق خودرو",category:"maintenance",description:"ثبت درخواست بررسی خرابی و مشکل برق خودرو در بخش تعمیر در محل.",guide:"/battery",destination:"/panel/home?view=service&service=roadside"},
  {id:"service-reminders",title:"یادآور سرویس خودرو",category:"maintenance",description:"مدیریت خودروها، سابقه نگهداری و یادآورهای سرویس.",destination:"/panel/home?view=reminder"},
  {id:"car-market",title:"خرید و فروش خودرو",category:"trade",description:"مشاهده تالار، آگهی‌های خودرو و امکانات حساب معامله.",guide:"/car-market",destination:"/panel/home?view=hall"},
  {id:"create-listing",title:"ثبت آگهی خودرو",category:"trade",description:"ورود به تالار و شروع ثبت آگهی از حساب مشتری.",guide:"/car-market",destination:"/panel/home?view=hall"},
  {id:"vehicle-inspection",title:"کارشناسی خودرو",category:"trade",description:"ثبت درخواست کارشناسی خودرو و پیگیری آن در حساب.",guide:"/car-market",destination:"/panel/home?view=service&service=inspection"},
  {id:"showrooms",title:"نمایشگاه‌های خودرو",category:"trade",description:"مشاهده نمایشگاه‌ها، معرفی و موجودی خودروهای منتشرشده.",guide:"/panel/hall/showrooms",destination:"/panel/hall/showrooms"},
  {id:"car-imports",title:"واردات خودرو",category:"trade",description:"ثبت مشخصات خودروی موردنظر برای بررسی درخواست واردات.",guide:"/imports",destination:"/panel/imports/cars"},
  {id:"parts-store",title:"قطعات و لوازم یدکی",category:"parts",description:"جست‌وجوی قطعه، بررسی سازگاری و مقایسه پیشنهاد فروشندگان.",guide:"/store",destination:"/panel/home?view=market"},
  {id:"friday-market",title:"جمعه بازار لوازم یدکی",category:"parts",description:"ورود به بازار قطعات و مقایسه قیمت‌ها و فروشندگان.",guide:"/friday-market",destination:"/panel/home?view=market"},
  {id:"special-parts",title:"واردات قطعات خاص",category:"parts",description:"ثبت مشخصات قطعه و خودرو برای بررسی امکان تأمین.",guide:"/imports",destination:"/panel/imports/parts"},
  {id:"electronics",title:"دیاگ، GPS و ریمپ",category:"parts",description:"بررسی تجهیزات و مسیر سفارش در پنل مشتریان.",guide:"/automotive-electronics",destination:"/panel/home?view=diagnostic"},
  {id:"motor-fines",title:"خلافی موتور سیکلت",category:"motor",description:"معرفی استعلام خلافی موتور سیکلت و وضعیت ارائه آن."},
  {id:"motor-insurance",title:"بیمه موتور سیکلت",category:"motor",description:"مشاهده وضعیت ارائه خدمت بیمه موتور سیکلت."},
  {id:"motor-maintenance",title:"تعمیر و نگهداری موتور",category:"motor",description:"معرفی خدمات نگهداری موتور سیکلت و وضعیت دسترسی آن."},
];
export const mobileServiceGroups = [
  {id:"rescue",title:"امداد خودرو",icon:"repair",serviceIds:["roadside-assistance","vehicle-transport","mobile-carwash","periodic-service","mobile-mechanic"]},
  {id:"payments",title:"استعلام و پرداخت",icon:"payment",serviceIds:["traffic-fines","payment-platform","freeway-tolls","license-points","municipal-tolls","traffic-plan","transfer-tax","notification-subscription"]},
  {id:"insurance",title:"خدمات بیمه",icon:"shield",serviceIds:["third-party-insurance","body-insurance","roadside-insurance"]},
  {id:"documents",title:"مدارک و اسناد",icon:"document",serviceIds:["vehicle-card","fuel-card","driving-license","vehicle-plate","technical-inspection"]},
  {id:"trade",title:"خرید و فروش خودرو",icon:"car",serviceIds:["car-market","create-listing","vehicle-inspection","showrooms","car-imports"]},
  {id:"parts",title:"قطعات و لوازم یدکی",icon:"parts",serviceIds:["parts-store","friday-market","special-parts","electronics"]},
  {id:"motor",title:"خدمات موتور",icon:"motor",serviceIds:["motor-fines","motor-insurance","motor-maintenance"]},
] as const;
export const importantPages = [
  {title:"صفحه اصلی",href:"/"},{title:"همه خدمات خودرو",href:"/services"},{title:"خرید و فروش خودرو",href:"/car-market"},
  {title:"واردات خودرو و قطعات",href:"/imports"},{title:"فروشگاه قطعات",href:"/store"},
  {title:"مجله خودرو",href:"/blog"},{title:"درباره ما",href:"/about"},{title:"تیم ما",href:"/team"},{title:"تماس با ما",href:"/contact"},
  {title:"اپلیکیشن",href:"/app"},{title:"عضویت سفیران",href:"/safir"},
];
export function servicePreviewPath(service: MenuService) { return service.guide ?? `/services/catalog?service=${service.id}`; }
export function serviceUsePath(service: MenuService) { return webLoginPath(service.destination ?? `/panel/service/${service.id}`); }
export function findMenuService(id: string) { return menuServices.find(service=>service.id===id); }
