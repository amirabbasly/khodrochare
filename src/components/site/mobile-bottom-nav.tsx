"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/home/home-ui";

const destinations = [
  { href: "/services/catalog", label: "خدمات", icon: "grid" },
  { href: "/blog", label: "مجله", icon: "article" },
  { href: "/app", label: "اپلیکیشن", icon: "download", primary: true },
  { href: "/car-market", label: "بازار خودرو", icon: "car" },
  { href: "/", label: "خانه", icon: "home" },
] as const;

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="mobile-bottom-nav" aria-label="ناوبری سریع خودرو چاره" dir="rtl">
      {destinations.map((item) => {
        const current = pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`));
        const primary = "primary" in item && item.primary;
        return (
          <Link
            key={item.href}
            href={item.href}
            prefetch={false}
            aria-current={current ? "page" : undefined}
            aria-label={primary ? "مشاهده اپلیکیشن خودرو چاره" : item.label}
            className={primary ? "mobile-bottom-nav-primary" : undefined}
          >
            <span className="mobile-nav-icon" aria-hidden="true"><Icon name={item.icon} size={22} /></span>
            <span className="mobile-nav-label">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
