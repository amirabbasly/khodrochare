"use client";
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {useRouter,useSearchParams} from 'next/navigation';
import {api,errorMessage} from '@/customer-app/lib/api';
type Checkout={violationOrderId?:string;storeOrderId?:string;purpose?:string;reservationRefundedToWallet?:boolean;id:string;status:string;mode:string;amountToman:number;refId:string|null};
export function PaymentReturn(){
  const router=useRouter(),checkoutId=useSearchParams().get("checkout");
  const[data,setData]=useState<Checkout|null>(null),[error,setError]=useState(''),[busy,setBusy]=useState(false);
  useEffect(()=>{const id=new URLSearchParams(window.location.search).get('checkout');if(!id)return;const controller=new AbortController();api<Checkout>(`/payments/checkouts/${encodeURIComponent(id)}`,{signal:controller.signal}).then(setData).catch(e=>{if(!controller.signal.aborted)setError(errorMessage(e));});return()=>controller.abort();},[]);
  async function verify(){if(!data||busy)return;setBusy(true);setError('');try{setData(await api<Checkout>(`/payments/checkouts/${data.id}/verify`,{method:'POST',body:{}}));}catch(e){setError(errorMessage(e));}finally{setBusy(false);}}
  const success=data?.status==='VERIFIED';
  const violationHref=data?.purpose==='VIOLATION'&&data.violationOrderId?'/panel/home?view='+encodeURIComponent(new URLSearchParams(location.search).get('view')==='license'?'license':'fines')+'&violationOrder='+encodeURIComponent(data.violationOrderId):null;
  const storeHref=data?.purpose==='STORE'?'/panel/home?view=store-orders':null;
  const returnHref=violationHref||storeHref;
  useEffect(()=>{if(success&&data?.mode==='live'&&returnHref)router.replace(returnHref);},[success,data?.mode,returnHref,router]);
  return <main className="auth-page" dir="rtl"><section className="auth-card"><h1>نتیجه پرداخت زرین‌پال</h1>{error&&<p className="form-error" role="alert">{error}</p>}{!checkoutId&&<p role="alert">شناسه پرداخت وجود ندارد.</p>}{checkoutId&&!data&&!error&&<p>در حال بررسی نتیجه پرداخت…</p>}{data&&<><p role="status">{success?data.purpose==='VIOLATION'&&data.mode==='live'?'هزینه استعلام پرداخت شد؛ در حال دریافت اطلاعات خلافی…':data.purpose==='STORE'&&data.mode==='live'?'پرداخت سفارش فروشگاه تأیید شد؛ سفارش در پنل ثبت شده است.':data.purpose==='STORE'&&data.mode==='sandbox'?'پرداخت آزمایشی بود؛ وجه واقعی دریافت نشد و سفارش آماده ارسال نیست.':data.purpose==='RESERVATION'?data.reservationRefundedToWallet?'وجه رزرو به کیف پول شما بازگردانده شد؛ این درخواست قابل اعزام نبود.':'پرداخت رزرو تأیید شد و درخواست برای اعزام ثبت شد. مبلغ توافقی نهایی پس از انجام مراحل تعیین می‌شود.':data.mode==='sandbox'?'پرداخت آزمایشی موفق بود؛ وجه واقعی دریافت نشده است.':'پرداخت با موفقیت تأیید شد.':data.status==='CANCELLED'?'پرداخت لغو شد.':['DUPLICATE_PAYMENT','REFUND_REQUIRED'].includes(data.status)?'این پرداخت نیاز به پیگیری پشتیبانی دارد.':'تأیید پرداخت هنوز دریافت نشده است.'}</p><p>مبلغ: {data.amountToman.toLocaleString('fa-IR')} تومان</p>{data.refId&&<p>کد پیگیری: {data.refId}</p>}{!success&&!['DUPLICATE_PAYMENT','REFUND_REQUIRED'].includes(data.status)&&<button className="primary-button" disabled={busy} onClick={verify}>{busy?'در حال بررسی…':'بررسی دوباره پرداخت'}</button>}</>}<Link className="primary-button" href={returnHref||"/panel/home"}>{violationHref?"بازگشت به استعلام خلافی":storeHref?"مشاهده سفارش‌های فروشگاه":"بازگشت به اپلیکیشن"}</Link></section></main>;
}
