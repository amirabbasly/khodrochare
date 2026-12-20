"use client";
import { usePathname } from "next/navigation";
import { ResponsiveSiteHeader as ExistingSiteHeader } from "./service-mega-menu";
import { ReferenceHeader } from "./reference-header";
export function ResponsiveSiteHeader(){return usePathname()==="/"?<ReferenceHeader/>:<ExistingSiteHeader/>;}
