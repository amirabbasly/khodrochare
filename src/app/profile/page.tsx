"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SessionProvider, useSessionState } from "@/customer-app/lib/session";
import { clearSession } from "@/customer-app/lib/api";
import "@/customer-app/globals.css";
import "@/customer-app/interaction.css";
import "@/customer-app/portal.css";

function ProfileContent() {
  const router = useRouter();
  const { status, user } = useSessionState();
  useEffect(() => { if (status === "anonymous") router.replace("/login?next=%2Fprofile"); }, [status, router]);
  if (status !== "authenticated" || !user) return <main className="site-container py-16" dir="rtl" role="status">در حال بررسی حساب کاربری…</main>;
  return <main className="site-container py-12" dir="rtl"><section className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 md:p-10"><p className="text-sm font-bold text-brand-orange">حساب خودرو چاره</p><h1 className="mt-2 text-3xl font-black text-ink">پروفایل من</h1><dl className="mt-8 grid gap-4 rounded-2xl bg-slate-50 p-5 text-sm"><div><dt className="text-slate-500">نام</dt><dd className="mt-1 font-bold">{user.fullName || "تکمیل نشده"}</dd></div><div><dt className="text-slate-500">شماره همراه</dt><dd className="mt-1 font-bold" dir="ltr">{user.phone}</dd></div></dl><div className="mt-6 flex flex-wrap gap-3"><Link className="rounded-xl bg-brand-orange px-5 py-3 font-bold text-white" href="/services">مشاهده خدمات</Link><button className="rounded-xl border border-slate-300 px-5 py-3 font-bold" onClick={() => { clearSession(); router.replace("/"); }}>خروج از حساب</button></div></section></main>;
}

export default function WebsiteProfilePage() {
  return <div className="customer-portal"><SessionProvider><ProfileContent /></SessionProvider></div>;
}
