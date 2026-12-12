"use client";




import { BrandedImage as Image } from "@/components/site/branded-image";
import { useEffect, useState } from "react";
import { HeroStats } from "./hero-stats";
import { HeroAtmosphere } from "./hero-atmosphere";
import { TowTruckStage } from "./home-illustrations";
import { ButtonLink, Icon } from "./home-ui";

const slides = [
  {
    image: "/images/company/roadside.webp",
    alt: "تصویر مفهومی ناوگان امداد خودرو چاره در محدوده شمال",
    eyebrow: "سوپر اپلیکیشن جامع خدمات خودرویی",
    title: "هزار مشکل، یک چاره؛ خودرو چاره",
    desc: "از واردات تا تعمیر و فروش خودرو؛ خدمات خودرویی را در یک مسیر هماهنگ دنبال کنید.",
    cta: "ثبت درخواست خدمت",
    href: "/panel",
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
  const [paused, setPaused] = useState(false);
  // Only slides that have actually been shown are mounted, so the first paint downloads
  // one hero image instead of three (large LCP/bandwidth win on mobile connections).
  const [loadedSlides, setLoadedSlides] = useState(1);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || paused) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActive((current) => {
        const next = (current + 1) % slides.length;
        setLoadedSlides((count) => Math.max(count, next + 1));
        return next;
      });
    }, 3000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section id="top" className="premium-hero relative isolate overflow-hidden bg-[#07152f] text-white" aria-roledescription="carousel" aria-label="معرفی خدمات خودرو چاره" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false); }}>
      <div className="hero-image-layer absolute inset-0 -z-20">
        {slides.slice(0, loadedSlides).map((slide, index) => (
          <Image
            key={slide.image}
            src={slide.image}
            alt={index === active ? slide.alt : ""}
            fill
            priority={index === 0}
            fetchPriority={index === 0 ? "high" : "low"}
            quality={index === 0 ? 78 : 65}
            sizes="100vw"
            style={{ objectPosition: slide.objectPosition }}
            className={`object-cover transition-[opacity,transform] duration-[1800ms] ease-[cubic-bezier(.22,.61,.36,1)] ${index === 0 ? "brightness-[.78] saturate-[.9]" : "brightness-[.46] saturate-[.78] contrast-[1.08]"} ${index === active ? "scale-100 opacity-100" : "scale-[1.075] opacity-0"}`}
          />
        ))}
      </div>
      <div className="hero-shade absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_45%,rgba(16,76,126,.14),transparent_34%),linear-gradient(90deg,rgba(4,15,29,.2)_0%,rgba(4,15,29,.3)_42%,rgba(4,15,29,.94)_76%,#061426_100%)] max-lg:bg-[linear-gradient(180deg,rgba(4,15,29,.28)_0%,rgba(4,15,29,.76)_43%,#061426_82%)]" />

      <HeroAtmosphere />
      <div className="site-container relative min-h-[620px] pb-10 pt-8 sm:min-h-[660px] lg:min-h-[720px] lg:pb-32 lg:pt-10">
        <div className="grid items-start gap-8 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.15fr)]" dir="ltr">
          <div className="order-2 flex items-start justify-center md:order-none md:justify-start" dir="rtl"><TechnicianMapCard /></div>
          <div key={`hero-copy-${active}`} className="hero-slide-copy order-1 min-w-0 md:order-none max-w-full px-2 pt-4 text-right sm:max-w-xl sm:px-0 lg:justify-self-end lg:pt-0" dir="rtl">
            <span className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-white/35 bg-black/20 px-3 text-xs font-bold"><Icon name={slides[active].icon} size={16} /> {slides[active].eyebrow}</span>
            <h1 className="mt-5 max-w-[16ch] text-3xl font-black leading-[1.5] text-white sm:text-4xl md:text-5xl">{slides[active].title}</h1>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-200 md:text-base">{slides[active].desc}</p>
            <p className="mt-3 max-w-xl text-sm leading-7 text-amber-200 md:text-base"><strong>ارائهٔ گارانتی، تضمین ۱۰۰٪ تعهدات اعلام‌شده و صدور فاکتور در تمامی خدمات</strong></p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={slides[active].href}><Icon name="user" size={17} /> {slides[active].cta}</ButtonLink>
              <a href="tel:02182801043" className="inline-flex min-h-11 items-center gap-3 rounded-lg border border-white/50 bg-black/20 px-5 text-sm font-extrabold" dir="ltr">02182801043 <Icon name="phone" size={17} /></a>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <ButtonLink href="/app" variant="outline"><Icon name="download" size={17} /> نصب اپلیکیشن</ButtonLink>
              <span className="inline-flex items-center gap-2 text-xs font-black text-amber-300"><Image src="/images/quality-guarantee.svg" alt="نشان دارای مجوز یکتا اتحادیه کشوری" width={38} height={44} className="h-10 w-9 drop-shadow-[0_4px_10px_rgba(245,158,11,.45)]" /> دارای مجوز یکتا اتحادیه کشوری</span>
            </div>

            <HeroStats />
          </div>
        </div>

        <div className="hero-scene-controls mt-6 flex flex-wrap justify-end gap-2" aria-label="انتخاب نمای خدمات">
          {slides.map((slide, index) => <button type="button" key={slide.image} aria-pressed={active === index} onClick={() => { setLoadedSlides(count => Math.max(count, index + 1)); setActive(index); }} className={`hero-scene-button ${active === index ? "is-active" : ""}`}>
            <Icon name={slide.icon} size={16} /><span>{["امداد و حمل", "کارواش سیار", "مکانیک و برق"][index]}</span><span className="scene-indicator" aria-hidden="true" />
          </button>)}
        </div>
      </div>
    </section>
  );
}

function TechnicianMapCard() {
  return (
    <div className="hero-dispatch-card mt-2 w-full max-w-[410px] overflow-hidden rounded-2xl border border-white/60 bg-white/80 text-ink shadow-2xl backdrop-blur-xl">
      <div className="flex flex-wrap items-center gap-3 px-4 py-4 xl:px-5">
        <div className="relative h-14 w-14 overflow-hidden rounded-xl bg-slate-900 xl:h-16 xl:w-16"><Image src="/images/technician.webp" alt="تصویر انتخاب تجهیز متناسب" fill sizes="64px" className="object-cover object-[18%_28%]" /></div>
        <div><p className="text-xs font-bold text-slate-500 xl:text-sm">هماهنگی با اپراتور</p><p className="text-sm font-black xl:text-lg">انتخاب تجهیز متناسب</p><p className="mt-1 text-sm font-black text-amber-500 xl:text-base">یک تماس، یک چاره</p></div>
      </div>
      <TowTruckStage compact />
      <div className="flex items-center justify-between gap-3 px-4 py-3 text-xs xl:text-sm"><span>اعزام پس از تأیید</span><strong className="text-emerald-600">کمتر از ۱۰ دقیقه</strong></div>
    </div>
  );
}
