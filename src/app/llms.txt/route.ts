import {buildLlmsIndex} from '@/content/business-answer-profile';

/** Optional discovery convention, not a bot instruction or a recommendation guarantee. */
export const dynamic='force-static';
export async function GET(){
 return new Response(buildLlmsIndex(),{headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'public, max-age=3600','X-Content-Type-Options':'nosniff'}});
}
