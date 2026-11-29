import { load } from "cheerio";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { onlineRequestGuides } from "../src/content/online-request-guides";
import { absoluteUrl } from "../src/seo/metadata";
import { withProductionServer } from "./lib/production-server.mjs";

// Default tests the actual production build; an origin argument checks a deployed release.
const target = process.argv[2];
const agents = {
 browser: "Mozilla/5.0 Chrome/131.0 Safari/537.36",
 inspection: "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Google-InspectionTool/1.0;)",
 googlebot: "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
};
async function check(origin: string) {
 const rows: object[] = [];
 const failures: string[] = [];
 if (!target) {
  const manifest = JSON.parse(await readFile('.next/prerender-manifest.json','utf8'));
  for(const guide of onlineRequestGuides) if(!manifest.routes[guide.path]) failures.push(`Not prerendered: ${guide.path}`);
 }
 for(const guide of onlineRequestGuides) for(const [agent,userAgent] of Object.entries(agents)) {
  try {
   const res = await fetch(new URL(guide.path, origin), { redirect: 'manual', headers: { 'User-Agent': userAgent, 'Cache-Control': 'no-cache' }, signal: AbortSignal.timeout(30000) });
   const $ = load(await res.text());
   const robots = $("meta[name='robots'],meta[name='googlebot']").map((_,el)=>$(el).attr('content')).get().join(';') + ';' + (res.headers.get('x-robots-tag') ?? '');
   const canonicals = $("link[rel='canonical']").map((_,el)=>$(el).attr('href')).get();
   const h1 = $('h1').first().text().trim();
   const ok = res.status === 200 && !/noindex|\bnone\b/i.test(robots) && canonicals.length === 1 && canonicals[0] === absoluteUrl(guide.path) && h1 === guide.title;
   rows.push({ path: guide.path, agent, status:res.status,robots,canonicals,h1,ok });
   if(!ok) failures.push(`${agent}: wrong response for ${guide.path}`);
  } catch(error) { failures.push(`${agent} ${guide.path}: ${String(error)}`); }
 }
 // Keep real 404s excluded; never fix a missing page by indexing its error output.
 const missing = await fetch(new URL('/guides/release-check-intentionally-missing',origin),{signal:AbortSignal.timeout(30000)});
 const missingHTML = load(await missing.text());
 if(missing.status!==404 || !/noindex/i.test(missingHTML("meta[name='robots']").attr('content') ?? '')) failures.push('Missing URL must remain 404 and noindex');
 const sitemap = await fetch(new URL('/sitemap.xml',origin),{signal:AbortSignal.timeout(30000)});
 const xml = load(await sitemap.text(),{xmlMode:true});
 const urls=xml('loc').map((_,el)=>xml(el).text()).get();
 if(sitemap.status!==200)failures.push(`Sitemap: ${sitemap.status}`);
 for(const guide of onlineRequestGuides)if(urls.filter(url=>url===absoluteUrl(guide.path)).length!==1)failures.push(`Sitemap entry incorrect: ${guide.path}`);
 const report={origin,mode:target?'deployed HTTP (not authenticated Googlebot or GSC)':'local production',rows,failures};
 await mkdir('coverage/seo',{recursive:true});
 await writeFile('coverage/seo/guide-release.json',JSON.stringify(report,null,2));
 console.log(JSON.stringify(report,null,2));
 if(failures.length)throw Error(`Guide release rejected: ${failures.length} failure(s)`);
}
(target ? check(target) : withProductionServer(check)).catch(error=>{console.error(error);process.exitCode=1;});
