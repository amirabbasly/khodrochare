import {test,expect} from "@playwright/test";
test.beforeEach(async({page})=>{await page.addInitScript(()=>sessionStorage.setItem("khodrochare:welcome-seen:v2","1"));});
test("marketplace links remain available alongside assistance navigation",async({page,isMobile})=>{
 await page.goto("/");
 if(isMobile)await page.getByRole("button",{name:"باز کردن منوی اصلی"}).click();
 const nav=page.getByRole("navigation",{name:isMobile?"منوی موبایل":"منوی اصلی",exact:true});
 await expect(nav.getByRole("button",{name:"امداد خودرو",exact:true})).toBeVisible();
 await nav.getByRole("button",{name:"جمعه بازار لوازم یدکی",exact:true}).click();
 await expect(nav.locator('a[href="/friday-market"]').first()).toBeVisible();
 await nav.getByRole("button",{name:"تالار خودرو",exact:true}).click();
 await nav.getByRole("link",{name:"تالار خرید و فروش خودرو",exact:true}).click();
 await expect(page).toHaveURL(/car-market/);await expect(page.locator("h1")).toHaveText("خرید و فروش خودرو با طرح فروش تضمینی ۲۴ ساعته");
 await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content",/^index, follow/);
 if(isMobile)await expect(page.locator("#mobile-navigation")).toHaveAttribute("aria-hidden","true");
});
