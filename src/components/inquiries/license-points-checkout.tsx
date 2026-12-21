"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { SessionProvider, useSessionState } from "@/customer-app/lib/session";

const DrivingScoreInquiry = dynamic(
  () => import("@/customer-app/components/DrivingScoreInquiry").then((module) => module.DrivingScoreInquiry),
  { loading: () => <p className="py-8 text-center" role="status">در حال آماده‌سازی فرم…</p> },
);

export function LicensePointsCheckout() {
  return <SessionProvider><LicensePointsCheckoutContent /></SessionProvider>;
}

function LicensePointsCheckoutContent() {
  const { status, user } = useSessionState();
  return (
    <section className="customer-portal site-traffic-inquiry mx-auto my-5 max-w-4xl rounded-[28px] border border-slate-200 bg-white p-5 shadow-[8px_8px_24px_#dce2e8,-8px_-8px_24px_#fff] sm:p-8" dir="rtl">
      <p className="text-sm font-bold text-blue-700">استعلام با پرداخت امن</p>
      <h1 className="mt-2 text-2xl font-black text-slate-900">اطلاعات گواهینامه را وارد کنید</h1>
      <p className="mt-3 text-sm leading-7 text-slate-600">نتیجه فقط پس از تأیید پرداخت از سرویس رسمی استعلام درخواست می‌شود. برای نگهداری سابقه، با حساب خودرو چاره وارد شوید.</p>
      {status === "checking" ? <p className="mt-5 rounded-2xl bg-slate-50 p-5 text-sm" role="status">در حال بررسی ورود…</p> : status === "authenticated" && user ? (
        <div className="mt-5"><DrivingScoreInquiry onBack={() => {}} defaultMobile={user.phone || ""} defaultNationalCode={user.nationalId || ""} /></div>
      ) : (
        <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <p className="text-sm leading-7 text-slate-700">این استعلام به اطلاعات هویتی دارنده گواهینامه و پرداخت متصل به حساب نیاز دارد.</p>
          <Link className="mt-4 inline-flex min-h-12 items-center justify-center rounded-xl bg-blue-700 px-6 font-bold text-white" href={`/login?next=${encodeURIComponent("/vehicle-inquiries/license-points")}`}>ورود یا ثبت‌نام برای ادامه</Link>
        </div>
      )}
    </section>
  );
}
