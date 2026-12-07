const appOrigin = "https://app.khodrochare.ir";
/** Map only known app destinations, never server-controlled arbitrary URLs. */
export function portalPath(value: string) {
  try {
    const url = new URL(value, appOrigin);
    if (url.origin !== appOrigin || !["/home", "/hall/chat", "/hall/payment", "/payment/return"].includes(url.pathname)) return "/panel/home";
    return "/panel" + url.pathname + url.search;
  } catch { return "/panel/home"; }
}
