import { Icon } from "./home-ui";
import { HeroTypewriter } from "./hero-typewriter";
import Image from "next/image";
import Link from "next/link";
import "./vector-landing.css";
import "./akam-source-alignment.css";
import "./home-light-theme.css";
import { ServiceSelector } from "./service-selector";

export function VectorHero() {
 return <section className="chareh-hero" aria-labelledby="chareh-hero-title" dir="rtl"><Image className="chareh-hero-background" src="/images/home-vector/hero-bg.webp" alt="" fill priority sizes="100vw"/><div className="chareh-hero-inner"><div className="chareh-hero-copy chareh-hero-entrance"><p className="chareh-eyebrow">سوپراپلیکیشن خدمات خودرو چاره</p><h1 id="chareh-hero-title"><HeroTypewriter /></h1><p className="chareh-hero-description">از امداد و تعمیر در محل تا خدمات روزمره خودرو؛<br/>خودرو چاره در کنار شماست.</p><div className="chareh-hero-actions"><Link href="/app" className="chareh-primary">سوپر اپلیکیشن خودرو چاره <span aria-hidden="true">←</span></Link><a className="chareh-hero-phone" href="tel:02182801043"><Icon name="phone" size={18}/><b dir="ltr">02182801043</b></a></div></div><div className="chareh-specialist"><Image src="/images/home-vector/chareh-specialist-cutout.webp" alt="تصویر اختصاصی امدادگر خودرو چاره با آچار و روپوش سرمه‌ای" width={420} height={520} priority sizes="(min-width: 900px) 420px, 270px"/></div></div><div className="chareh-curve"/></section>;
}
export function VectorServices() { return <ServiceSelector />; }
