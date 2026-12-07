import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("home statistics match the latest owner figures and hero note is removed", () => {
  const stats = readFileSync("src/components/home/hero-stats.tsx", "utf8");
  assert.ok(stats.includes("value: 50000"));
  assert.ok(stats.includes("value: 1000"));
  assert.ok(stats.includes("value: 4.8"));
  for (const page of ["app", "safir"]) {
    const code = readFileSync(`src/app/${page}/page.tsx`, "utf8");
    assert.ok(!code.includes("بر اساس اعلام مجموعه؛ آمار زنده نیست"));
    assert.ok(code.includes('className="super-app-hero"'));
    assert.ok(code.includes("showGeneralFaq={false}"));
  }
});

test("about and team remain available in the upper important-pages navigation", () => {
  const header = readFileSync("src/components/home/service-mega-menu.tsx", "utf8");
  const pages = readFileSync("src/content/service-menu.ts", "utf8");
  for (const route of ["about", "team"]) assert.ok(pages.includes(`href:"/${route}"`));
  assert.ok(header.includes('aria-label="\u0635\u0641\u062d\u0627\u062a \u0645\u0647\u0645"'));

});
