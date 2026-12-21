import { Suspense } from "react";
import { PaymentReturn } from "@/customer-app/components/PaymentReturn";
import "@/customer-app/portal.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "نتیجه پرداخت | خودرو چاره", robots: { index: false, follow: false }, referrer: "no-referrer" as const };

export default function PaymentReturnPage() {
  return <div className="customer-portal" dir="rtl"><Suspense fallback={<main className="auth-page"><p role="status">در حال بررسی پرداخت…</p></main>}><PaymentReturn /></Suspense></div>;
}
