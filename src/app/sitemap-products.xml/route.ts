import { siteUrl } from "@/seo/metadata";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 60;

const PAGE_SIZE = 100;
const MAX_PAGES = 500;
const PRODUCT_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
type Product = { slug?: unknown; updatedAt?: unknown };
type ProductPage = { items?: Product[]; total?: number };

function sitemapUnavailable() {
  return Response.json(
    { error: "Product sitemap is temporarily unavailable." },
    { status: 503, headers: { "Retry-After": "300", "Cache-Control": "no-store" } },
  );
}

function xmlEscape(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

export async function GET() {
  const origin = (process.env.CUSTOMER_API_ORIGIN || "https://api.khodrochare.ir").replace(/\/$/, "");
  const products = new Map<string, string | undefined>();
  let expectedTotal = 0;
  let itemsSeen = 0;

  try {
    for (let page = 1; page <= MAX_PAGES; page += 1) {
      const response = await fetch(`${origin}/api/v1/store/products?page=${page}&limit=${PAGE_SIZE}`, {
        cache: "no-store",
        signal: AbortSignal.timeout(8_000),
      });
      if (!response.ok) return sitemapUnavailable();

      const data = await response.json() as ProductPage;
      if (!Array.isArray(data.items) || !Number.isSafeInteger(data.total) || (data.total ?? -1) < 0) {
        return sitemapUnavailable();
      }
      expectedTotal = data.total ?? 0;
      itemsSeen += data.items.length;

      for (const item of data.items) {
        if (typeof item.slug !== "string" || !PRODUCT_SLUG.test(item.slug)) continue;
        const parsedUpdatedAt = typeof item.updatedAt === "string" ? Date.parse(item.updatedAt) : Number.NaN;
        products.set(item.slug, Number.isFinite(parsedUpdatedAt) ? new Date(parsedUpdatedAt).toISOString() : undefined);
      }

      if (itemsSeen >= expectedTotal) break;
      if (data.items.length === 0 || page === MAX_PAGES) return sitemapUnavailable();
    }
  } catch {
    return sitemapUnavailable();
  }

  const entries = [...products].map(([slug, updatedAt]) => {
    const lastModified = updatedAt ? `<lastmod>${xmlEscape(updatedAt)}</lastmod>` : "";
    return `<url><loc>${xmlEscape(`${siteUrl}/store/product/${encodeURIComponent(slug)}`)}</loc>${lastModified}</url>`;
  }).join("");

  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
