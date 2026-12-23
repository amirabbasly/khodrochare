import {load} from 'cheerio';
import {mkdir,writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';

// Local release gate; production canonicals are mapped onto the selected test server.
// Does not crawl account actions, submit forms, or access external sites.
const origin=process.env.TEHRAN_AUDIT_ORIGIN||'http://127.0.0.1:3020';
const output=process.env.TEHRAN_GRAPH_OUTPUT||'coverage/tehran-link-graph.json';
const production='https://khodrochare.ir';
const sitemap=await fetch(new URL('/sitemap.xml',origin),{signal:AbortSignal.timeout(20000)});
if(!sitemap.ok)throw Error(`Sitemap HTTP ${sitemap.status}`);
const xml=load(await sitemap.text(),{xmlMode:true});
const paths=[...new Set(xml('url > loc').map((_,el)=>decodeURIComponent(new URL(xml(el).text()).pathname)).get().filter(p=>p==='/تهران'||p.startsWith('/تهران/')))];
if(paths.length<22)throw Error('Incomplete Tehran sitemap; refusing an empty or partial audit');
const pages=new Map();let cursor=0;
await Promise.all(Array.from({length:4},async()=>{while(cursor<paths.length){const path=paths[cursor++];try{
 const res=await fetch(new URL(path,origin),{redirect:'manual',signal:AbortSignal.timeout(20000)});const $=load(await res.text());
 const links=$('main a[href]').map((_,el)=>{const raw=$(el).attr('href');try{const url=new URL(raw,new URL(path,production));if(url.origin!==production)return null;const target=decodeURIComponent(url.pathname);return {target,fragment:decodeURIComponent(url.hash.slice(1)),text:$(el).text().replace(/\s+/gu,' ').trim()};}catch{return null;}}).get();
 pages.set(path,{status:res.status,links,ids:new Set($('[id]').map((_,el)=>$(el).attr('id')).get())});
 }catch(error){pages.set(path,{status:0,error:String(error),links:[],ids:new Set()});}}}));
const inbound=new Map(paths.map(path=>[path,new Set()]));const errors=[];
for(const [path,page] of pages){if(page.status!==200)errors.push({path,error:`http-${page.status}`});for(const link of page.links){if(inbound.has(link.target)&&link.target!==path)inbound.get(link.target).add(path);if(pages.has(link.target)){if(pages.get(link.target).status!==200)errors.push({path,target:link.target,error:'broken-target'});if(link.fragment&&!pages.get(link.target).ids.has(link.fragment))errors.push({path,target:link.target+'#'+link.fragment,error:'missing-fragment'});}}}
const distance=new Map([['/تهران',0]]);const queue=['/تهران'];for(let i=0;i<queue.length;i++){const path=queue[i];for(const {target} of pages.get(path)?.links||[]){if(pages.has(target)&&!distance.has(target)){distance.set(target,distance.get(path)+1);queue.push(target);}}}
for(const path of paths)if(!distance.has(path))errors.push({path,error:'unreachable-from-tehran-hub'});
const rows=paths.sort().map(path=>({path,inboundPages:inbound.get(path).size,clicksFromHub:distance.get(path)??null}));
const report={scope:'Sitemap-listed Tehran pages and main-content links only; local HTTP/fragment/discovery checks, not Google index or ranking evidence',origin,total:paths.length,errors,pages:rows};
await mkdir(dirname(output),{recursive:true});await writeFile(output,JSON.stringify(report,null,2));console.log(JSON.stringify({total:paths.length,errors,maxClicks:Math.max(...distance.values()),zeroInbound:rows.filter(row=>row.inboundPages===0).map(row=>row.path)},null,2));if(errors.length)process.exitCode=1;
