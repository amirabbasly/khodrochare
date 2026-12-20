import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";

test("theme is light by default and preserves an explicit dark preference", async () => {
  const layout = await readFile("src/app/layout.tsx", "utf8");
  assert.ok(layout.includes('data-theme="light"'));
  assert.ok(layout.includes('localStorage.getItem("khodrochare-theme")'));
  const header = await readFile("src/components/home/service-mega-menu.tsx", "utf8");
  assert.ok(header.includes("mega-theme-toggle"));
  assert.ok(header.includes('localStorage.setItem("khodrochare-theme"'));
});
test("Vazir is applied site-wide with its local weight assets", async () => {
  const css = await readFile("src/app/globals.css", "utf8");
  assert.ok(css.includes('font-family: "VazirLocal"'));
  assert.ok(css.includes("font-family: var(--font-sans)"));
  for (const asset of ["Vazir-Light.woff2", "Vazir.woff2", "Vazir-Medium.woff2", "Vazir-Bold.woff2"]) {
    assert.ok(existsSync(`public/fonts/${asset}`), `${asset} is present`);
  }
});
test("route skeleton is accessible and never delays server content artificially", async () => {
  const skeleton = await readFile("src/app/loading.tsx", "utf8");
  assert.ok(skeleton.includes('role="status"'));
  assert.ok(skeleton.includes('aria-busy="true"'));
  assert.ok(skeleton.includes('aria-hidden="true"'));
  assert.ok(!skeleton.includes("setTimeout"));
});
test("hero is a static branded composition with one priority image and a reduced-motion rule", async () => {
  const hero = await readFile("src/components/home/hero-carousel.tsx", "utf8");
  assert.equal((hero.match(/\bpriority\b/g) ?? []).length, 1);
  assert.ok(hero.includes('aria-label="برای هر مسیر، یک چاره"'));
  assert.ok(hero.includes('href="#service-discovery"'));
  assert.ok(hero.includes('src="/images/khodrochare-hero-background.png"'));
  assert.ok(hero.includes('src="/images/khodrochare-mechanic-hero.png"'));
  assert.ok(!hero.includes("setInterval") && !hero.includes("document.hidden"));
  assert.ok(!hero.includes("تضمین ۱۰۰٪ تعهدات اعلام‌شده و صدور فاکتور در تمامی خدمات"));
  const css = await readFile("src/app/globals.css", "utf8");
  assert.ok(css.includes(".home-landing .hero-copy,"));
  assert.ok(css.includes(".home-landing .hero-primary-cta,"));
});
