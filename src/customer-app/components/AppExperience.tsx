"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSessionState } from "@/customer-app/lib/session";

const splashMessage = "یک تماس، یک چاره؛ خودرو چاره";

export function SplashGate({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(true);
  const [minimumElapsed, setMinimumElapsed] = useState(false);
  const [typedMessage, setTypedMessage] = useState("");
  const {status,error,retry,user} = useSessionState();
  const pathname = usePathname(), router = useRouter();
  const authPage = pathname === "/" || pathname === "/panel/register" || pathname === "/panel/login-otp";
  const profileRedirect = status === 'authenticated' && user?.profileComplete === false && pathname === '/panel/hall/chat';
  const redirecting = status === "authenticated" && authPage || status === "anonymous" && (pathname === "/panel/home" || pathname === "/panel/hall/chat" || pathname === '/panel/complete-profile') || profileRedirect;
  const holding = status === "checking" || status === "error" || redirecting;
  const leaving = visible && minimumElapsed && !holding;

  useEffect(() => {
    if (status === "authenticated" && authPage) router.replace(user?.profileComplete === false ? "/panel/complete-profile?next=%2Fhome" : "/panel/home");
    else if (status === "anonymous" && (pathname === "/panel/home" || pathname === "/panel/hall/chat" || pathname === '/panel/complete-profile')) router.replace("/panel");
    else if (profileRedirect) router.replace('/panel/complete-profile?next='+encodeURIComponent('/panel/hall/chat'+window.location.search));
  }, [pathname,status,router,authPage,profileRedirect,user?.profileComplete]);

  useEffect(() => {
    if (!visible || !minimumElapsed || holding) return;
    const timer = window.setTimeout(() => setVisible(false),500);
    return () => window.clearTimeout(timer);
  }, [visible,minimumElapsed,holding]);

  useEffect(() => {
    let character = 0;
    const typingTimer = window.setInterval(() => {
      character += 1;
      setTypedMessage(splashMessage.slice(0, character));
      if (character >= splashMessage.length) window.clearInterval(typingTimer);
    }, 72);
    const minimumTimer = window.setTimeout(() => setMinimumElapsed(true), 2850);

    return () => {
      window.clearInterval(typingTimer);
      window.clearTimeout(minimumTimer);
    };
  }, []);

  return (
    <>
      {!holding && children}
      {(visible || holding) && (
        <div className={`launch-splash${leaving ? " launch-splash--leaving" : ""}`} role="status" aria-label="خودرو چاره در حال آماده‌سازی است" dir="rtl">
          <div className="splash-backdrop-glow splash-backdrop-glow--one" />
          <div className="splash-backdrop-glow splash-backdrop-glow--two" />
          <div className="splash-tire-ring splash-tire-ring--outer" />
          <div className="splash-tire-ring splash-tire-ring--inner" />
          <div className="splash-content">
            <div className="splash-logo-wrap splash-brand-single" aria-label="خودرو چاره">
              <Image
                src="/customer-app/khodrochare-symbol-transparent.webp"
                alt="نشان خودرو چاره"
                width={600}
                height={600}
                sizes="(max-height: 520px) 112px, (max-width: 640px) 150px, 210px"
                priority
                className="splash-brand-symbol"
              />
            </div>
            <div className="splash-details">
            <p className="splash-type-line" aria-live="polite"><span>{typedMessage}</span><i className="splash-cursor" /></p>
            <p className="splash-subtitle">اگر تو راه موندی و عجله داری، سریع تماس بگیر.</p>
            <a className="splash-phone" href="tel:02182801043" dir="ltr" aria-label="تماس با خودرو چاره: ۰۲۱ ۹۱۸۵۵">
              <span className="splash-phone-prefix">۰۲۱</span>
              <span className="splash-phone-dash">-</span>
              <strong className="splash-phone-number">۹۱۸۵۵</strong>
            </a>
            <div className="splash-loader" aria-hidden="true"><span /></div>
            {status === "error" && <div className="splash-session-error"><p role="alert">{error}</p><button type="button" onClick={retry}>تلاش دوباره</button></div>}
            </div>
          </div>
          <span className="splash-footer">همراه مطمئن تو در هر مسیر</span>
        </div>
      )}
    </>
  );
}

export function PwaBootstrap() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/customer-app/sw.js", { scope: "/", updateViaCache: "none" }).catch(() => {
      // PWA installation remains available even if service-worker registration is blocked.
    });
  }, []);

  return null;
}
