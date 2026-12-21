"use client";
import { menuServices } from "@/content/service-menu";
import {useCallback,useEffect} from 'react';
import {useRouter} from 'next/navigation';
import {useSessionState} from './session';
import {api,type Session,type User} from './api';

export type OtpPurpose='REGISTER'|'LOGIN'|'RESET_PASSWORD';
export type OtpChallenge={challengeId:string;expiresInSeconds:number;retryAfterSeconds:number};
export function requestOtp(phone:string,purpose:OtpPurpose){return api<OtpChallenge>('/auth/customers/otp/request',{auth:false,method:'POST',body:{phone,purpose},timeoutMs:25000});}
export function verifyOtp(challengeId:string,code:string,remember=true){return api<Session>('/auth/customers/otp/verify',{auth:false,method:'POST',body:{challengeId,code,remember}});}
export function resetPassword(challengeId:string,code:string,password:string){return api<{reset:true}>('/auth/customers/password/reset',{auth:false,method:'POST',body:{challengeId,code,password}});}
export function completeProfile(input:{fullName:string;nationalId:string;password?:string}){return api<User>('/me/complete-profile',{method:'POST',body:input});}

export function safeReturnPath(value:string|null|undefined){
 try{const base='https://app.invalid',url=new URL(value||'/panel/home',base);const websitePaths=new Set(['/','/profile','/car-market','/store','/services','/vehicle-inquiries','/vehicle-inquiries/traffic-fines','/vehicle-inquiries/freeway-tolls','/vehicle-inquiries/license-points','/imports','/assistant']);return url.origin===base&&(websitePaths.has(url.pathname)||url.pathname.startsWith('/services/')||['/panel/home','/panel/hall/chat','/panel/hall/showrooms','/panel/hall/showrooms/mine','/panel/hall/showrooms/join','/panel/imports/cars','/panel/imports/parts'].includes(url.pathname)||menuServices.some(service=>!service.destination&&url.pathname===`/panel/service/${service.id}`))?url.pathname+url.search:'/panel/home';}catch{return '/panel/home';}
}
export function useCustomerProfileGate(){
 const {user}=useSessionState(),router=useRouter();
 return useCallback((next='/panel/home')=>{if(user?.profileComplete!==false||user.showroomAccess&&(next.startsWith('/hall')||next.includes('view=hall')))return true;router.push('/panel/complete-profile?next='+encodeURIComponent(safeReturnPath(next)));return false;},[router,user]);
}
export function CustomerProfileListener(){
 const router=useRouter();
 useEffect(()=>{const open=()=>{const next=safeReturnPath(window.location.pathname+window.location.search);router.push('/panel/complete-profile?next='+encodeURIComponent(next));};window.addEventListener('khodrochare:profile-required',open);return()=>window.removeEventListener('khodrochare:profile-required',open);},[router]);
 return null;
}
