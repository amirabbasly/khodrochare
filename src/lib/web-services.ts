/** Map service actions to the public website. Customer-app routes stay on /app. */
const intentRoutes: Record<string, string> = {
  fines: "/vehicle-inquiries/traffic-fines",
  license: "/vehicle-inquiries/license-points",
  tolls: "/vehicle-inquiries/freeway-tolls",
  transport: "/services/tow-truck",
  roadside: "/services/roadside-assistance",
  carwash: "/services/mobile-carwash",
  maintenance: "/services/pre-trip-check",
  inspection: "/services/pre-trip-check",
  hall: "/online/create-listing",
  market: "/store",
  assistant: "/assistant",
  diagnostic: "/automotive-electronics",
  reminder: "/services/catalog?service=service-reminders",
  wallet: "/account/wallet",
  notifications: "/account",
  "vehicle-transport": "/services/tow-truck",
  "periodic-service": "/online/periodic-service",
  "create-listing": "/online/create-listing",
  "car-imports": "/online/car-imports",
  "parts-store": "/store",
  "friday-market": "/friday-market",
  "special-parts": "/online/special-parts",
  electronics: "/automotive-electronics",
  battery: "/services/battery-replacement",
  "third-party-insurance": "/services/catalog?service=third-party-insurance",
  "body-insurance": "/services/catalog?service=body-insurance",
  "roadside-insurance": "/services/catalog?service=roadside-insurance",
};

function resolveIntent(destination: string): string {
  const [pathname, query = ""] = destination.split("?", 2);
  if (pathname.startsWith("/panel/imports/")) return "/imports";
  if (pathname.startsWith("/panel/service/")) {
    const id = pathname.split("/").at(-1) ?? "";
    const mapped = intentRoutes[id];
    if (mapped) return mapped;
    return `/online/${encodeURIComponent(id)}`;
  }
  const view = new URLSearchParams(query).get("view");
  const service = new URLSearchParams(query).get("service");
  if (view === "service" && service) return intentRoutes[service] ?? "/services";
  if (view) return intentRoutes[view] ?? `/services/catalog?service=${encodeURIComponent(view)}`;
  return destination.startsWith("/panel") ? "/services" : destination;
}

export function webServicePath(path: string): string | null {
  if (/^\/services\/[^/]+$/.test(path) || /^\/vehicle-inquiries(?:\/[^/]+)?$/.test(path)) return path;
  if (["/car-market", "/store", "/imports", "/assistant", "/automotive-electronics"].includes(path)) return path;
  if (path === "/") return "/services";
  return null;
}

/** Kept for callers that pass old app intent URLs; returns the equivalent public page. */
export function webLoginPath(destination: string) {
  return resolveIntent(destination);
}

export function webServiceDetails(path: string) {
  const destination = webServicePath(path);
  if (!destination) return null;
  const slug = path.split("/").at(-1) ?? "";
  const entries: Record<string, { label: string; guide: string }> = {
    "traffic-fines": { label: "استعلام خلافی خودرو", guide: "/vehicle-inquiries/traffic-fines" },
    "freeway-tolls": { label: "استعلام عوارض آزادراهی", guide: "/vehicle-inquiries/freeway-tolls" },
    "license-points": { label: "استعلام نمره منفی گواهینامه", guide: "/vehicle-inquiries/license-points" },
    "car-market": { label: "ورود به تالار خرید و فروش خودرو", guide: "/car-market" },
    store: { label: "فروشگاه لوازم یدکی", guide: "/store" },
    imports: { label: "درخواست واردات خودرو", guide: "/imports" },
    assistant: { label: "گفت‌وگو با چاره‌یار", guide: "/assistant" },
  };
  const entry = entries[slug] ?? (slug === "mobile-carwash"
    ? { label: "درخواست کارواش سیار", guide: "/services/mobile-carwash" }
    : slug === "tow-truck" || slug === "flatbed-carrier"
      ? { label: "درخواست حمل خودرو", guide: "/services/tow-truck" }
      : { label: "درخواست امداد و تعمیر در محل", guide: "/services/roadside-assistance" });
  return {
    ...entry,
    destination,
    description: "اطلاعات خدمت را در همین سایت ببینید و درخواست را از صفحهٔ همان خدمت آغاز کنید.",
    related: [{ title: "راهنمای انتخاب خدمت", href: entry.guide }, { title: "هزینه و شرایط خدمات", href: "/pricing" }].filter(link => link.href !== path),
    importParts: slug === "imports" ? "/imports#parts" : null,
  };
}
