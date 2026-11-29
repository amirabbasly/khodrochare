import { readFile, writeFile, mkdir } from "node:fs/promises";
import { load } from "cheerio";
import { withProductionServer } from "./lib/production-server.mjs";
import { services } from "../src/content/services";
import { roadsideDecisionGuides } from "../src/content/roadside-decision-guides";
const baseline = process.argv[3] ?? "/tmp/semantic-links-before.json";
withProductionServer(async (origin: string) => {
 const rows: {source:string;href:string;anchor:string}[]=[];
 for(const source of [...services.map(s=>`/services/${s.slug}`),...roadsideDecisionGuides.map(g=>g.path)]){
  const response=await fetch(new URL(source,origin));if(response.status!==200)throw Error(`${source}: ${response.status}`);
  const $=load(await response.text());
  $("main a[href^='/']").each((_,el)=>{const href=$(el).attr('href')!;if(!href.startsWith('//'))rows.push({source,href,anchor:$(el).text().replace(/\s+/g,' ').trim()});});
 }
 await mkdir('coverage/seo',{recursive:true});
 if(process.argv[2]==='capture'){await writeFile(baseline,JSON.stringify(rows));console.log(`Captured ${rows.length} main links`);return;}
 const before:typeof rows=JSON.parse(await readFile(baseline,'utf8'));
 const key=(r:typeof rows[number])=>JSON.stringify([r.source,r.href,r.anchor]);
 const oldKeys=new Set(before.map(key)),newKeys=new Set(rows.map(key));
 const added=rows.filter(r=>!oldKeys.has(key(r))),removed=before.filter(r=>!newKeys.has(key(r)));
 const report={scope:'12 service pages and 7 guides; rendered main link elements, not backlink counts',beforeElements:before.length,afterElements:rows.length,added,removed,modifiedSources:[...new Set([...added,...removed].map(r=>r.source))]};
 await writeFile('coverage/seo/semantic-link-changes.json',JSON.stringify(report,null,2));console.log(JSON.stringify({before:before.length,after:rows.length,added:added.length,removed:removed.length,modifiedSources:report.modifiedSources.length}));
}).catch((error:Error)=>{console.error(error);process.exitCode=1});
