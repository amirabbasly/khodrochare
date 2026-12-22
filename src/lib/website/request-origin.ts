import type {NextRequest} from 'next/server';

/** Explicit public origins survive TLS termination without trusting forwarded headers. */
export function isAllowedWebsiteOrigin(req:NextRequest){
 const origin=req.headers.get('origin');
 if(!origin||origin==='null')return false;
 const allowed=new Set(['https://khodrochare.ir','https://www.khodrochare.ir',req.nextUrl.origin,...(process.env.WEBSITE_ALLOWED_ORIGINS||'').split(',').map(s=>s.trim()).filter(Boolean)]);
 return allowed.has(origin);
}
