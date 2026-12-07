import Link from "next/link";
import {notFound} from "next/navigation";
import {findMenuService,menuServices} from "@/content/service-menu";
export const dynamicParams=false;
export function generateStaticParams(){return menuServices.filter(service=>!service.destination).map(service=>({slug:service.id}));}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const service=findMenuService((await params).slug);if(!service||service.destination)notFound();
 return <section className="portal-connection-error" dir="rtl"><h1>{service.title}</h1><p>{service.description}</p><p role="status">این خدمت هنوز در نسخه فعلی پنل وب فعال نشده است. درخواست یا پرداختی برای آن ثبت نشده است.</p><Link href="/services/catalog">بازگشت به فهرست خدمات</Link><br/><Link href="/panel/home">مشاهده خدمات فعال حساب ←</Link></section>;
}
