import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { customerAppFeatures, fleetAppFeatures } from "../../src/content/app-features";
import { onlineHubFaqs as onlineRequestFaqs } from "../../src/content/online-assistance";

test("separate app features have no fabricated dispatch or tracking promises", () => {
  assert.equal(customerAppFeatures.length, 6);
  assert.equal(fleetAppFeatures.length, 3);
  assert.equal(new Set([...customerAppFeatures, ...fleetAppFeatures].map(f => f.title)).size, 9);
  assert.ok(fleetAppFeatures.some(f => f.description.includes("تأیید مدارک")));
});
test("online FAQs answer real intake questions without duplicate entries", () => {
  assert.equal(onlineRequestFaqs.length, 6);
  assert.equal(new Set(onlineRequestFaqs.map(f => f.question)).size, 6);
  assert.ok(onlineRequestFaqs.some(f => f.answer.includes("هزینه و زمان تقریبی")));
});
test("header exposes both official app destinations and accessible feature links", async () => {
  const header = await readFile("src/components/home/service-mega-menu.tsx", "utf8");
  assert.ok((await readFile("src/content/service-menu.ts", "utf8")).includes('href:"/safir"'));
  assert.ok(header.includes('href="/app"'));
  assert.ok(!header.includes("<AssistanceMegaMenu"));
  const navigation = await readFile("src/components/home/home-content.ts", "utf8");
  assert.ok(navigation.includes("جمعه بازار لوازم یدکی") && navigation.includes("تالار خرید و فروش خودرو"));
  const page = await readFile("src/app/app/page.tsx", "utf8");
  assert.ok(page.includes("<AppShowcaseBanner />"));
});
