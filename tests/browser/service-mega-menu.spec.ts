import {test,expect} from "@playwright/test";
async function mockAccount(page:import('@playwright/test').Page,authenticated=false){
 const writes:string[]=[];
 await page.route("**/api/customer/api/v1/**",route=>{const method=route.request().method();if(!["GET","OPTIONS"].includes(method))writes.push(route.request().url());return route.fulfill({status:authenticated?200:401,contentType:"application/json",body:JSON.stringify(authenticated?{id:"22222222-2222-4222-8222-222222222222",role:"CUSTOMER",fullName:"کاربر آزمایشی",phone:"09121234567",profileComplete:true,services:[],vehicles:[]}:{error:"Unauthorized"})});});return writes;
}
test("important pages slide in from the left and compact services keep category and options visible",async({page,isMobile})=>{
 await page.goto("/");const opener=page.getByRole("button",{name:"باز کردن منوی سایت"});await opener.click();const drawer=page.getByRole("dialog",{name:"صفحات اصلی سایت"});await expect(drawer).toBeVisible();await expect(drawer.getByRole("link",{name:"خرید و فروش خودرو"})).toBeVisible();
 if(isMobile){const box=await drawer.boundingBox();expect(box).not.toBeNull();expect(box!.x).toBe(0);expect(box!.width).toBeLessThanOrEqual(320);}
 await page.keyboard.press("Escape");await expect(drawer).not.toBeVisible();await expect(opener).toBeFocused();
 const services=page.getByRole("button",{name:"خدمات خودرو چاره",exact:true});await services.click();const menu=page.getByRole("dialog",{name:"فهرست خدمات خودرو چاره"});await expect(menu.getByRole("tab",{name:"استعلام و پرداخت"})).toBeVisible();await expect(menu.getByRole("link",{name:"خلافی خودرو",exact:true})).toBeVisible();
 if(isMobile){const box=await menu.boundingBox();expect(box).not.toBeNull();expect(box!.height).toBeLessThan(640);await expect(menu.getByRole("tab",{name:"قطعات و لوازم یدکی"})).toBeVisible();}
});
test("service mega menu matches the seven-category structure and keyboard dismissal",async({page,isMobile})=>{
 await page.goto("/");await page.getByRole("button",{name:"خدمات خودرو چاره",exact:true}).click();
 const menu=page.getByRole("dialog",{name:"فهرست خدمات خودرو چاره"});await expect(menu).toBeVisible();await expect(menu.getByRole("tab")).toHaveCount(7);
 await expect(menu.getByRole("link",{name:"خلافی خودرو",exact:true})).toBeVisible();await expect(menu.getByRole("link",{name:"سکوی پرداخت",exact:true})).toBeVisible();
 await page.screenshot({path:`coverage/service-mega-menu-${isMobile?"mobile":"desktop"}.png`,animations:"disabled"});
 await menu.getByRole("tab",{name:"خدمات تعمیر و نگهداری",exact:true}).click();await expect(menu.getByRole("link",{name:"کارواش سیار",exact:true})).toBeVisible();await expect(menu.getByRole("link",{name:"خلافی خودرو",exact:true})).not.toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 await page.keyboard.press("Escape");await expect(menu).not.toBeVisible();await expect(page.getByRole("button",{name:"خدمات خودرو چاره",exact:true})).toBeFocused();
});
test("service guides stay public while use actions go to login",async({page})=>{
 await mockAccount(page);await page.goto("/");await page.getByRole("button",{name:"خدمات خودرو چاره",exact:true}).click();
 const menu=page.getByRole("dialog",{name:"فهرست خدمات خودرو چاره"});await menu.getByRole("tab",{name:"خدمات تعمیر و نگهداری",exact:true}).click();await menu.getByRole("link",{name:"کارواش سیار",exact:true}).click();await expect(page).toHaveURL(/\/services\/mobile-carwash$/);await expect(page.locator("h1")).toHaveCount(1);
 await page.getByRole("button",{name:"خدمات خودرو چاره",exact:true}).click();await menu.getByRole("tab",{name:"خدمات تعمیر و نگهداری",exact:true}).click();await menu.getByRole("link",{name:"کارواش سیار؛ استفاده از خدمت",exact:true}).click();await expect(page).toHaveURL(/\/panel\?next=/);expect(new URL(page.url()).searchParams.get("next")).toBe("/panel/home?view=service&service=carwash");
});
test("unavailable services can be browsed anonymously without a fabricated transaction",async({page})=>{
 const writes=await mockAccount(page,true);await page.goto("/services/catalog?service=traffic-plan");await expect(page.locator(".catalog-selected h2")).toHaveText("طرح ترافیک");await expect(page.locator(".catalog-selected")).toContainText("هنوز");await expect(page.locator(".customer-portal")).toHaveCount(0);
 await page.locator(".catalog-selected .catalog-use").click();await expect(page).toHaveURL(/\/panel\/service\/traffic-plan$/);await expect(page.getByRole("status")).toContainText("هنوز");expect(writes).toHaveLength(0);
});
