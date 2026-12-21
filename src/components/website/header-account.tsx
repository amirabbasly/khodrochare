'use client';
import Link from 'next/link';
import {useEffect,useState} from 'react';
import {Icon} from '@/components/home/home-ui';
export function WebsiteHeaderAccount(){const[member,setMember]=useState(false);useEffect(()=>{const c=new AbortController();fetch('/api/website/me',{cache:'no-store',signal:c.signal}).then(r=>{if(!c.signal.aborted)setMember(r.ok);}).catch(()=>{});return()=>c.abort();},[]);return <Link className="chareh-header-login" href={member?'/account':'/login'} aria-label={member?'پروفایل کاربری سایت':'ورود به حساب کاربری'}><Icon name="user" size={17}/><span>{member?'پروفایل':'ورود'}</span></Link>}
