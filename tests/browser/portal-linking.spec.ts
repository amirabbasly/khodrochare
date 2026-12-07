import {test,expect} from "@playwright/test";
import {load} from "cheerio";

test("account entry is the leftmost mobile dock item and leads to local login",async({page,isMobile})=>{
  await page.route("https://api.khodrochare.ir/**",route=>route.fulfill({status:401,contentType:"application/json",body:JSON.stringify({error:"Unauthorized"})}));
  await page.goto("/");
  if(!isMobile){await expect(page.locator('.mega-account-actions .mega-login')).toBeVisible();return;}
  const dock=page.getByRole("navigation",{name:"ناوبری پایین موبایل"});
  await expect(dock.getByRole("link")).toHaveCount(3);
  for(const width of [360,320]){
    await page.setViewportSize({width,height:800});
    const login=await dock.getByRole("link",{name:"ورود و ثبت‌نام",exact:true}).boundingBox();
    const other=await dock.getByRole("link",{name:"عضویت سفیران",exact:true}).boundingBox();
    expect(login!.x+login!.width).toBeLessThanOrEqual(other!.x+1);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  }
  await dock.screenshot({path:"coverage/portal-account-nav-mobile.png"});
  await dock.getByRole("link",{name:"ورود و ثبت‌نام",exact:true}).click();
  await expect(page).toHaveURL(/\/panel\?next=/);
  await expect(page.locator(".customer-portal")).toBeVisible();
});
test("parts actions preserve the selected import journey and public guide",async({page})=>{
 await page.goto("/");await page.locator(".mega-services-trigger").click();await page.locator("#service-tab-parts").click();const link=page.locator('#service-panel-parts .mega-service-item').filter({has:page.locator('.mega-service-title[href="/imports"]')}).locator('.mega-service-use');expect(new URL((await link.getAttribute("href"))!,"https://khodrochare.ir").searchParams.get("next")).toBe("/panel/imports/parts");await expect(link).toBeVisible();
});

test("public HTML exposes contextual service links and keeps canonical independent of login",async({request})=>{
  const path="/services/mobile-carwash",response=await request.get(path),$=load(await response.text());
  const destination=new URL($(".web-service-action").attr("href")!,"https://khodrochare.ir");
  expect(destination.pathname).toBe("/panel");
  expect(destination.searchParams.get("next")).toBe("/panel/home?view=service&service=carwash");
  expect($(".web-service-action").text()).toContain("کارواش سیار");
  expect($("link[rel=canonical]").attr("href")).toBe("https://khodrochare.ir"+path);
  expect($("meta[name=robots]").attr("content")).not.toContain("noindex");
  const login=await request.get("/panel");expect(login.headers()["x-robots-tag"]).toContain("noindex");
});
