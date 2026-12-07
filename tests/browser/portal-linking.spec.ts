import {test,expect} from "@playwright/test";
import {load} from "cheerio";

test("account entry is the leftmost mobile dock item and leads to local login",async({page,isMobile})=>{
  await page.route("https://api.khodrochare.ir/**",route=>route.fulfill({status:401,contentType:"application/json",body:JSON.stringify({error:"Unauthorized"})}));
  await page.goto("/");
  if(!isMobile){await expect(page.locator('.app-navigation .header-account-entry')).toBeVisible();return;}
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
test("menu actions open their matching web journey while guide links remain reachable",async({page,isMobile})=>{
  await page.goto("/");
  if(isMobile)await page.getByRole("button",{name:"باز کردن منوی اصلی"}).click();
  const nav=page.getByRole("navigation",{name:isMobile?"منوی موبایل":"منوی اصلی",exact:true});
  await nav.getByRole("button",{name:"واردات خودرو",exact:true}).click();
  const action=nav.getByRole("link",{name:"درخواست واردات قطعات خاص",exact:true});
  expect(new URL((await action.getAttribute("href"))!,"https://khodrochare.ir").searchParams.get("next")).toBe("/panel/imports/parts");
  await expect(nav.locator('a[href="/imports"]').first()).toBeVisible();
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
