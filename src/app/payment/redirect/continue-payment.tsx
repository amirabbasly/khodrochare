"use client";

import { useEffect } from "react";

export function ContinuePayment({ target }: { target: string }) {
  useEffect(() => {
    window.location.replace(target);
  }, [target]);

  return (
    <main dir="rtl" aria-busy="true" className="payment-redirect-screen">
      <span className="payment-redirect-spinner" role="status" aria-label="در حال انتقال به درگاه پرداخت" />
      <h1>در حال انتقال به درگاه پرداخت</h1>
      <p>لطفاً چند لحظه صبر کنید؛ در حال اتصال امن به درگاه هستیم.</p>
      <a href={target}>اگر انتقال انجام نشد، برای ادامه پرداخت اینجا بزنید.</a>
    </main>
  );
}
