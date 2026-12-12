import assert from 'node:assert/strict';
import { mkdir,writeFile } from 'node:fs/promises';
import { load } from 'cheerio';
import { batteryJourneys } from '../src/content/battery-journeys';
import { absoluteUrl } from '../src/seo/metadata';
import { withProductionServer } from './lib/production-server.mjs';
async function check(origin:string){
 const rows=[];
 const sitemap=await fetch(new URL('/sitemap.xml',origin));const xml=load(await sitemap.text(),{xmlMode:true});const urls=xml('loc').map((_,el)=>xml(el).text()).get();
 for(const page of batteryJourneys){
  const response=await fetch(new URL(page.path,origin));assert.equal(response.status,200);
  const $=load(await response.text());assert.equal($('main h1').length,1);assert.equal($('link[rel=canonical]').attr('href'),absoluteUrl(page.path));
  const robots=$('meta[name=robots],meta[name=googlebot]').map((_,el)=>$(el).attr('content')).get().join(';')+(response.headers.get('x-robots-tag')??'');assert.ok(!/noindex/i.test(robots));assert.equal(urls.filter(url=>url===absoluteUrl(page.path)).length,1);
  const main=$('main').clone();main.find('script,style,nav,header,footer,[hidden],[aria-hidden=true]').remove();main.find('p,h1,h2,h3,li,div,section').append(' ');const words=main.text().trim().split(/\s+/u).filter(Boolean).length;assert.ok(words>=1000,`${page.path}: ${words}`);
  const links=$('main a[href]').map((_,el)=>({href:$(el).attr('href')!,anchor:$(el).text().replace(/\s+/gu,' ').trim()})).get();
  for(const link of links.filter(l=>l.href.startsWith('/')&&!l.href.startsWith('//'))){const res=await fetch(new URL(link.href,origin),{redirect:'manual'});assert.ok([200,307,308].includes(res.status),`${link.href}: ${res.status}`);}
  const schemas=$('script[type="application/ld+json"]').map((_,el)=>JSON.parse($(el).html()!)).get();
  rows.push({path:page.path,url:absoluteUrl(page.path),status:response.status,words,title:$('title').text(),description:$('meta[name=description]').attr('content'),canonical:$('link[rel=canonical]').attr('href'),robots,headings:$('main h1,main h2,main h3').map((_,el)=>({level:el.tagName,text:$(el).text()})).get(),links,schemas});
 }
 for(const source of ['/battery','/services/battery-replacement','/services/jump-start']){const res=await fetch(new URL(source,origin));assert.equal(res.status,200);const $=load(await res.text());for(const page of batteryJourneys)assert.ok($(`main a[href="${page.path}"]`).length,source);}
 const report={scope:'production HTTP; not Google indexing or field CWV',origin,rows};await mkdir('coverage/seo',{recursive:true});await writeFile('coverage/seo/battery-journeys.json',JSON.stringify(report,null,2));console.log(JSON.stringify(rows.map(({path,words,status})=>({path,words,status})),null,2));
}
const origin=process.argv[2];(origin?check(origin):withProductionServer(check)).catch(error=>{console.error(error);process.exitCode=1});
