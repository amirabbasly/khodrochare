import test from "node:test";
import assert from "node:assert/strict";
import { mainMenu } from "../../src/content/main-menu";
import { indexablePaths, nonindexablePaths } from "../../scripts/lib/route-inventory";
import { webServiceDetails, webLoginPath } from "../../src/lib/web-services";
import { serviceSchema } from "../../src/seo/schemas";

test("menu guides keep public owners and actionable links retain a valid local return path",()=>{
  for(const group of mainMenu){
    assert.ok(indexablePaths.includes(group.href), group.href);
    for(const item of group.children??[]){
      const url=new URL(item.href,"https://khodrochare.ir");
      if(url.pathname==="/panel"){
        assert.ok(["/panel/home","/panel/imports/cars","/panel/imports/parts"].includes(new URL(url.searchParams.get("next")!,url.origin).pathname));
      }else assert.ok(indexablePaths.includes(decodeURIComponent(url.pathname)) || nonindexablePaths.includes(decodeURIComponent(url.pathname)),item.href);
    }
  }
});
test("contextual entrypoints pair working app intents with public guide links",()=>{
  for(const path of ["/services/mobile-carwash","/services/tow-truck","/تهران/مکانیک-سیار","/کرج/عظیمیه","/brands/toyota","/imports","/vehicle-inquiries/traffic-fines"]){
    const entry=webServiceDetails(path)!;
    assert.ok(entry?.label && entry.destination.startsWith("/panel/"),path);
    for(const link of entry.related){assert.ok(indexablePaths.includes(link.href),link.href);assert.notEqual(link.href,path);}
  }
  assert.equal(webServiceDetails("/vehicle-inquiries/freeway-tolls"),null);
  assert.equal(serviceSchema({name:"کارواش",description:"خدمات",path:"/services/mobile-carwash",area:"تهران"}).availableChannel.serviceUrl,"https://khodrochare.ir"+webLoginPath("/panel/home?view=service&service=carwash"));
});
