import { load } from 'cheerio';
import { mkdir, writeFile } from 'node:fs/promises';
const urls=['https://emdadto.com/','https://emdadto.com/emdad-khodro-services/yadak-kesh/'];
async function main(){
 const rows=await Promise.all(urls.map(async url=>{
  try{
   const res=await fetch(url,{signal:AbortSignal.timeout(12000),headers:{'User-Agent':'Mozilla/5.0 SEO-Technical-Audit'}});
   const $=load(await res.text());
   if(!res.ok)throw Error(`HTTP ${res.status}`);
   // Do not invent a precise main-word count if the document has no explicit main region.
   const main=$('main').first().clone();const hasMain=main.length>0;
   main.find('script,style,nav,header,footer,[hidden],[aria-hidden="true"]').remove();main.find('p,div,section,li,h1,h2,h3,h4,h5,h6,td,th').append(' ');
   const schemaTypes:string[]=[];const schemaErrors:string[]=[];
   function walk(v:unknown){if(!v || typeof v!=='object')return;const row=v as Record<string,unknown>;if(row['@type'])schemaTypes.push(...[row['@type']].flat().map(String));Object.values(row).forEach(x=>Array.isArray(x)?x.forEach(walk):walk(x));}
   $('script[type="application/ld+json"]').each((_,el)=>{try{walk(JSON.parse($(el).html()!));}catch(e){schemaErrors.push(String(e));}});
   return {url,status:res.status,finalUrl:res.url,title:$('title').text(),description:$('meta[name="description"]').attr('content')??null,canonical:$('link[rel="canonical"]').attr('href')??null,robots:$('meta[name="robots"],meta[name="googlebot"]').map((_,el)=>$(el).attr('content')).get(),xRobotsTag:res.headers.get('x-robots-tag'),mainWords:hasMain?main.text().trim().split(/\s+/u).filter(Boolean).length:null,wordScope:hasMain?'explicit first main excluding common non-content and hidden nodes; includes expandable text':'unknown: manual region selection required',headings:$('h1,h2,h3,h4,h5,h6').map((_,el)=>({level:el.tagName,text:$(el).text().trim()})).get(),links:$('a[href]').map((_,el)=>({href:$(el).attr('href'),anchor:$(el).text().replace(/\s+/gu,' ').trim()})).get(),images:$('img').map((_,el)=>({src:$(el).attr('src'),alt:$(el).attr('alt')??null})).get(),schemaTypes:[...new Set(schemaTypes)],schemaErrors};
  }catch(error){return{url,status:'unverified',error:String(error),note:'Network failure is not evidence of a competitor defect.'};}
 }));
 await mkdir('coverage/seo',{recursive:true});await writeFile('coverage/seo/reference-competitor.json',JSON.stringify({source:'direct public HTTP; not GSC, rank, backlinks or field CWV',rows},null,2));
 console.log(JSON.stringify(rows,null,2));if(rows.some(row=>row.status==='unverified'))process.exitCode=1;
}
main().catch(error=>{console.error(error);process.exitCode=1});
