import Link from "next/link";

export function AppEntry({ fleet = false }: { fleet?: boolean }) {
  return <div className="mt-5 flex flex-wrap gap-3" dir="rtl">
    <Link href="/app" data-app-entry="customer" className="landing-action-primary">ورود به اپلیکیشن و درخواست آنلاین امداد</Link>
    {fleet && <Link href="/app" data-app-entry="fleet" className="landing-action-secondary">ورود و ثبت‌نام ناوگان سفیران</Link>}
  </div>;
}
