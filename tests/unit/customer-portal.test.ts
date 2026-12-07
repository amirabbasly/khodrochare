import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import postcss from "postcss";
import { portalPath } from "../../src/customer-app/lib/portal-path";
import { webServicePath } from "../../src/lib/web-services";
import sitemap from "../../src/app/sitemap";

test("server notification paths cannot navigate outside the local customer journey",()=>{
  assert.equal(portalPath("/home?request=example"),"/panel/home?request=example");
  for(const input of ["https://evil.example/home","//evil.example/home","javascript:alert(1)","/admin"])assert.equal(portalPath(input),"/panel/home");
});
test("public entrypoints select implemented customer intents without indexing account routes",()=>{
  assert.equal(webServicePath("/services/mobile-carwash"),"/panel/home?view=service&service=carwash");
  assert.equal(webServicePath("/vehicle-inquiries/license-points"),"/panel/home?view=license");
  assert.equal(webServicePath("/vehicle-inquiries/freeway-tolls"),null);
  assert.ok(sitemap().every(entry=>!new URL(entry.url).pathname.startsWith("/panel")));
});
test("imported application CSS cannot select marketing-page elements",()=>{
  function check(directory:string){
    for(const entry of readdirSync(directory,{withFileTypes:true})){
      const file=path.join(directory,entry.name);
      if(entry.isDirectory())check(file);
      else if(entry.name.endsWith(".css"))postcss.parse(readFileSync(file,"utf8")).walkRules(rule=>{
        if(rule.parent?.type==="atrule"&&/keyframes$/.test(rule.parent.name))return;
        for(const selector of rule.selectors)assert.ok(selector.includes(".customer-portal"),`${file}: ${selector}`);
      });
    }
  }
  check("src/customer-app");
});
