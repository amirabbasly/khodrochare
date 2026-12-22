import Image from 'next/image';
import Link from 'next/link';
import {ReferenceArrowLeft} from './reference-arrow';
import './safir-banner.css';
export function SafirBanner(){
 return <section className="chareh-safir-banner" dir="rtl" aria-labelledby="safir-banner-title"><div className="chareh-safir-art"><picture><source media="(max-width:560px)" srcSet="/images/home-vector/safir-tow-mobile.webp"/><Image src="/images/home-vector/safir-tow.webp" alt="تصویرسازی مکانیک خودرو چاره در نیسان یدک‌کش آبی یک‌رنگ، در حال دست تکان دادن" width={1400} height={900} sizes="100vw"/></picture></div><div className="chareh-safir-copy"><span>همراه مسیر خودرو چاره</span><h2 id="safir-banner-title">سفیر هستید؟</h2><p>نصب اپلیکیشن سفیران خودرو چاره</p><Link href="/safir">ورود به صفحه سفیران <ReferenceArrowLeft/></Link></div></section>;
}
