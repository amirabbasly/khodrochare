"use client";

import { useEffect } from "react";

export function ContinuePayment({ target }: { target: string }) {
  useEffect(() => {
    window.location.replace(target);
  }, [target]);

  return (
    <main dir="rtl" className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-2xl font-black">در حال انتقال به درگاه پرداخت</h1>
      <p>لطفاً چند لحظه صبر کنید و این صفحه را نبندید.</p>
      <a className="font-bold underline" href={target}>اگر انتقال انجام نشد، ادامه پرداخت را انتخاب کنید.</a>
    </main>
  );
}
