"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { webLoginPath, webServicePath } from "@/lib/web-services";

export function WebServiceEntry() {
  const pathname = decodeURIComponent(usePathname());
  const destination = webServicePath(pathname);
  if (!destination) return null;
  return <aside className="web-service-entry" aria-label="شروع خدمت در سایت" dir="rtl"><p><strong>همین‌جا از خدمات آنلاین استفاده کنید</strong><span>با حساب خودرو چاره وارد شوید؛ بدون نیاز به نصب اپلیکیشن.</span></p><Link href={webLoginPath(destination)} prefetch={false}>ورود و شروع خدمت ←</Link></aside>;
}
