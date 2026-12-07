import test from "node:test";
import assert from "node:assert/strict";
import {existsSync,readFileSync} from "node:fs";
import {nonindexablePaths,indexablePaths} from "../../scripts/lib/route-inventory";
import {navLinks} from "../../src/components/home/home-content";
test("owner-confirmed market services are indexable and use the service introduction",()=>{
 assert.ok(!navLinks.some(item=>(item.href as string)==="/امداد-خودرو"));
 for(const path of ["/friday-market","/car-market","/imports"]){
  assert.ok(!nonindexablePaths.includes(path));assert.ok(indexablePaths.includes(path));
  assert.ok(readFileSync(`src/app${path}/page.tsx`,"utf8").includes("CompanyServicePage"));
 }
 const placeholder=readFileSync("src/components/site/market-placeholder.tsx","utf8");assert.ok(placeholder.includes("ثبت آگهی یا انجام معامله در این صفحه فعال نیست"));
});
test("mobile dock has three destinations with custom image assets, active state and safe-area clearance",()=>{
 const dock=readFileSync("src/components/site/mobile-bottom-nav.tsx","utf8");
 assert.ok(!dock.includes('href:"/friday-market"') && !dock.includes('href:"/car-market"'));
 for(const name of ["imports","partners"])assert.ok(existsSync(`public/images/navigation/${name}.webp`));
 assert.ok(dock.includes("aria-current=")&&dock.includes("prefetch={false}"));assert.ok(!dock.includes("<Icon")&&!dock.includes("<svg"));
 assert.ok(readFileSync("src/components/site/site-runtime.tsx","utf8").includes("<MobileBottomNav />"));
 const css=readFileSync("src/app/globals.css","utf8");assert.ok(css.includes("env(safe-area-inset-bottom,0px)")&&css.includes(".floating-support { bottom:calc(100px"));
});
