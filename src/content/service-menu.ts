import { webLoginPath } from "@/lib/web-services";
import { customerAppUrl } from "@/content/app-links";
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
  {id:"traffic-fines",title:"خلافی خودرو",category:"payments",description:"ثبت سفارش استعلام با پرداخت امن و ادامه به‌صورت مهمان یا با حساب کاربری.",guide:"/vehicle-inquiries/traffic-fines",destination:"/vehicle-inquiries/traffic-fines"},
  {id:"payment-platform",title:"سکوی پرداخت",category:"payments",description:"مشاهده کیف پول و سوابق پرداخت حساب کاربری.",destination:"/profile"},
  {id:"traffic-plan",title:"طرح ترافیک",category:"payments",description:"اطلاعات و دسترسی خدمات طرح ترافیک خودرو.",destination:"/services/catalog?service=traffic-plan"},
  {id:"freeway-tolls",title:"عوارض آزادراهی",category:"payments",description:"اطلاعات استعلام و پرداخت عوارض مسیرهای آزادراهی.",guide:"/vehicle-inquiries/freeway-tolls",destination:"/vehicle-inquiries/freeway-tolls"},
  {id:"municipal-tolls",title:"عوارض شهرداری خودرو",category:"payments",description:"اطلاعات خدمت عوارض شهری خودرو.",destination:"/services/catalog?service=municipal-tolls"},
  {id:"transfer-tax",title:"پرداخت مالیات نقل و انتقال خودرو",category:"payments",description:"اطلاعات خدمت مالیات نقل و انتقال خودرو.",destination:"/services/catalog?service=transfer-tax"},
  {id:"notification-subscription",title:"اشتراک اطلاع‌رسانی خودرو چاره",category:"payments",description:"مشاهده اعلان‌ها و اطلاع‌رسانی‌های حساب کاربری.",destination:"/profile"},
  {id:"license-points",title:"نمره منفی گواهینامه",category:"payments",description:"اطلاعات استعلام نمره منفی گواهینامه.",guide:"/vehicle-inquiries/license-points",destination:"/vehicle-inquiries/license-points"},
  {id:"third-party-insurance",title:"بیمه شخص ثالث خودرو",category:"insurance",description:"مشاهده وضعیت ارائه خدمت بیمه شخص ثالث در خودرو چاره."},
  {id:"body-insurance",title:"بیمه بدنه خودرو",category:"insurance",description:"معرفی خدمت بیمه بدنه و وضعیت دسترسی آنلاین آن."},
  {id:"roadside-insurance",title:"بیمه امدادی خودرو",category:"insurance",description:"بررسی وضعیت ارائه خدمات بیمه امدادی و شرایط معرفی‌شده مجموعه."},
  {id:"vehicle-card",title:"کارت خودرو",category:"documents",description:"معرفی خدمات مرتبط با کارت خودرو و وضعیت ارائه آن."},
  {id:"fuel-card",title:"کارت سوخت",category:"documents",description:"مشاهده وضعیت خدمات مربوط به کارت سوخت."},
  {id:"driving-license",title:"گواهینامه رانندگی",category:"documents",description:"مشاهده خدمات مرتبط با گواهینامه؛ استعلام نمره منفی از بخش استعلام‌ها در دسترس است."},
  {id:"vehicle-plate",title:"پلاک و تعویض پلاک",category:"documents",description:"معرفی خدمات پلاک خودرو و وضعیت دسترسی آنلاین آن."},
  {id:"technical-inspection",title:"معاینه فنی خودرو",category:"documents",description:"معرفی خدمت معاینه فنی و وضعیت ارائه آن در پنل."},
  {id:"roadside-assistance",title:"امداد خودرو",category:"maintenance",description:"صفحه خدمت و فرم هماهنگی امداد و تعمیر در محل.",guide:"/services/roadside-assistance",destination:"/services/roadside-assistance"},
  {id:"vehicle-transport",title:"حمل خودرو",category:"maintenance",description:"صفحه خدمت حمل خودرو و هماهنگی مبدأ و مقصد.",guide:"/services/tow-truck",destination:"/services/tow-truck"},
  {id:"mobile-mechanic",title:"مکانیک سیار",category:"maintenance",description:"صفحه خدمت تعمیر خودرو در محل.",guide:"/services/mobile-mechanic",destination:"/services/mobile-mechanic"},
  {id:"mobile-carwash",title:"کارواش سیار",category:"maintenance",description:"صفحه درخواست کارواش سیار.",guide:"/services/mobile-carwash",destination:"/services/mobile-carwash"},
  {id:"periodic-service",title:"سرویس دوره‌ای خودرو در محل",category:"maintenance",description:"صفحه درخواست سرویس دوره‌ای خودرو.",guide:"/services/pre-trip-check",destination:"/services/pre-trip-check"},
  {id:"battery",title:"باتری و برق خودرو",category:"maintenance",description:"راهنمای باتری و خدمت تست و تعویض.",guide:"/services/battery-replacement",destination:"/services/battery-replacement"},
  {id:"service-reminders",title:"یادآور سرویس خودرو",category:"maintenance",description:"مدیریت سوابق و یادآورهای سرویس از حساب کاربری.",destination:"/profile"},
  {id:"car-market",title:"خرید و فروش خودرو",category:"trade",description:"تالار آگهی‌ها و اطلاعات ثبت و مدیریت خودرو.",guide:"/car-market",destination:"/car-market"},
  {id:"create-listing",title:"ثبت آگهی خودرو",category:"trade",description:"شروع ثبت آگهی خودرو در تالار خودرو چاره.",guide:"/car-market#publish",destination:"/car-market#publish"},
  {id:"vehicle-inspection",title:"کارشناسی خودرو",category:"trade",description:"ثبت درخواست کارشناسی خودرو در حساب خدمات خودرو چاره."},
  {id:"showrooms",title:"نمایشگاه‌های خودرو",category:"trade",description:"مشاهده نمایشگاه‌های خودرو.",guide:"/car-market#showrooms",destination:"/car-market#showrooms"},
  {id:"car-imports",title:"واردات خودرو",category:"trade",description:"ثبت مشخصات خودروی موردنظر برای بررسی درخواست واردات.",guide:"/imports",destination:"/imports"},
  {id:"parts-store",title:"قطعات و لوازم یدکی",category:"parts",description:"فروشگاه قطعات و لوازم یدکی خودرو چاره.",guide:"/store",destination:"/store"},
  {id:"friday-market",title:"جمعه بازار لوازم یدکی",category:"parts",description:"بازار قطعات و مقایسه قیمت و فروشندگان.",guide:"/friday-market",destination:"/friday-market"},
  {id:"special-parts",title:"واردات قطعات خاص",category:"parts",description:"ثبت مشخصات قطعه برای بررسی امکان تأمین.",guide:"/imports#parts",destination:"/imports#parts"},
  {id:"electronics",title:"دیاگ، GPS و ریمپ",category:"parts",description:"اطلاعات تجهیزات دیاگ، GPS و ریمپ خودرو.",guide:"/automotive-electronics",destination:"/automotive-electronics"},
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
  {title:"صفحه اصلی",href:"/"},{title:"خرید و فروش خودرو",href:"/car-market"},
  {title:"واردات خودرو و قطعات",href:"/imports"},{title:"فروشگاه قطعات",href:"/store"},
  {title:"مجله خودرو",href:"/blog"},{title:"درباره ما",href:"/about"},{title:"تیم ما",href:"/team"},{title:"تماس با ما",href:"/contact"},
  {title:"اپلیکیشن",href:"/app"},{title:"عضویت سفیران",href:"/safir"},
];
export function servicePreviewPath(service: MenuService) { return service.guide ?? `/services/catalog?service=${service.id}`; }
export function serviceUsePath(service: MenuService) { return service.destination ? webLoginPath(service.destination) : `${customerAppUrl}/home?view=service&service=${encodeURIComponent(service.id)}`; }
export function findMenuService(id: string) { return menuServices.find(service=>service.id===id); }
