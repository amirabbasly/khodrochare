"use client";

import { Suspense } from "react";
import { LoginScreen } from "@/customer-app/components/AuthScreens";
import { SessionProvider } from "@/customer-app/lib/session";
import Link from "next/link";
import "@/customer-app/globals.css";
import "@/customer-app/interaction.css";
import "@/customer-app/portal.css";
import "./website-login.css";

export default function WebsiteLoginPage() {
  return <div className="customer-portal website-auth-shell" dir="rtl"><Link className="website-auth-close" href="/" aria-label="بازگشت به سایت">×</Link><SessionProvider><Suspense fallback={<p role="status">در حال آماده‌سازی ورود…</p>}><LoginScreen /></Suspense></SessionProvider></div>;
}
