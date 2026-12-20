import Link from "next/link";
import { BrandedImage as Image } from "@/components/site/branded-image";
import { Icon } from "./home-ui";

export function HeroCarousel() {
  return (
    <section id="top" className="premium-hero relative isolate overflow-hidden" aria-label="معرفی خودرو چاره">
      <div className="hero-background-layer absolute inset-0 -z-20" aria-hidden="true">
        <Image
          unbranded
          src="/images/khodrochare-hero-background.png"
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="hero-background-image"
        />
      </div>
      <div className="hero-background-wash absolute inset-0 -z-10" aria-hidden="true" />

      <div className="hero-container site-container relative" dir="ltr">
        <div className="hero-copy" dir="rtl">
          <p className="hero-eyebrow">
            <span className="hero-eyebrow-rule" aria-hidden="true" />
            همراه مطمئن خودروها؛ از شهر تا جاده
          </p>
          <h1 className="hero-title" aria-label="برای هر مسیر، یک چاره">
            <span>برای هر مسیر،</span>{" "}
            <strong>یک چاره</strong>
          </h1>
          <p className="hero-description">
            از امداد و تعمیر در محل تا قطعات و نگهداری، خدمات خودرویی را با خودرو چاره آسان‌تر پیگیری کنید.
          </p>
          <Link href="#service-discovery" className="hero-primary-cta">
            <span>مشاهده خدمات خودرو چاره</span>
            <Icon name="arrowLeft" size={19} />
          </Link>
        </div>

        <div className="hero-mechanic-wrap" dir="ltr">
          <Image
            unbranded
            src="/images/khodrochare-mechanic-hero.png"
            alt="متخصص خودرو چاره آماده همراهی شما در مسیر"
            fill
            loading="eager"
            sizes="(min-width: 1200px) 470px, (min-width: 768px) 42vw, 280px"
            className="mechanic-hero-image"
          />
          <Image
            src="/images/khodrochare-brand-symbol-dark.webp"
            alt=""
            aria-hidden="true"
            width={40}
            height={40}
            className="mechanic-chest-mark"
          />
        </div>
      </div>
    </section>
  );
}
