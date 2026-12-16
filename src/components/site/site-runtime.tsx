"use client";
import { usePathname } from "next/navigation";
import { MobileBottomNav } from "./mobile-bottom-nav";
import { ScrollAnimations } from "./scroll-animations";
import { RouteProgress } from "./route-progress";
import { WelcomeModal } from "./welcome-modal";
import { AnalyticsEvents } from "./analytics-events";
import { Analytics } from "./analytics";

export function SiteRuntime() {
  const path = usePathname();
  if (path === "/panel" || path.startsWith("/panel/")) return null;
  if (path === "/payment/redirect") return <><Analytics /><AnalyticsEvents /></>;
  return <><Analytics /><AnalyticsEvents /><RouteProgress /><ScrollAnimations /><MobileBottomNav /><WelcomeModal /></>;
}
