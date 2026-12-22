import {load} from 'cheerio';
import {mkdir,writeFile} from 'node:fs/promises';
const origin=process.env.TEHRAN_AUDIT_ORIGIN||'http://127.0.0.1:3020';
const output=process.env.TEHRAN_AUDIT_OUTPUT||'coverage/tehran-sitemap-audit.json';
const production='https://khodrochare.ir';
const sitemapResponse=await fetch(new URL('/sitemap.xml',origin));
if(!sitemapResponse.ok)throw Error('Sitemap HTTP '+sitemapResponse.status);
const xml=load(await sitemapResponse.text(),{xmlMode:true});
const paths=[...new Set(xml('url > loc').map((_,el)=>decodeURIComponent(new URL(xml(el).text()).pathname)).get().filter(p=>p==='/تهران'||p.startsWith('/تهران/')))];
const rows=[];let next=0;
async function worker(){while(next<paths.length){const path=paths[next++];try{
 const response=await fetch(new URL(path,origin),{redirect:'manual',signal:AbortSignal.timeout(20000)});const $=load(await response.text());
 const schemas=[];const errors=[];$('script[type="application/ld+json"]').each((_,el)=>{try{schemas.push(JSON.parse($(el).text()));}catch{errors.push('invalid-json-ld');}});
 const title=$('title').first().text().trim(),canonical=$('link[rel="canonical"]').attr('href')||'',robots=$('meta[name="robots"]').map((_,el)=>$(el).attr('content')).get().join(',')+','+(response.headers.get('x-robots-tag')||'');
 const links=[...new Set($('main a[href]').map((_,el)=>{try{const u=new URL($(el).attr('href'),production+encodeURI(path));return u.origin===production?decodeURIComponent(u.pathname):'';}catch{return '';}}).get().filter(p=>p==='/تهران'||p.startsWith('/تهران/')))];
 const h1=$('main h1').map((_,el)=>$(el).text().trim()).get();const images=$('main img').map((_,el)=>({src:$(el).attr('src'),alt:$(el).attr('alt')})).get();
 $('main script,main style,main nav,main [data-tehran-actions]').remove();
 const text=$('main').text().replace(/\s+/gu,' ').trim();
 if(response.status!==200)errors.push('http-'+response.status);if(h1.length!==1)errors.push('h1-count');if(!title)errors.push('missing-title');if(canonical!==new URL(path,production).href)errors.push('canonical-mismatch');if(/noindex/i.test(robots))errors.push('noindex-in-sitemap');
 rows.push({path,status:response.status,title,description:$('meta[name="description"]').attr('content')||'',canonical,h1,wordsExcludingNavAndActionBlocks:text?text.split(/\s+/u).length:0,images,links,schemaTypes:schemas.flatMap(s=>s['@type']||[]),errors});
 }catch(error){rows.push({path,status:0,errors:[String(error)],links:[]});}}}
await Promise.all(Array.from({length:4},worker));rows.sort((a,b)=>a.path.localeCompare(b.path,'fa'));
const duplicates=field=>{const groups=new Map();for(const r of rows){const value=r[field];if(value)groups.set(value,[...(groups.get(value)||[]),r.path]);}return [...groups].filter(([,p])=>p.length>1).map(([value,paths])=>({value,paths}));};
const errors=rows.flatMap(r=>r.errors.map(error=>({path:r.path,error})));
const unlistedTargets=[...new Set(rows.flatMap(r=>r.links).filter(p=>!paths.includes(p)))];
const report={scope:'Local production build, sitemap-listed Tehran URLs only; not Google index, field performance or complete domain crawl',origin,total:rows.length,errors,duplicateTitles:duplicates('title'),duplicateDescriptions:duplicates('description'),unlistedTehranTargets:unlistedTargets,pages:rows};
await mkdir(new URL('.',new URL(output,'file://'+process.cwd()+'/')),{recursive:true});await writeFile(output,JSON.stringify(report,null,2));
console.log(JSON.stringify({total:rows.length,errors,duplicateTitles:report.duplicateTitles.length,duplicateDescriptions:report.duplicateDescriptions.length,unlistedTehranTargets:unlistedTargets},null,2));
if(errors.length)process.exitCode=1;
