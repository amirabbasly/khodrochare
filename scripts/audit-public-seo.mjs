import {load} from 'cheerio';
import {mkdir,writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';

const origin=process.env.SEO_AUDIT_ORIGIN||'http://127.0.0.1:3020';
const output=process.env.SEO_AUDIT_OUTPUT||'coverage/public-seo-audit.json';
const production='https://khodrochare.ir';
const sitemap=await fetch(new URL('/sitemap.xml',origin),{signal:AbortSignal.timeout(20000)});
if(!sitemap.ok)throw Error(`Sitemap HTTP ${sitemap.status}`);
const xml=load(await sitemap.text(),{xmlMode:true});
const paths=[...new Set(xml('url > loc').map((_,el)=>decodeURIComponent(new URL(xml(el).text()).pathname)).get())];
if(!paths.length)throw Error('Empty sitemap');
const pages=new Map();let cursor=0;
await Promise.all(Array.from({length:4},async()=>{while(cursor<paths.length){const path=paths[cursor++];const errors=[];try{
 const response=await fetch(new URL(path,origin),{redirect:'manual',signal:AbortSignal.timeout(20000)});const $=load(await response.text());
 if(response.status!==200)errors.push(`http-${response.status}`);
 const title=$('title').text().trim(),description=$('meta[name="description"]').attr('content')?.trim();
 if(!title)errors.push('missing-title');if(!description)errors.push('missing-description');
 if($('main h1').length!==1)errors.push('h1-count');
 if($('main').parents('[hidden]').length)errors.push('main-content-in-hidden-container');
 const canonical=$('link[rel="canonical"]');let canonicalUrl='';try{canonicalUrl=new URL(canonical.attr('href')).href;}catch{}if(canonical.length!==1||canonicalUrl!==new URL(path,production).href)errors.push('canonical-mismatch');
 if(/noindex/i.test(($('meta[name="robots"]').attr('content')||'')+','+(response.headers.get('x-robots-tag')||'')))errors.push('noindex-in-sitemap');
 const ids=$('[id]').map((_,el)=>$(el).attr('id')).get();
 const links=$('main a[href]').map((_,el)=>{try{const u=new URL($(el).attr('href'),new URL(path,production));return u.origin===production?{path:decodeURIComponent(u.pathname),hash:decodeURIComponent(u.hash.slice(1))}:null;}catch{return null;}}).get();
 const schemas=[];$('script[type="application/ld+json"]').each((_,el)=>{try{schemas.push(JSON.parse($(el).text()));}catch{errors.push('invalid-json-ld');}});
 const image=$('meta[property="og:image"]').attr('content');if(!image)errors.push('missing-og-image');
 const twitterImage=$('meta[name="twitter:image"]').attr('content');if(!twitterImage)errors.push('missing-twitter-image');
 if($('main img').toArray().some(el=>$(el).attr('alt')===undefined))errors.push('image-missing-alt-attribute');
 pages.set(path,{path,title,description,canonical:canonical.attr('href'),ids,links,image,twitterImage,errors,schemas});
 }catch(error){pages.set(path,{path,errors:[String(error)],links:[],ids:[],schemas:[]});}}}));
const errors=[];for(const [path,page]of pages){for(const error of page.errors)errors.push({path,error});for(const link of page.links){if(link.hash&&pages.has(link.path)&&!pages.get(link.path).ids.includes(link.hash))errors.push({path,error:'missing-fragment',target:link.path+'#'+link.hash});}}
const socialAssets=[...new Set([...pages.values()].flatMap(page=>[page.image,page.twitterImage]).filter(Boolean))];
const assetChecks=[];let assetCursor=0;
await Promise.all(Array.from({length:4},async()=>{while(assetCursor<socialAssets.length){const image=socialAssets[assetCursor++];try{const url=new URL(image);if(url.origin!==production){assetChecks.push({image,status:'external-not-fetched'});continue;}if(!url.pathname.startsWith('/images/'))throw Error('unexpected-social-image-path');const response=await fetch(new URL(url.pathname,origin),{method:'HEAD',redirect:'manual',signal:AbortSignal.timeout(20000)});const valid=response.status===200&&/^image\//i.test(response.headers.get('content-type')||'');assetChecks.push({image,status:response.status});if(!valid)errors.push({path:image,error:'invalid-social-image'});}catch(error){errors.push({path:image,error:String(error)});}}}));
const duplicates=field=>{const groups=new Map();for(const page of pages.values()){if(page[field])groups.set(page[field],[...(groups.get(page[field])||[]),page.path]);}return [...groups].filter(([,paths])=>paths.length>1).map(([value,paths])=>({value,paths}));};
const report={scope:'Local sitemap HTML audit: metadata, H1, hidden main containers, JSON-LD parsing and fragments within sitemap pages; not Google index, ranking, field speed or operational API verification',origin,total:pages.size,errors,assetChecks,duplicateTitles:duplicates('title'),duplicateDescriptions:duplicates('description'),pages:[...pages.values()].map(({schemas,ids,links,...page})=>({...page,schemaTypes:schemas.flatMap(s=>s['@type']||[]),linkCount:links.length,idCount:ids.length}))};
await mkdir(dirname(output),{recursive:true});await writeFile(output,JSON.stringify(report,null,2));console.log(JSON.stringify({total:report.total,socialAssets:assetChecks.length,errors,duplicateTitles:report.duplicateTitles.length,duplicateDescriptions:report.duplicateDescriptions.length},null,2));if(errors.length||report.duplicateTitles.length||report.duplicateDescriptions.length)process.exitCode=1;
