import {test} from 'node:test';
import assert from 'node:assert/strict';
import {tehranServiceNavigation,tehranAdjacentServices,adjacentTehranServices} from '../../src/content/tehran-service-navigation';
import {persianServiceRoutes} from '../../src/seo/internal-links';
import {readFileSync} from 'node:fs';
test('service discovery points to seven existing canonical owners rather than new doorway combinations',()=>{
 assert.equal(tehranServiceNavigation.length,7);
 assert.equal(new Set(tehranServiceNavigation.map(x=>x.path)).size,7);
 for(const item of tehranServiceNavigation){const route=persianServiceRoutes.find(x=>x.serviceSlug===item.slug);assert.ok(route);assert.equal(item.path,`/تهران/${route.slug}`);assert.ok(item.description.length>30);}
});
test('adjacent decisions are bounded, do not self-link, and resolve to existing services',()=>{
 for(const [slug,targets] of Object.entries(tehranAdjacentServices)){assert.ok(targets.length<=3);assert.equal(new Set(targets).size,targets.length);assert.ok(!targets.includes(slug));assert.equal(adjacentTehranServices(slug).length,targets.length);}
 assert.deepEqual(adjacentTehranServices('unknown'),[]);
});
test('shared CTAs use the website and unsupported headline statistics are absent',()=>{
 const source=readFileSync('src/components/seo/landing-ui.tsx','utf8');assert.doesNotMatch(source,/۱۰۰۰ سفیر|۵۰ هزار سرویس|ثبت درخواست در اپلیکیشن/);assert.match(source,/href="\/امداد-خودرو-آنلاین#online-request"/);
 const depth=readFileSync('src/components/seo/tehran-depth.tsx','utf8');assert.doesNotMatch(depth,/tehranDistricts.slice/);assert.match(depth,/neighborhoods.some/);
});
