"use client";




import { BrandedImage as Image } from "@/components/site/branded-image";
import { useEffect, useState } from "react";
import { ButtonLink, Icon } from "./home-ui";

const slides = [
  {
    image: "/images/company/roadside.webp",
    alt: "تصویر مفهومی ناوگان امداد خودرو چاره در محدوده شمال",
    eyebrow: "سوپر اپلیکیشن جامع خدمات خودرویی",
    title: "هزار مشکل، یک چاره؛ خودرو چاره",
    desc: "از واردات تا تعمیر و فروش خودرو؛ خدمات خودرویی را در یک مسیر هماهنگ دنبال کنید.",
    cta: "ثبت درخواست خدمت",
    href: "/services/roadside-assistance",
    icon: "truck",
    objectPosition: "48% center",
  },
  {
    image: "/images/company/carwash.webp",
    alt: "کارواش سیار خودرو چاره",
    eyebrow: "واردات خودرو و قطعات خاص",
    title: "از واردات تا تعمیر و فروش خودرو",
    desc: "با ۲۵ سال سابقهٔ واردات و ۱۵ سال سابقهٔ خدمات خودرویی، برای تأمین خودرو و قطعه تا تعمیر و نگهداری همراه شما هستیم.",
    cta: "مشاهدهٔ واردات",
    href: "/imports",
    icon: "car",
    objectPosition: "58% center",
  },
  {
    image: "/images/company/mechanic.webp",
    alt: "مکانیک سیار خودرو چاره",
    eyebrow: "امداد، تعمیر و خدمات خودرویی",
    title: "خدمات خودرو را یکجا پیگیری کنید",
    desc: "از امداد خودرو و کارواش سیار تا استعلام، قطعات و خریدوفروش؛ خدمت موردنیازتان را از مسیر خودرو چاره دنبال کنید.",
    cta: "مشاهدهٔ خدمات",
    href: "/services",
    icon: "engine",
    objectPosition: "60% center",
  },
] as const;

export function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActive((current) => (current + 1) % slides.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="top" className="premium-hero relative isolate overflow-hidden" aria-roledescription="carousel" aria-label="معرفی خدمات خودرو چاره">
      <div className="hero-background-layer absolute inset-0 -z-20"><Image src="/images/khodrochare-hero-background.png" alt="" fill priority fetchPriority="high" sizes="100vw" className="hero-background-image" /></div>
      <div className="hero-background-wash absolute inset-0 -z-10" />
      <div className="site-container relative min-h-[680px] pb-8 pt-7 sm:min-h-[740px] lg:min-h-[690px] lg:pb-12 lg:pt-8">
        <div className="grid min-h-[620px] items-center gap-0 md:min-h-[650px] md:grid-cols-[minmax(0,1fr)_minmax(0,.95fr)]" dir="ltr">
          <div key={`hero-copy-${active}`} className="hero-slide-copy order-1 min-w-0 px-2 pt-3 text-center sm:px-0 md:text-right lg:justify-self-start" dir="rtl">
            <span className="hero-eyebrow inline-flex min-h-9 items-center gap-2 rounded-full border px-4 text-xs font-bold"><Icon name={slides[active].icon} size={16} />{slides[active].eyebrow}</span>
            <h1 className="hero-title mt-4 text-3xl font-black leading-[1.45] sm:text-4xl md:text-5xl">{slides[active].title}</h1>
            <p className="hero-description mx-auto mt-3 max-w-lg text-sm leading-7 md:mx-0 md:text-base">{slides[active].desc}</p>
            <p className="hero-guarantee mx-auto mt-3 max-w-xl text-xs leading-6 md:mx-0 md:text-sm"><strong>ارائهٔ گارانتی، تضمین ۱۰۰٪ تعهدات اعلام‌شده و صدور فاکتور در تمامی خدمات</strong></p>
            <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
              <ButtonLink href={slides[active].href}><Icon name="user" size={17} /> {slides[active].cta}</ButtonLink>
              <a href="tel:02182801043" className="hero-call-button inline-flex min-h-11 items-center gap-3 rounded-xl border px-5 text-sm font-extrabold" dir="ltr">02182801043 <Icon name="phone" size={17} /></a>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <ButtonLink href="/app" variant="light" className="hero-app-button"><Icon name="download" size={17} /> نصب اپلیکیشن</ButtonLink>
              <span className="hero-license inline-flex items-center gap-2 text-xs font-black"><Image src="/images/quality-guarantee.svg" alt="نشان دارای مجوز یکتا اتحادیه کشوری" width={38} height={44} className="h-10 w-9" /> دارای مجوز یکتا اتحادیه کشوری</span>
            </div>
            <div className="hero-scene-controls mt-5 flex flex-wrap justify-center gap-2 md:justify-start" aria-label="انتخاب نمای خدمات">
              {slides.map((slide, index) => <button type="button" key={slide.image} aria-pressed={active === index} onClick={() => setActive(index)} className={`hero-scene-button ${active === index ? "is-active" : ""}`}><Icon name={slide.icon} size={16} /><span>{["امداد و حمل", "کارواش سیار", "مکانیک و برق"][index]}</span></button>)}
            </div>
          </div>
          <div className="hero-mechanic-wrap order-2 relative mx-auto mt-[-8px] h-[340px] w-[227px] sm:h-[420px] sm:w-[280px] md:mt-0 md:h-[560px] md:w-[373px] lg:h-[600px] lg:w-[400px]" dir="ltr">
            <Image src="/images/khodrochare-mechanic-hero.png" alt="مکانیک خودرو چاره با لباس کار و آچار" fill priority sizes="(min-width:1024px) 400px,(min-width:768px) 373px,280px" className="mechanic-hero-image object-contain" />
            <Image src="/images/khodrochare-brand-wordmark-dark.webp" alt="" aria-hidden="true" width={72} height={25} className="mechanic-chest-mark" />
          </div>
        </div>
      </div>
    </section>
  );
}
