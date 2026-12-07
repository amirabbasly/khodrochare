/** Exact app intents that are implemented by the customer application. */
export function webServicePath(path: string): string | null {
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
    "امداد-خودرو": "roadside", "مکانیک-سیار": "roadside", "دیاگ-سیار": "roadside",
    "یدک-کش": "transport", "خودروبر": "transport", "کارواش-سیار": "carwash",
  };
  if (path === "/امداد-خودرو-آنلاین") return "/panel/home";
  return services[slug] ? `/panel/home?view=service&service=${services[slug]}` : null;
}
export function webLoginPath(destination: string) { return "/panel?next=" + encodeURIComponent(destination); }
