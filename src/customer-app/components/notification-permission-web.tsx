"use client";
import { useEffect, useState } from "react";
/** The backend binds background-push subscriptions to the original customer-app origin. */
export function NotificationPermission() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("khodrochare:enable-notifications", show);
    return () => window.removeEventListener("khodrochare:enable-notifications", show);
  }, []);
  if (!open) return null;
  return <aside className="portal-notifications-note" role="status"><p>اعلان‌های حساب در صندوق اعلان همین پنل قابل مشاهده‌اند. برای دریافت اعلان در پس‌زمینه از اپلیکیشن اصلی استفاده کنید.</p><a href="https://app.khodrochare.ir/" target="_blank" rel="noopener noreferrer">بازکردن اپلیکیشن اصلی</a><button type="button" onClick={() => setOpen(false)}>بستن</button></aside>;
}
