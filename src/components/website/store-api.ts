type Options={method?:string;body?:object;auth?:boolean;signal?:AbortSignal};
/** Website-only adapter: never imports or changes the standalone app session store. */
export async function api<T>(path:string,options:Options={}):Promise<T>{
 const r=await fetch('/api/website'+path,{method:options.method||'GET',body:options.body?JSON.stringify(options.body):undefined,headers:options.body?{'Content-Type':'application/json'}:undefined,signal:options.signal,cache:'no-store'});
 const data=await r.json();if(!r.ok)throw Error(data.error||'ارتباط با فروشگاه تأیید نشد.');return data;
}
export const errorMessage=(e:unknown)=>e instanceof Error?e.message:'عملیات فروشگاه انجام نشد.';
