"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import type { FormEvent } from "react";
import { getSession } from "@/customer-app/lib/api";
import { IranPlate } from "@/customer-app/components/IranPlate";

type FormState = { mobile: string; nationalCode: string; plateNumber: string; variant: "SUMMARY" | "DETAIL" };
type InquiryResult = { id: string; amountToman: number; paymentStatus: string; queryStatus: string; result: { success?: boolean; amountUnit?: string; data?: Record<string, unknown> } | null };
const empty: FormState = { mobile: "", nationalCode: "", plateNumber: "", variant: "SUMMARY" };
const draftKey = "khodrochare:traffic-fines:draft:v1";
const tokenKey = (id: string) => `khodrochare:guest-inquiry:${id}`;
const api = "/api/customer/api/v1";

function digits(value: string) { return value.replace(/[۰-۹٠-٩]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩".indexOf(digit) % 10)); }
function randomAccessToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}
function toPlateWidget(value: string) {
  const match = value.match(/^ایران\s*(\d{2})\s*[–-]\s*(\d{3,4})\s*(\S+)\s*(\d{2})$/);
  return match ? `${match[4]} ${match[3]} ${match[2]} - ${match[1]}` : "";
}
function fromPlateWidget(value: string) {
  const match = value.match(/^(\d{2})\s+([آ-ی])\s+(\d{3})\s+-\s+(\d{2})$/);
  return match ? `ایران ${match[4]} – ${match[3]} ${match[2]} ${match[1]}` : "";
}

export function TrafficFinesCheckout() {
  const [form, setForm] = useState<FormState>(empty);
  const [showAuthOffer, setShowAuthOffer] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<InquiryResult | null>(null);

  useEffect(() => {
    try { const saved = sessionStorage.getItem(draftKey); if (saved) setForm({ ...empty, ...JSON.parse(saved) }); } catch { /* ignore invalid local draft */ }
  }, []);

  const readOrder = useCallback(async (orderId: string) => {
    const token = sessionStorage.getItem(tokenKey(orderId));
    if (!token) { setMessage("برای دیدن وضعیت این سفارش، همان مرورگر و همان نشست پرداخت را باز کنید؛ دسترسی مهمان زمان‌دار و خصوصی است."); return; }
    const headers = { "X-Guest-Access-Token": token };
    const response = await fetch(`${api}/guest/vehicles/violations/orders/${orderId}`, { headers, cache: "no-store" });
    const order = await response.json();
    if (!response.ok) throw new Error(order.error || "دریافت وضعیت پرداخت انجام نشد.");
    if (order.paymentStatus !== "VERIFIED") { setMessage(order.paymentStatus === "CANCELLED" ? "پرداخت لغو شد؛ هیچ استعلامی به سرویس‌دهنده ارسال نشده است." : "تأیید بانکی هنوز نهایی نشده است. کمی بعد وضعیت را دوباره بررسی کنید."); return; }
    if (order.queryStatus !== "READY") {
      setBusy(true);
      const queried = await fetch(`${api}/guest/vehicles/violations/orders/${orderId}/result`, { method: "POST", headers: { ...headers, "Content-Type": "application/json" }, body: "{}", cache: "no-store" });
      const payload = await queried.json();
      if (!queried.ok) throw new Error(payload.error || "استعلام انجام نشد.");
      setResult(payload);
      setMessage(payload.paymentStatus === "REFUND_REQUIRED" ? "پرداخت تأیید شد اما سرویس استعلام پاسخ نداد. پیگیری بازپرداخت با پشتیبانی لازم است." : "نتیجه استعلام آماده شد.");
      setBusy(false);
      return;
    }
    setResult(order); setMessage("نتیجه استعلام آماده شد.");
  }, []);

  useEffect(() => {
    const orderId = new URLSearchParams(window.location.search).get("guest_checkout");
    if (!orderId) return;
    void readOrder(orderId).catch((error: unknown) => setMessage(error instanceof Error ? error.message : "دریافت نتیجه انجام نشد."));
  }, [readOrder]);

  function openAuthOffer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setMessage("");
    const draft = { ...form, mobile: digits(form.mobile), nationalCode: digits(form.nationalCode) };
    setForm(draft); sessionStorage.setItem(draftKey, JSON.stringify(draft)); setShowAuthOffer(true);
  }

  async function continueAsGuest() {
    setBusy(true); setMessage("");
    try {
      const accessToken = randomAccessToken();
      const idempotencyKey = crypto.randomUUID();
      const response = await fetch(`${api}/guest/vehicles/violations/checkout`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, mobile: digits(form.mobile), nationalCode: digits(form.nationalCode), idempotencyKey, accessToken }), cache: "no-store" });
      const checkout = await response.json();
      if (!response.ok) throw new Error(checkout.error || "ساخت پرداخت انجام نشد.");
      sessionStorage.setItem(tokenKey(checkout.orderId), accessToken); sessionStorage.removeItem(draftKey); setShowAuthOffer(false);
      const session = getSession();
      if (session?.user.role === "CUSTOMER") await fetch(`${api}/guest/vehicles/violations/orders/${checkout.orderId}/claim`, { method: "POST", headers: { Authorization: `Bearer ${session.token}`, "X-Guest-Access-Token": accessToken }, cache: "no-store" });
      if (!checkout.url) throw new Error("نشانی امن درگاه دریافت نشد.");
      window.location.assign(checkout.url);
    } catch (error) { setMessage(error instanceof Error ? error.message : "درخواست پرداخت انجام نشد."); setBusy(false); }
  }

  return <section className="customer-portal site-traffic-inquiry mx-auto my-5 grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(300px,.95fr)]" dir="rtl" aria-labelledby="traffic-fines-form-title">
    <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[8px_8px_24px_#dce2e8,-8px_-8px_24px_#fff] sm:p-8">
      <p className="text-sm font-bold text-blue-700">استعلام با پرداخت امن</p><h1 id="traffic-fines-form-title" className="mt-2 text-2xl font-black text-slate-900">اطلاعات خودرو را وارد کنید</h1>
      <form className="mt-6 grid gap-4" onSubmit={openAuthOffer}>
        <label className="grid gap-2 text-sm font-bold">شماره همراه مالک<input className="min-h-12 rounded-xl border border-slate-300 bg-slate-50 px-4" inputMode="tel" autoComplete="tel" dir="ltr" required pattern="09[0-9۰-۹]{9}" maxLength={11} value={form.mobile} onChange={e => setForm({ ...form, mobile: e.target.value })} /></label>
        <label className="grid gap-2 text-sm font-bold">کد ملی مالک<input className="min-h-12 rounded-xl border border-slate-300 bg-slate-50 px-4" inputMode="numeric" autoComplete="off" dir="ltr" required pattern="[0-9۰-۹]{10}" maxLength={10} value={form.nationalCode} onChange={e => setForm({ ...form, nationalCode: e.target.value })} /></label>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4"><IranPlate value={toPlateWidget(form.plateNumber)} onChange={value => setForm(current => ({ ...current, plateNumber: fromPlateWidget(value) }))} /></div>
        <fieldset className="grid gap-2"><legend className="mb-2 text-sm font-bold">نوع استعلام</legend>{(["SUMMARY", "DETAIL"] as const).map(variant => <label key={variant} className={`flex min-h-12 cursor-pointer items-center justify-between rounded-xl border px-4 ${form.variant === variant ? "border-blue-600 bg-blue-50" : "border-slate-200"}`}><span>{variant === "SUMMARY" ? "خلاصه خلافی" : "جزئیات خلافی"}<small className="mr-2 text-slate-500">{variant === "SUMMARY" ? "۳۹٬۰۰۰" : "۴۹٬۰۰۰"} تومان</small></span><input type="radio" name="variant" checked={form.variant === variant} onChange={() => setForm({ ...form, variant })} /></label>)}</fieldset>
        <button className="min-h-12 rounded-xl bg-blue-700 px-5 font-black text-white disabled:opacity-60" disabled={busy}>{busy ? "در حال پردازش…" : "ادامه و پرداخت"}</button>
      </form>
      {message && <p className="mt-4 rounded-xl bg-slate-100 p-4 text-sm leading-7" role="status">{message}</p>}
      {result?.result?.data && <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-5"><h3 className="font-black">نتیجه استعلام</h3><pre className="mt-3 max-h-80 overflow-auto whitespace-pre-wrap break-words text-xs">{JSON.stringify(result.result.data, null, 2)}</pre></div>}
    </div>
    <aside className="h-fit rounded-[28px] border border-slate-200 bg-slate-50 p-6 leading-8"><h2 className="text-xl font-black">پیش از پرداخت</h2><ul className="mt-3 list-inside list-disc text-sm text-slate-700"><li>اطلاعات درخواست به سرویس استعلام ارسال نمی‌شود تا پرداخت از سمت درگاه تأیید شود.</li><li>اطلاعات مالک را فقط با اجازه او وارد کنید.</li><li>سفارش مهمان با توکن تصادفی و ۲۴ ساعت اعتبار در همان مرورگر قابل پیگیری است.</li><li>ورود به حساب، نگهداری سوابق استعلام را برای دفعات بعد آسان می‌کند.</li></ul><Link className="mt-4 inline-flex font-bold text-blue-700 underline" href="/privacy">حریم خصوصی و نگهداری اطلاعات</Link></aside>
    {showAuthOffer && <div className="fixed inset-0 z-[100] grid place-items-center bg-slate-950/55 p-4" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setShowAuthOffer(false); }}><section role="dialog" aria-modal="true" aria-labelledby="guest-auth-title" className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"><h2 id="guest-auth-title" className="text-xl font-black">ذخیره سوابق استعلام</h2><p className="mt-3 text-sm leading-7 text-slate-600">با ورود یا ثبت‌نام، می‌توانید سوابق استعلام‌های پرداخت‌شده را در حساب خود نگه دارید. ادامه بدون ورود هم در دسترس است.</p><div className="mt-5 grid gap-3"><Link className="grid min-h-12 place-items-center rounded-xl border border-blue-700 font-bold text-blue-700" href={`/login?next=${encodeURIComponent("/vehicle-inquiries/traffic-fines")}`}>ورود یا ثبت‌نام برای نگهداری سوابق</Link><button className="min-h-12 rounded-xl bg-blue-700 font-bold text-white disabled:opacity-60" disabled={busy} onClick={continueAsGuest}>{busy ? "در حال اتصال به درگاه…" : "ادامه استعلام بدون ورود"}</button><button className="min-h-11 rounded-xl bg-slate-100 font-bold text-slate-700" onClick={() => setShowAuthOffer(false)}>لغو</button></div></section></div>}
  </section>;
}
