"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { coverageNetworkAverage, coverageNetworkNote, mapRegions, mapServices, normalizeCitySearch, type MapCity } from "@/content/coverage-explorer";

export function CoverageExplorer({ cities, children, lightMap = false }: { cities: MapCity[]; children: ReactNode; lightMap?: boolean }) {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = section.current;
    const map = root?.querySelector(".coverage-map-geography");
    if (!root || !map || !("IntersectionObserver" in window)) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let entered = false;
    const update = () => {
      root.dataset.cityMotion = media.matches ? "off" : entered ? "on" : "waiting";
    };
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      entered = true;
      root.querySelectorAll(".coverage-city-list button, .coverage-map-pin").forEach(el => el.setAttribute("data-city-revealed", "true"));
      update();
      observer.disconnect();
    }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });
    update();
    observer.observe(map);
    media.addEventListener("change", update);
    return () => { observer.disconnect(); media.removeEventListener("change", update); };
  }, []);
  const [selected, setSelected] = useState("تهران");
  const [search, setSearch] = useState("");
  const city = cities.find(item => item.slug === selected)!;
  const visible = cities.filter(item => normalizeCitySearch(`${item.name} ${item.province}`).includes(normalizeCitySearch(search)));
  const choose = (slug: string) => { setSelected(slug); };
  return <section ref={section} id="coverage" className="coverage-explorer section-shell" aria-labelledby="coverage-explorer-title" dir="rtl" data-testid="coverage-explorer">
    <div className="coverage-explorer-top">
      <div className="coverage-controls">
        <p className="coverage-eyebrow">مناطق تحت پوشش · خدمات امدادی</p>
        <h2 id="coverage-explorer-title">امداد خودرو تهران، کرج و شمال</h2>
        <p className="coverage-intro">شبکه خودرو چاره در تهران، کرج، گیلان، مازندران و گلستان فعال است. برای مشاهده خدمات، محدوده‌ها و روش ثبت درخواست آنلاین، صفحه شهر خود را انتخاب کنید.</p>
    <div className="coverage-inline-summary" aria-labelledby="coverage-selection-title">
      <div className="coverage-selected-heading"><div><p className="coverage-eyebrow">شهر انتخاب‌شده · {city.province}</p><h3 id="coverage-selection-title">امداد خودرو {city.name}</h3></div><Link prefetch={false} href={`/${city.slug}`} className="coverage-city-page">خدمات و محدوده‌های {city.name} ←</Link></div>
      <p className="coverage-stats coverage-inline-stats"><span className="coverage-mean-label">میانگین در هر شهر:</span>{coverageNetworkAverage.map(item => <span key={item.label}><strong>{item.value.toLocaleString("fa-IR")}</strong> {item.label}</span>)}</p>

      <h3 className="coverage-services-title sr-only">خدمت مناسب را مستقیم انتخاب کنید</h3>
      <div className="coverage-selected-services">{mapServices.map(service => <Link prefetch={false} key={service.href} href={`/${city.slug}/${service.local}`} aria-label={`${service.shortTitle} ${city.name}`}><strong>{service.shortTitle}</strong></Link>)}</div>
      <details className="coverage-map-notes"><summary>جزئیات آمار و شرایط هماهنگی</summary><div className="coverage-service-descriptions">{mapServices.map(service => <p key={service.href}><strong>{service.title.replace("تهران و کرج", city.name)}:</strong> {service.description}</p>)}</div><p className="coverage-average-note">{coverageNetworkNote}</p><p className="coverage-dispatch-note">محدوده‌ها و زمان اعزام را پیش از خدمت بررسی کنید. موجودی قطعه، پذیرش تعمیرگاه و واردات قطعات خاص از مسیر هماهنگی مجموعه پیگیری می‌شوند؛ نشانی شعبه یا موجودی زنده در این نقشه نمایش داده نمی‌شود.</p></details>
    </div>
        <label htmlFor="coverage-city-search" className="coverage-search-label">جست‌وجوی شهر یا استان</label>
        <div className="coverage-search"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="10" cy="10" r="6" /><path d="m15 15 5 5" /></svg><input id="coverage-city-search" type="search" value={search} onChange={event => setSearch(event.target.value.slice(0, 80))} placeholder="مثلاً رشت، کرج یا مازندران" autoComplete="off" maxLength={80} aria-controls="coverage-city-list" /></div>
        <p className="coverage-result-count" role="status">{visible.length.toLocaleString("fa-IR")} شهر در فهرست · انتخاب فعلی: {city.name}</p>
        <div id="coverage-city-list" className="coverage-city-list" role="group" aria-label="انتخاب شهر تحت پوشش">
          {cities.map((item, index) => <button style={{ animationDelay: `${(index % 4) * 110}ms` }} key={item.slug} type="button" hidden={!visible.includes(item)} aria-pressed={selected === item.slug} onClick={() => choose(item.slug)}><span>{item.name}</span><small>{item.province}</small><span aria-hidden="true">←</span></button>)}
          {visible.length === 0 && <p className="coverage-empty">شهری پیدا نشد. نام شهر یا استان را تغییر دهید؛ فقط محدوده‌های معرفی‌شده در این فهرست قرار دارند.</p>}
        </div>
        {search && <button type="button" className="coverage-clear" onClick={() => setSearch("")}>نمایش همه شهرها</button>}
        <Link prefetch={false} href="/coverage" className="coverage-all-link">مشاهده نقشه کامل محدوده پوشش ←</Link>
      </div>
      <div className="coverage-map-column">
        <div className="coverage-map-board" aria-label="نقشه انتخاب استان‌های تحت پوشش">
          <div className="coverage-map-geography">
          {/* Static local SVG keeps the map independent of tile servers, GPS, tokens and third-party requests. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={lightMap ? "/images/coverage-iran-provinces-light.svg" : "/images/coverage-iran-provinces.svg"} alt="نقشه ایران؛ تهران، البرز، گیلان، مازندران و گلستان با رنگ متمایز" width="654" height="593" loading="lazy" />
          <svg className="coverage-map-leaders" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{mapRegions.map(region => <g key={region.name}><line x1={region.x} y1={region.y} x2={region.labelX} y2={region.labelY} className={city.province === region.name ? "is-selected" : ""} /><circle cx={region.x} cy={region.y} r="0.8" /></g>)}</svg>
          {mapRegions.map((region, index) => <button key={region.name} type="button" className="coverage-map-pin" style={{ left: `${region.labelX}%`, top: `${region.labelY}%`, animationDelay: `${index * 140}ms` }} aria-label={`انتخاب استان ${region.name}`} aria-pressed={city.province === region.name} onClick={() => { setSearch(""); choose(region.city); }}><span className="coverage-pin-dot" aria-hidden="true" /><span>{region.name === "البرز" ? "کرج / البرز" : region.name}</span></button>)}
          </div>
          <span className="coverage-map-caption">نشان‌ها محدوده استان‌اند؛ نه موقعیت زنده امدادگر یا نشانی شعبه</span>
        </div>
        <div className="coverage-map-legend"><span><i />محدوده معرفی‌شده</span><span><i />سایر استان‌ها</span></div>
      </div>
    </div>
    <details className="coverage-seo-directory"><summary>همه خدمات، مناطق، برندها و راهنماهای هماهنگی <span aria-hidden="true">＋</span></summary><div className="coverage-directory-content">{children}</div></details>
  </section>;
}
