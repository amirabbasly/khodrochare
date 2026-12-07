import { test, expect, type Page } from "@playwright/test";

const user = { id:"22222222-2222-4222-8222-222222222222",role:"CUSTOMER",fullName:"کاربر آزمایشی",phone:"09121234567",nationalId:"1234567891",profileComplete:true,hasPassword:true,services:[],vehicles:[] };
async function backend(page: Page, authenticated = true) {
  const writes: { path: string; body: Record<string, unknown> }[] = [];
  await page.addInitScript(() => localStorage.setItem("khodrochare_location_choice_v2", "later"));
  await page.route("https://api.khodrochare.ir/**", async route => {
    const request=route.request(), path=new URL(request.url()).pathname.replace("/api/v1", "");
    const headers={"access-control-allow-origin":"http://127.0.0.1:3218","access-control-allow-credentials":"true"};
    const send=(value:unknown,status=200)=>route.fulfill({status,headers,contentType:"application/json",body:JSON.stringify(value)});
    if(request.method()==="OPTIONS")return route.fulfill({status:204,headers:{...headers,"access-control-allow-headers":"content-type,x-app-role,x-session-persistence,authorization","access-control-allow-methods":"GET,POST,PATCH,DELETE,OPTIONS"}});
    if(request.method()!=="GET")writes.push({path,body:request.postDataJSON() ?? {}});
    if(path==="/me")return send(authenticated?user:{error:"Unauthorized"},authenticated?200:401);
    if(path==="/auth/customers/otp/request")return send({challengeId:"11111111-1111-4111-8111-111111111111",expiresInSeconds:300,retryAfterSeconds:60});
    if(path==="/auth/customers/otp/verify") { authenticated=true;return send({token:"test-only-session",expiresAt:"2030-01-01T00:00:00Z",user}); }
    if(path==="/requests/unresolved")return send({request:null});
    if(path==="/wallet")return send({balanceToman:125000,sandboxBalanceToman:0,mode:"live",entries:[],summary:{topupsToman:125000,earningsToman:0,deductionsToman:0,spendingToman:0,balanceToman:125000},analytics:{totalIncomeToman:0,pendingWithdrawalToman:0,transactionCount:0,balanceTrend:[]}});
    if(path.startsWith("/market/"))return send({items:[],total:0,page:1,limit:12});
    if(path==="/showrooms")return send({items:[],total:0});
    if(path==="/showrooms/account")return send({isActive:false});
    if(path.startsWith("/payments/checkouts/"))return send({id:"11111111-1111-4111-8111-111111111111",status:"PENDING",mode:"live",amountToman:100000,purpose:"WALLET",refId:null});
    if(path==="/notifications")return send({items:[]});
    if(path==="/services/entry-fees")return send({enabled:false,items:[]});
    return send([]);
  });
  return writes;
}

test("OTP login preserves the selected web service and uses the real API contract",async({page,isMobile})=>{
  const writes=await backend(page,false);
  await page.goto("/panel?next="+encodeURIComponent("/panel/home?view=wallet"));
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content",/noindex/);
  await expect(page.locator(".mobile-bottom-nav,.welcome-modal,.site-header")).toHaveCount(0);
  await page.screenshot({path:`coverage/customer-portal-login-${isMobile?"mobile":"desktop"}.png`});
  await page.locator('input[type="tel"]').fill("09121234567");
  await page.getByRole("button",{name:"دریافت کد تأیید"}).click();
  await page.locator('input[autocomplete="one-time-code"]').fill("123456");
  await page.getByRole("button",{name:"تأیید و ورود"}).click();
  await expect(page).toHaveURL(/\/panel\/home\?view=wallet/);
  await expect(page.locator(".finance-dashboard")).toBeVisible();
  await page.screenshot({path:`coverage/customer-portal-wallet-${isMobile?"mobile":"desktop"}.png`});
  expect(writes.find(row=>row.path==="/auth/customers/otp/request")?.body).toEqual({phone:"09121234567",purpose:"REGISTER"});
  expect(writes.find(row=>row.path==="/auth/customers/otp/verify")?.body).toEqual({challengeId:"11111111-1111-4111-8111-111111111111",code:"123456",remember:true});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
test("authenticated service and import forms use account information without submitting incomplete requests",async({page})=>{
  const writes=await backend(page);
  await page.route("https://tile.openstreetmap.org/**",route=>route.abort());
  await page.goto("/panel/home?view=service&service=carwash");
  await expect(page.locator(".service-request-form")).toBeVisible();
  await page.goto("/panel/imports/parts");
  await expect(page.locator("h1")).toHaveText("واردات قطعات خاص");
  await expect(page.locator('input[autocomplete="name"]')).toHaveValue(user.fullName);
  await page.getByRole("button",{name:"ثبت درخواست",exact:true}).click();
  expect(writes.filter(row=>row.path==="/imports/requests"||row.path.startsWith("/requests/"))).toHaveLength(0);
});
test("anonymous private route requires login while public showroom browsing stays available",async({page})=>{
  await backend(page,false);
  await page.goto("/panel/home?view=history");
  await expect(page).toHaveURL(/\/panel\?next=/);
  await expect(page.getByRole("heading",{name:"ورود / ثبت‌نام با کد تأیید"})).toBeVisible();
  await page.goto("/panel/hall/showrooms");
  await expect(page.locator(".sr-page")).toBeVisible();
  await expect(page).toHaveURL(/\/panel\/hall\/showrooms$/);
});
test("a gateway URL status cannot mark an unverified checkout paid",async({page})=>{
  await backend(page);
  await page.goto("/panel/payment/return?checkout=11111111-1111-4111-8111-111111111111&Status=OK");
  await expect(page.getByRole("status")).toContainText("تأیید پرداخت هنوز دریافت نشده است");
  await expect(page.getByText("پرداخت با موفقیت تأیید شد.",{exact:true})).toHaveCount(0);
});
test("portal styles stay isolated when returning to a public service page",async({page})=>{
  await backend(page);
  await page.goto("/panel/home?view=market");
  await expect(page.locator(".jm-store")).toBeVisible();
  await page.locator('.portal-web-nav a[href="/"]').click();
  await expect(page.locator(".home-landing")).toBeVisible();
  await expect(page.locator(".customer-portal")).toHaveCount(0);
  expect(await page.evaluate(()=>getComputedStyle(document.body).backgroundColor)).toBe("rgb(5, 13, 28)");
});
test("public service entry opens its corresponding local web journey",async({page,request})=>{
  await backend(page,false);
  await page.goto("/services/mobile-carwash");
  await page.locator(".web-service-entry .web-service-action").click();
  await expect(page).toHaveURL(/\/panel\?next=/);
  expect(decodeURIComponent(new URL(page.url()).searchParams.get("next")!)).toBe("/panel/home?view=service&service=carwash");
  const response=await request.get("/panel");
  expect(response.headers()["x-robots-tag"]).toContain("noindex");
  expect(response.headers()["cache-control"]).toContain("no-store");
});
