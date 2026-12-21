export const digits=(s:string)=>s.replace(/[۰-۹٠-٩]/g,c=>String('۰۱۲۳۴۵۶۷۸۹'.includes(c)?'۰۱۲۳۴۵۶۷۸۹'.indexOf(c):'٠١٢٣٤٥٦٧٨٩'.indexOf(c)));
export type PlateParts={two:string;letter:string;three:string;code:string};
export const emptyPlate:PlateParts={two:'',letter:'ب',three:'',code:''};
export const plateLetters=['الف','ب','ج','د','س','ص','ط','ق','ل','م','ن','و','ه','ی','ت','ع','ف','ک'];
export function plateValue(p:PlateParts){return /^\d{2}$/.test(p.two)&&/^\d{3,4}$/.test(p.three)&&/^\d{2}$/.test(p.code)&&plateLetters.includes(p.letter)?`ایران ${p.code} – ${p.three} ${p.letter} ${p.two}`:null;}
export function nationalCode(s:string){if(!/^\d{10}$/.test(s)||/^(\d)\1{9}$/.test(s))return false;const r=[...s.slice(0,9)].reduce((n,c,i)=>n+Number(c)*(10-i),0)%11;return Number(s[9])===(r<2?r:11-r);}
export function safeWebsiteReturn(s:string|null){try{const u=new URL(s||'/account','https://website.invalid');return u.origin==='https://website.invalid'&&['/account','/account/wallet','/vehicle-inquiries/traffic-fines'].includes(u.pathname)?u.pathname+u.search:'/account';}catch{return '/account';}}
export function liveGatewayUrl(s:string){const u=new URL(s);if(u.origin!=='https://payment.zarinpal.com'||!/^\/pg\/StartPay\/A[A-Za-z0-9]{35}$/.test(u.pathname)||u.search||u.hash||u.username||u.password)throw Error('نشانی درگاه پرداخت معتبر نیست.');return u.href;}
