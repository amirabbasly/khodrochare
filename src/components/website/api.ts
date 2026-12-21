export async function websiteApi<T>(path:string,body?:object):Promise<T>{
 const r=await fetch('/api/website/'+path,{method:body?'POST':'GET',headers:body?{'Content-Type':'application/json'}:undefined,body:body?JSON.stringify(body):undefined,cache:'no-store'});
 const data=await r.json();if(!r.ok)throw Error(data.error||'عملیات انجام نشد.');return data;
}
