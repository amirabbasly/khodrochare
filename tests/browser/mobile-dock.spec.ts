import {test,expect} from "@playwright/test";
test.beforeEach(async({page})=>{await page.addInitScript(()=>sessionStorage.setItem("khodrochare:welcome-seen:v2","1"));});
test("reference comparison uses three columns and the image wordmark",async({page})=>{
 await page.goto("/");const table=page.locator(".assistance-comparison-table");
 await expect(table.locator("thead th")).toHaveCount(3);await expect(table.locator("tbody tr")).toHaveCount(5);
 for(const row of await table.locator("tbody tr").all())await expect(row.locator("th,td")).toHaveCount(3);
 await expect(table.getByRole("columnheader",{name:"سایر شرکت‌ها",exact:true})).toHaveCount(1);
 await expect(table.locator(".comparison-wordmark")).toHaveAttribute("alt","خودرو چاره");
});
test("mobile preserves desktop section placements, two banners and three review cards",async({page,isMobile})=>{
 await page.goto("/");await expect(page.locator(".home-landing")).toBeVisible();
 const features=page.locator("#services article");const pair=await features.evaluateAll(nodes=>nodes.map(n=>({x:n.getBoundingClientRect().x,y:n.getBoundingClientRect().y})));
 expect(Math.abs(pair[0].y-pair[1].y)).toBeLessThan(2);
 const trust=page.locator("#trust");await trust.scrollIntoViewIfNeeded();
 const art=(await trust.locator(".trust-showcase-art").boundingBox())!,copy=(await trust.locator(".trust-showcase-copy").boundingBox())!;
 expect(art.x+art.width).toBeLessThanOrEqual(copy.x+2);
 const feedback=page.locator("#home-feedback");await feedback.scrollIntoViewIfNeeded();
 const track=feedback.locator(".feedback-track");const count=await track.evaluate(el=>{const rect=el.getBoundingClientRect();return Array.from(el.children).filter(c=>{const box=c.getBoundingClientRect();return box.left>=rect.left-1&&box.right<=rect.right+1;}).length;});expect(count).toBe(isMobile?1:3);
 const contact=page.locator("#contact");await contact.scrollIntoViewIfNeeded();
 const car=(await contact.locator(".contact-rescue-art").boundingBox())!,text=(await contact.locator(".contact-rescue-copy").boundingBox())!;
 expect(car.x).toBeLessThan(text.x);expect(car.y).toBeLessThanOrEqual(text.y+1);
 if(isMobile){for(const section of [trust,feedback,contact])await section.screenshot({path:`coverage/browser/dock-${await section.getAttribute('id')}.png`});}
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
test("image-based bottom navigation stays clear of support and works on temporary pages",async({page,isMobile,request})=>{
 for(const path of ["/friday-market","/car-market","/imports"]){const response=await request.get(path);expect(response.ok()).toBe(true);expect(await response.text()).not.toContain('name="robots" content="noindex');}
 await page.route("https://api.khodrochare.ir/**",route=>route.fulfill({status:401,contentType:"application/json",body:JSON.stringify({error:"Unauthorized"})}));
 await page.goto("/");const dock=page.getByRole("navigation",{name:"ناوبری پایین موبایل"});
 if(!isMobile){await expect(dock).not.toBeVisible();return;}
 await expect(dock).toBeVisible();await expect(dock.getByRole("link")).toHaveCount(2);await expect(dock.locator("img")).toHaveCount(2);await expect(dock.locator("svg")).toHaveCount(0);
 await expect(page.locator(".floating-support")).toBeVisible();
 const support=(await page.locator(".floating-support").boundingBox())!,nav=(await dock.boundingBox())!;expect(support.y+support.height).toBeLessThan(nav.y);
 await dock.getByRole("link",{name:"سوپر اپلیکیشن خودرو چاره",exact:true}).click();await expect(page).toHaveURL(/\/panel$/);await expect(page.locator(".customer-portal")).toBeVisible();await expect(dock).toHaveCount(0);
 await page.setViewportSize({width:320,height:800});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 await page.screenshot({path:"coverage/browser/mobile-dock-320.png"});
});
