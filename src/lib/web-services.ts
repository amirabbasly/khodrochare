/** Exact app intents that are implemented by the customer application. */
export function webServicePath(path: string): string | null {
  if (["/", "/app", "/services", "/coverage", "/contact", "/pricing", "/tools"].includes(path)) return "/panel/home";
  const views: Record<string, string> = {
    "/car-market": "hall", "/friday-market": "market", "/store": "market",
    "/vehicle-inquiries": "inquiries", "/vehicle-inquiries/traffic-fines": "fines",
    "/vehicle-inquiries/license-points": "license", "/automotive-electronics": "diagnostic",
    "/assistant": "assistant",
  };
  if (views[path]) return `/panel/home?view=${views[path]}`;
  if (path === "/imports") return "/panel/imports/cars";
  const slug = path.split("/").at(-1) ?? "";
  const services: Record<string, string> = {
    "mobile-mechanic": "roadside", "roadside-assistance": "roadside", "mobile-diagnostics": "roadside",
    "tow-truck": "transport", "flatbed-carrier": "transport", "mobile-carwash": "carwash",
    "jump-start": "roadside", "battery-replacement": "roadside", "flat-tire": "roadside",
    "fuel-delivery": "roadside", "vehicle-access": "roadside",
    "امداد-خودرو": "roadside", "مکانیک-سیار": "roadside", "دیاگ-سیار": "roadside",
    "یدک-کش": "transport", "خودروبر": "transport", "کارواش-سیار": "carwash",
    "باتری": "roadside", "پنچرگیری": "roadside", "سوخت-رسانی": "roadside",
  };
  if (path === "/امداد-خودرو-آنلاین") return "/panel/home";
  if (services[slug]) return `/panel/home?view=service&service=${services[slug]}`;
  if (/^\/[\u0600-\u06ff\u200c-]+(?:\/[\u0600-\u06ff\u200c-]+)?$/.test(path) || /^\/(?:brands|roads)(?:\/[^/]+)?$/.test(path) || /^\/[^/]+\/brands(?:\/[^/]+)?$/.test(path)) return "/panel/home";
  return null;
}
export function webLoginPath(destination: string) { return "/panel?next=" + encodeURIComponent(destination); }

export function webServiceDetails(path: string) {
  const destination = webServicePath(path);
  if (!destination) return null;
  const slug = path.split("/").at(-1) ?? "";
  const special: Record<string, { label: string; guide: string }> = {
    "/car-market": { label: "ورود به تالار خرید و فروش خودرو", guide: "/car-market" },
    "/friday-market": { label: "جست‌وجو و مقایسه قیمت قطعات", guide: "/friday-market" },
    "/store": { label: "جست‌وجوی قطعه و فروشنده", guide: "/store" },
    "/vehicle-inquiries": { label: "ورود به بخش استعلام خودرو", guide: "/vehicle-inquiries" },
    "/vehicle-inquiries/traffic-fines": { label: "شروع استعلام خلافی خودرو", guide: "/vehicle-inquiries" },
    "/vehicle-inquiries/license-points": { label: "شروع استعلام نمره منفی", guide: "/vehicle-inquiries" },
    "/imports": { label: "ثبت درخواست واردات خودرو", guide: "/imports" },
    "/assistant": { label: "گفت‌وگو با چاره‌یار", guide: "/assistant" },
    "/automotive-electronics": { label: "بررسی و سفارش تجهیزات خودرو", guide: "/automotive-electronics" },
  };
  const entry = special[path] ?? (destination.includes("service=carwash") ? { label: "ثبت درخواست کارواش سیار", guide: "/services/mobile-carwash" } : destination.includes("service=transport") ? { label: "ثبت درخواست حمل خودرو", guide: "/services/tow-truck" } : destination.includes("service=roadside") ? { label: "ثبت درخواست امداد و تعمیر در محل", guide: "/services/mobile-mechanic" } : { label: "ورود و انتخاب خدمت خودرو", guide: "/services" });
  return {
    ...entry, destination,
    description: "با حساب خودرو چاره وارد شوید؛ اطلاعات درخواست و وضعیت خدمت را در پنل وب دنبال کنید.",
    related: [{ title: "راهنمای انتخاب خدمت", href: entry.guide }, { title: "هزینه و شرایط خدمات", href: "/pricing" }].filter(link => link.href !== path),
    importParts: slug === "imports" ? webLoginPath("/panel/imports/parts") : null,
  };
}
