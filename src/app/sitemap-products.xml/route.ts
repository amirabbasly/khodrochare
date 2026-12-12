import { siteUrl } from "@/seo/metadata";
export const dynamic="force-dynamic";
export async function GET(){
 const origin=(process.env.CUSTOMER_API_ORIGIN||"https://api.khodrochare.ir").replace(/\/$/,""),urls:{slug:string;updatedAt?:string}[]=[];let page=1,total=0;
 try{do{const response=await fetch(`${origin}/api/v1/store/products?page=${page}&limit=100`,{cache:"no-store",signal:AbortSignal.timeout(4000)});if(!response.ok)break;const data=await response.json() as {items?:{slug:string;updatedAt?:string}[];total?:number};urls.push(...(data.items||[]).filter(item=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug)));total=data.total||urls.length;page+=1;}while(urls.length<total&&page<=500);}catch{/* Keep an empty valid product sitemap during an API interruption. */}
 const escape=(value:string)=>value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
 const entries=urls.map(item=>`<url><loc>${escape(`${siteUrl}/store/product/${encodeURIComponent(item.slug)}`)}</loc>${item.updatedAt?`<lastmod>${escape(new Date(item.updatedAt).toISOString())}</lastmod>`:""}</url>`).join("");
 return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`,{headers:{"Content-Type":"application/xml; charset=utf-8","Cache-Control":"public, max-age=300, s-maxage=300, stale-while-revalidate=600"}});
}
