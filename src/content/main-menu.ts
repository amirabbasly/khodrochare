/** Menu entries use existing destinations; unreleased services enter the related hub. */
import { webLoginPath } from "@/lib/web-services";
export type MainMenuGroup = { label: string; href: string; children?: { label: string; href: string }[] };
export const mainMenu: MainMenuGroup[] = [
  { label: "امداد خودرو", href: "/امداد-خودرو", children: [
    { label: "حمل خودرو", href: "/services/tow-truck" },
    { label: "امداد خودرو در محل", href: "/services/roadside-assistance" },
    { label: "کارواش سیار", href: "/services/mobile-carwash" },
    { label: "سرویس دوره ای خودرو در محل", href: webLoginPath("/panel/home?view=service&service=maintenance") },
    { label: "ثبت درخواست امداد آنلاین", href: webLoginPath("/panel/home?view=service&service=roadside") },
    { label: "کارشناسی خودرو در محل", href: webLoginPath("/panel/home?view=service&service=inspection") },
  ] },
  { label: "تالار خودرو", href: "/car-market", children: [
    { label: "تالار خرید و فروش خودرو", href: "/car-market" },
    { label: "ثبت آگهی", href: webLoginPath("/panel/home?view=hall") },
    { label: "کارشناسی تا فروش تضمینی ۲۴ ساعته", href: "/car-market" },
  ] },
  { label: "بیمه بازار", href: "/app", children: [
    { label: "شرایط عضویت بیمه گذار", href: "/partners" },
    { label: "بازار بیمه", href: "/app" },
    { label: "بیمه رایگان امدادی", href: "/app" },
  ] },
  { label: "جمعه بازار لوازم یدکی", href: "/friday-market", children: [
    { label: "طرح نمایندگی خودرو چاره", href: "/partners" },
    { label: "برق و باتری", href: "/battery" },
    { label: "گیربکس و قطعات اصلی", href: "/friday-market" },
    { label: "بدنه", href: "/friday-market" },
    { label: "تزئین و تیونینگ", href: "/friday-market" },
    { label: "جست‌وجو و مقایسه قیمت قطعات", href: webLoginPath("/panel/home?view=market") },
  ] },
  { label: "دیاگ با هوش مصنوعی", href: "/assistant", children: [
    { label: "گفت‌وگو با چاره‌یار در سایت", href: webLoginPath("/panel/home?view=assistant") },
    { label: "راهنمای دستیار خودرو", href: "/assistant" },
  ] },
  { label: "واردات خودرو", href: "/imports", children: [
    { label: "شریک تجاری اوکیان", href: "/imports" },
    { label: "ثبت درخواست واردات خودرو", href: webLoginPath("/panel/imports/cars") },
    { label: "درخواست واردات قطعات خاص", href: webLoginPath("/panel/imports/parts") },
  ] },
  { label: "استعلام و پرداخت", href: "/vehicle-inquiries", children: [
    { label: "استعلام خلافی خودرو", href: "/vehicle-inquiries/traffic-fines" },
    { label: "استعلام نمره منفی گواهینامه", href: "/vehicle-inquiries/license-points" },
    { label: "راهنمای عوارض آزادراهی", href: "/vehicle-inquiries/freeway-tolls" },
    { label: "شروع استعلام خلافی در سایت", href: webLoginPath("/panel/home?view=fines") },
    { label: "شروع استعلام نمره منفی", href: webLoginPath("/panel/home?view=license") },
  ] },
  { label: "دیاگ، GPS و ریمپ", href: "/automotive-electronics", children: [
    { label: "بررسی و سفارش تجهیزات", href: webLoginPath("/panel/home?view=diagnostic") },
    { label: "راهنمای تجهیزات خودرو", href: "/automotive-electronics" },
  ] },
  { label: "مجله", href: "/blog" },
];
