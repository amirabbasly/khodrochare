"use client";

import { Suspense } from "react";
import { LoginScreen } from "@/customer-app/components/AuthScreens";
import { SessionProvider } from "@/customer-app/lib/session";
import "@/customer-app/globals.css";
import "@/customer-app/interaction.css";
import "@/customer-app/portal.css";

export default function WebsiteLoginPage() {
  return <div className="customer-portal" dir="rtl"><SessionProvider><Suspense fallback={<p role="status">در حال آماده‌سازی ورود…</p>}><LoginScreen /></Suspense></SessionProvider></div>;
}
