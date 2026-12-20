"use client";



import { BrandedImage as Image } from "@/components/site/branded-image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/home/home-ui";
import { businessFacts } from "@/content/business";
import { customerBazaarUrl } from "@/content/app-links";

// Show once per document load, including refresh; client navigation does not repeat.
const showAfterMs = 1500;
// If storage is blocked, still avoid repeating the message on client-side navigation.
let seenInThisDocument = false;

/**
 * Small, non-blocking welcome dialog: no full-screen overlay, scroll lock or focus
 * stealing. Display once per document load, after a delay, without interrupting forms.
 */
export function WelcomeModal() {
  const isHome = usePathname() === "/";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (seenInThisDocument) return;
    let timer: number;
    const revealWhenIdle = () => {
      const editing = document.activeElement?.matches("input, textarea, select, [contenteditable='true'], [role='textbox']");
      const anotherDialog = document.querySelector("dialog[open], [role='dialog'][aria-modal='true']");
      if (document.visibilityState !== "visible" || editing || anotherDialog) {
        timer = window.setTimeout(revealWhenIdle, 1000);
        return;
      }
      seenInThisDocument = true;
      setOpen(true);
    };

    timer = window.setTimeout(revealWhenIdle, isHome ? 2000 : showAfterMs);
    return () => window.clearTimeout(timer);
  }, [isHome]);

  const dismiss = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  if (!open) return null;

  if (isHome) return <aside data-testid="welcome-dialog" className="chareh-install-card" dir="rtl" role="dialog" aria-modal="false" aria-labelledby="home-install-title">
    <button type="button" className="chareh-install-close" aria-label="بستن پیام خوش‌آمدگویی" onClick={dismiss}>×</button>
    <div className="chareh-install-heading"><Image src="/images/khodrochare-brand-symbol-dark.webp" alt="" width={48} height={48}/><div><h2 id="home-install-title">خودرو چاره، همیشه همراه شما</h2><p>دسترسی سریع به خدمات خودرو چاره</p></div></div>
    <a className="chareh-install-button" href={customerBazaarUrl} target="_blank" rel="noopener noreferrer" onClick={dismiss}><Image src="/images/social/cafebazaar.svg" alt="بازار" width={26} height={26}/>نصب سوپراپلیکیشن خودرو چاره</a>
    <a className="chareh-install-phone" href="tel:02182801043" onClick={dismiss}><Icon name="phone" size={18}/><bdi>02182801043</bdi></a>
  </aside>;

  return (
    <aside
      data-testid="welcome-dialog"
      className="welcome-modal-card fixed inset-x-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))] z-[150] mx-auto w-auto max-w-[380px] overflow-y-auto overscroll-contain rounded-2xl border border-white/20 bg-[#07152f] text-white shadow-[0_24px_70px_rgba(3,18,36,.45)] sm:bottom-[max(1rem,env(safe-area-inset-bottom,0px))] sm:left-4 sm:right-auto sm:w-[380px]"
      style={{ maxHeight: "calc(100dvh - 7rem)" }}
      dir="rtl"
      role="dialog"
      aria-modal="false"
      aria-labelledby="welcome-title"
      aria-describedby="welcome-description"
    >
      <div className="relative p-4 sm:p-5">
        <button
          type="button"
          onClick={dismiss}
          className="absolute left-2 top-2 flex h-11 w-11 items-center justify-center rounded-full text-2xl text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
          aria-label="بستن پیام خوش‌آمدگویی"
        >
          <span aria-hidden="true">×</span>
        </button>

        <div className="flex items-center gap-3 pl-10">
          <div className="relative h-12 w-14 shrink-0 rounded-xl border border-white/15 bg-white/10">
            <Image src="/images/khodrochare-brand-symbol-dark.webp" alt="" fill sizes="56px" className="object-contain p-1" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-orange-300">به خودرو چاره خوش آمدید</p>
            <h2 id="welcome-title" className="mt-1 text-base font-black leading-7">برای کمک، یک تماس کافی‌ست</h2>
          </div>
        </div>

        <p id="welcome-description" className="mt-3 text-xs leading-7 text-slate-200">
          خودرو چاره خدمات امداد خودرو، یدک‌کش، مکانیک سیار، باتری و کارواش ارائه می‌دهد. برای ارتباط سریع با ما تماس بگیرید.
        </p>

        <div className="mt-4 grid gap-2">
          <a
            href={`tel:${businessFacts.emergencyPhone}`}
            onClick={dismiss}
            className="flex min-h-12 flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-xl bg-brand-orange px-4 py-3 text-sm font-black text-white shadow-orange transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span className="inline-flex items-center gap-2"><Icon name="phone" size={18} /> تماس سریع</span>
            <bdi>{businessFacts.emergencyPhone}</bdi>
          </a>
          <a
            href={customerBazaarUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={dismiss}
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-3 py-3 text-center text-xs font-bold leading-6 text-white transition hover:border-orange-300/60 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
          >
            <Image src="/images/social/cafebazaar.svg" alt="" aria-hidden="true" width={20} height={20} className="shrink-0" />
            نصب اپلیکیشن از بازار
          </a>
        </div>
      </div>
    </aside>
  );
}
