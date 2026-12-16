import type { Metadata } from "next";
import { ContinuePayment } from "./continue-payment";

export const metadata: Metadata = {
  title: "انتقال به درگاه پرداخت | خودرو چاره",
  robots: { index: false, follow: false },
  referrer: "origin",
};

export const dynamic = "force-dynamic";

const hosts = new Set(["payment.zarinpal.com", "sandbox.zarinpal.com"]);
const validGateway = (raw: string) => {
  try {
    const target = new URL(raw);
    return target.protocol === "https:" && !target.username && !target.password && !target.port &&
      hosts.has(target.hostname) && /^\/pg\/StartPay\/[AS][A-Za-z0-9]{35}$/.test(target.pathname) &&
      !target.search && !target.hash ? target.href : null;
  } catch {
    return null;
  }
};

export default async function PaymentRedirectPage({ searchParams }: { searchParams: Promise<{ to?: string | string[] }> }) {
  const params = await searchParams;
  const target = typeof params.to === "string" ? validGateway(params.to) : null;

  if (!target) {
    return <main dir="rtl" className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 className="text-2xl font-black">نشانی پرداخت معتبر نیست</h1>
      <p>برای دریافت لینک معتبر، از پنل خودرو چاره دوباره درخواست پرداخت بسازید.</p>
      <a className="font-bold underline" href="https://khodrochare.ir">بازگشت به خودرو چاره</a>
    </main>;
  }

  return <>
    <meta httpEquiv="refresh" content={`0;url=${target}`} />
    <ContinuePayment target={target} />
  </>;
}
