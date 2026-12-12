import { WebServiceEntry } from "./web-service-entry";
import type { ReactNode } from "react";
import { ResponsiveSiteHeader } from "@/components/home/site-header";
import { SiteFaq } from "./site-faq";
import { SiteFooter } from "./site-footer";
import { StoreSearchPromo } from "@/components/storefront/store-search-promo";

export function SubpageShell({ children, showGeneralFaq = true, showWebServiceEntry = true, showStoreSearchPromo = false }: { children: ReactNode; showGeneralFaq?: boolean; showWebServiceEntry?: boolean; showStoreSearchPromo?: boolean }) {
  return <div className="landing-surface min-h-screen text-ink"><ResponsiveSiteHeader /><main id="main-content">{showStoreSearchPromo ? <StoreSearchPromo /> : showWebServiceEntry ? <WebServiceEntry /> : null}{children}</main>{showGeneralFaq && <SiteFaq />}<SiteFooter /></div>;
}
