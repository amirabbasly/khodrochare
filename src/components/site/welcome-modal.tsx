"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BrandedImage as Image } from "@/components/site/branded-image";
import { Icon } from "@/components/home/home-ui";

// Show once per document load, including refresh; client navigation does not repeat.
const showAfterMs = 1500;
let seenInThisDocument = false;

/** A small, non-blocking welcome card with useful routes instead of a call prompt. */
export function WelcomeModal() {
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

    timer = window.setTimeout(revealWhenIdle, showAfterMs);
    return () => window.clearTimeout(timer);
  }, []);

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
          <div className="welcome-modal-logo relative h-12 w-14 shrink-0 rounded-xl">
            <Image unbranded src="/images/khodrochare-brand-symbol-dark.webp" alt="" fill sizes="56px" className="object-contain p-1" />
          </div>
          <div className="min-w-0">
            <p className="welcome-modal-eyebrow text-[10px] font-bold">خدمات خودرویی خودرو چاره</p>
            <h2 id="welcome-title" className="mt-1 text-base font-black leading-7">همراه شما در مسیر خودرو</h2>
          </div>
        </div>

        <p id="welcome-description" className="welcome-modal-description mt-3 text-xs leading-7">
          امداد و تعمیر در محل، قطعات و خدمات نگهداری را از دسته‌بندی‌های خودرو چاره پیدا کنید.
        </p>

        <div className="mt-4 grid gap-2">
          <Link href="/services/catalog" onClick={dismiss} className="welcome-modal-primary">
            <Icon name="grid" size={18} /> مشاهده همه خدمات
          </Link>
          <Link href="/about" onClick={dismiss} className="welcome-modal-secondary">
            آشنایی با خودرو چاره <Icon name="arrowLeft" size={16} />
          </Link>
        </div>
      </div>
    </aside>
  );
}
