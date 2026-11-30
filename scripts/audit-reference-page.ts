import { load } from 'cheerio';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { withProductionServer } from './lib/production-server.mjs';
import { roadsideDecisionGuides } from '../src/content/roadside-decision-guides';
import { onlinePath } from '../src/content/online-assistance';
import { absoluteUrl } from '../src/seo/metadata';
const mode=process.argv[2] ?? 'check';
const before='/tmp/reference-rendered-before.json';
withProductionServer(async(origin:string)=>{
 const rows=[];
 for(const path of [onlinePath,...roadsideDecisionGuides.map(g=>g.path),"/coverage"]){
  const res=await fetch(new URL(path,origin));const $=load(await res.text());
  const main=$('main').clone();main.find('script,style,nav,header,footer,[hidden],[aria-hidden="true"],[style*="display:none"],[style*="display: none"]').remove();
  main.find('p,h1,h2,h3,h4,h5,h6,li,td,th,summary,div,section').append(' ');
  const text=main.text().replace(/\s+/gu,' ').trim();
  const article=$('[data-online-reference]').clone();article.find('script,style,[hidden],[aria-hidden="true"]').remove();article.find('p,h2,h3').append(' ');
  const links=$('main a[href]').map((_,el)=>({href:$(el).attr('href')!,anchor:$(el).text().replace(/\s+/gu,' ').trim()})).get();
  const schemaTypes:string[]=[];
  function walk(value:unknown){if(!value || typeof value!=='object')return;const v=value as Record<string,unknown>;if(v['@type'])schemaTypes.push(...[v['@type']].flat().map(String));Object.values(v).forEach(item=>Array.isArray(item)?item.forEach(walk):walk(item));}
  $('script[type="application/ld+json"]').each((_,el)=>walk(JSON.parse($(el).html()!)));
  const robots=$('meta[name="robots"],meta[name="googlebot"]').map((_,el)=>$(el).attr('content')).get().join(';')+(res.headers.get('x-robots-tag')??'');
  const row={path,url:absoluteUrl(path),status:res.status,title:$('title').text(),description:$('meta[name="description"]').attr('content'),canonical:$('link[rel="canonical"]').attr('href'),robots,mainWords:text.split(/\s+/u).filter(Boolean).length,referenceArticleWords:article.text().split(/\s+/u).filter(Boolean).length,headings:$('main h1,main h2,main h3,main h4,main h5,main h6').map((_,el)=>({level:el.tagName,text:$(el).text()})).get(),links,images:$('main img').map((_,el)=>({src:$(el).attr('src'),alt:$(el).attr('alt'),loading:$(el).attr('loading')})).get(),schemaTypes:[...new Set(schemaTypes)]};
  assert.equal(res.status,200);assert.equal(row.canonical,absoluteUrl(path));assert.ok(!/noindex/i.test(robots));assert.equal(row.headings.filter(h=>h.level==='h1').length,1);
  if(mode!=='capture' && path!==onlinePath && path!=='/coverage') assert.ok(row.mainWords>=1000, `${path}: ${row.mainWords} main words`);
  if(mode!=='capture' && path===onlinePath){assert.ok(row.referenceArticleWords>=2600);assert.ok(row.mainWords>=3000 && row.mainWords<=5000,`${row.mainWords}`);assert.equal($('[data-online-reference] section').length,16);}
  rows.push(row);
 }
 await mkdir('coverage/seo',{recursive:true});
 const report={scope:'local production HTML; not Google index or visual-browser audit',wordMethod:'Whitespace tokens from main excluding scripts/styles/nav/header/footer and explicit hidden/aria-hidden nodes; block separators inserted; ZWNJ stays within word; includes user-expandable FAQ text',rows};
 if(mode==='capture')await writeFile(before,JSON.stringify(report,null,2));
 else{
  const old=JSON.parse(await readFile(before,'utf8'));
  const prior=old.rows.find((r:{path:string})=>r.path===onlinePath);
  const current=rows[0];
  const key=(v:typeof current.links[number])=>JSON.stringify(v);
  const oldKeys=new Set(prior.links.map(key)),newKeys=new Set(current.links.map(key));
  Object.assign(report,{hubBefore:{mainWords:prior.mainWords,title:prior.title,description:prior.description,headings:prior.headings},hubLinkChanges:{added:current.links.filter(l=>!oldKeys.has(key(l))),removed:prior.links.filter((l:typeof current.links[number])=>!newKeys.has(key(l)))}});
  await writeFile('coverage/seo/reference-audit.json',JSON.stringify(report,null,2));
 }
 console.log(JSON.stringify(rows.map(r=>({path:r.path,words:r.mainWords,referenceWords:r.referenceArticleWords})),null,2));
}).catch(error=>{console.error(error);process.exitCode=1});
