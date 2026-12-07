import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { CustomerPortal } from "@/customer-app/portal";
import "@/customer-app/globals.css";
import "@/customer-app/interaction.css";
import "@/customer-app/portal.css";

export const metadata: Metadata = {
  title: { absolute: "پنل خدمات آنلاین | خودرو چاره" },
  description: "ورود به حساب و استفاده از خدمات آنلاین خودرو چاره در سایت.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  referrer: "no-referrer",
};
export default function PortalLayout({ children }: { children: ReactNode }) {
  return <div className="customer-portal" id="main-content" dir="rtl"><Suspense fallback={<p className="portal-loading" role="status">در حال آماده‌سازی پنل…</p>}><CustomerPortal>{children}</CustomerPortal></Suspense></div>;
}
