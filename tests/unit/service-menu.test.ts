import test from "node:test";
import assert from "node:assert/strict";
import {menuServices,serviceCategories,importantPages,servicePreviewPath,serviceUsePath} from "../../src/content/service-menu";
import {safeReturnPath} from "../../src/customer-app/lib/customer-auth";
import {indexablePaths} from "../../scripts/lib/route-inventory";
test("service browsing exposes the seven requested categories without requiring login",()=>{
 assert.deepEqual(serviceCategories.map(item=>item.title),["استعلام و پرداخت","خدمات بیمه","مدارک و اسناد","خدمات تعمیر و نگهداری","خدمات خرید و فروش","قطعات و لوازم یدکی","خدمات موتور"]);
 assert.equal(new Set(menuServices.map(item=>item.id)).size,menuServices.length);
 for(const category of serviceCategories)assert.ok(menuServices.some(item=>item.category===category.id));
 for(const page of importantPages)assert.ok(indexablePaths.includes(page.href),page.href);
 for(const service of menuServices){const preview=new URL(servicePreviewPath(service),"https://khodrochare.ir");assert.notEqual(preview.pathname,"/panel");assert.ok(preview.pathname==="/services/catalog"||preview.pathname==="/panel/hall/showrooms"||indexablePaths.includes(decodeURIComponent(preview.pathname)));}
});
test("every use action goes through login and retains only a known local destination",()=>{
 for(const service of menuServices){const login=new URL(serviceUsePath(service),"https://khodrochare.ir"),next=login.searchParams.get("next")!;assert.equal(login.pathname,"/panel");assert.equal(safeReturnPath(next),next);if(!service.destination)assert.equal(next,`/panel/service/${service.id}`);}
 for(const value of ["https://evil.example/panel/home","//evil.example/panel/home","/panel/service/not-a-service","/panel/service/../admin"])assert.equal(safeReturnPath(value),"/panel/home");
});
