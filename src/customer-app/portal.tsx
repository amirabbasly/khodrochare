"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { SessionProvider, useSessionState } from "./lib/session";
import { CustomerProfileListener, safeReturnPath } from "./lib/customer-auth";
import { PendingFeatureProvider } from "./components/PendingFeature";

function AccountGate({ children }: { children: ReactNode }) {
  const { status, error, retry } = useSessionState();
  const path = usePathname(), query = useSearchParams(), router = useRouter();
  const protectedRoute = path.startsWith("/panel/service/") || path === "/panel/home" || path === "/panel/complete-profile" || path === "/panel/hall/chat" || path === "/panel/hall/showrooms/mine" || path === "/panel/hall/showrooms/join" || path.startsWith("/panel/imports/");
  const redirecting = protectedRoute && status === "anonymous";
  useEffect(() => {
    if (redirecting) router.replace("/panel?next=" + encodeURIComponent(safeReturnPath(path + (query.size ? "?" + query.toString() : ""))));
  }, [redirecting, path, query, router]);
  if (protectedRoute && (status === "checking" || redirecting)) return <p className="portal-loading" role="status">در حال بررسی ورود…</p>;
  if (protectedRoute && status === "error") return <section className="portal-connection-error"><h1>ارتباط با حساب برقرار نشد</h1><p role="alert">{error}</p><button onClick={retry} className="primary-button">تلاش دوباره</button><Link href="/">بازگشت به سایت</Link></section>;
  return children;
}
export function CustomerPortal({ children }: { children: ReactNode }) {
  return <><nav className="portal-web-nav" aria-label="ناوبری پنل وب"><Link href="/">← بازگشت به سایت</Link><Link href="/panel/home">پنل خدمات آنلاین</Link><a href="tel:02182801043" dir="ltr">02182801043</a></nav><SessionProvider><PendingFeatureProvider><CustomerProfileListener /><AccountGate>{children}</AccountGate></PendingFeatureProvider></SessionProvider></>;
}
