"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { webLoginPath, webServiceDetails } from "@/lib/web-services";

export function WebServiceEntry() {
  const pathname = decodeURIComponent(usePathname());
  const entry = webServiceDetails(pathname);
  if (!entry) return null;
  return <aside className="web-service-entry" aria-label="شروع خدمت در سایت" dir="rtl"><div><p><strong>{entry.label} در سایت خودرو چاره</strong><span>{entry.description}</span></p><nav className="web-service-related" aria-label="راهنماهای مرتبط با این خدمت">{entry.related.map(link => <Link key={link.href} href={link.href}>{link.title}</Link>)}</nav></div><div className="web-service-actions"><Link className="web-service-action" href={webLoginPath(entry.destination)} prefetch={false}>{entry.label} ←</Link>{entry.importParts && <Link className="web-service-secondary" href={entry.importParts} prefetch={false}>درخواست واردات قطعات خاص</Link>}</div></aside>;
}
