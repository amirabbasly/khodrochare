import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { withProductionServer } from "./lib/production-server.mjs";

/** Local rendering observations, never a substitute for field CWV or a Lighthouse score. */
await withProductionServer(async origin => {
  const browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}) });
  const observations = [];
  try {
    for (const viewport of [{ width: 1366, height: 900 }, { width: 360, height: 800 }]) {
      const context = await browser.newContext({ viewport, serviceWorkers: "block" });
      for (const path of (process.env.SEO_LAB_PATHS?.split(",") ?? ["/", "/blog", "/imports"])) {
        const page = await context.newPage();
        await page.addInitScript(() => {
          window.__seoLab = { lcpMs: 0, cumulativeLayoutShift: 0, longTaskMs: 0 };
          for (const [type, collect] of [
            ["largest-contentful-paint", entry => { window.__seoLab.lcpMs = entry.startTime; window.__seoLab.lcpElement = `${entry.element?.tagName ?? ""}.${entry.element?.className ?? ""}`; window.__seoLab.lcpUrl = entry.url ?? ""; }],
            ["layout-shift", entry => { if (!entry.hadRecentInput) window.__seoLab.cumulativeLayoutShift += entry.value; }],
            ["longtask", entry => { window.__seoLab.longTaskMs += entry.duration; }],
          ]) {
            try { new PerformanceObserver(list => list.getEntries().forEach(collect)).observe({ type, buffered: true }); } catch { /* Unsupported browser entry type. */ }
          }
        });
        await page.goto(origin + path, { waitUntil: "load" });
        await page.waitForTimeout(3000); // Explicit finite observation window, not a field measurement.
        observations.push(await page.evaluate(({ path, viewport }) => {
          const navigation = performance.getEntriesByType("navigation")[0];
          return { path, viewport, ...window.__seoLab, fcpMs: performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? null, documentBytes: navigation?.decodedBodySize ?? null, horizontalOverflow: document.documentElement.scrollWidth > innerWidth + 1 };
        }, { path, viewport }));
        await page.close();
      }
      await context.close();
    }
  } finally { await browser.close(); }
  const report = { timestamp: new Date().toISOString(), methodology: "Local production server; one sample per route and viewport; real headless Chromium; no CPU or network throttling; 3-second observation after load. CLS is summed during this finite observation. LCP can change later. These are neither field Core Web Vitals nor official Google scores. INP is not measured.", observations };
  await mkdir("coverage/seo", { recursive: true });
  await writeFile("coverage/seo/rendering-lab.json", JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
});
