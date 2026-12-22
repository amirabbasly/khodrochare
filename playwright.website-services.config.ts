import {defineConfig} from '@playwright/test';
const port=Number(process.env.WEBSITE_TEST_PORT||3020);
export default defineConfig({
 testDir:'./tests/browser',testMatch:['website-services.spec.ts','website-inquiry.spec.ts','service-request-appearance.spec.ts','website-map-contrast.spec.ts','website-all-services.spec.ts','website-light-support.spec.ts','website-login.spec.ts','website-listing-detail.spec.ts','website-tehran-seo.spec.ts'],workers:1,
 outputDir:'coverage/website-services/browser',reporter:'list',
 use:{baseURL:`http://127.0.0.1:${port}`,serviceWorkers:'block',launchOptions:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,args:['--no-sandbox','--disable-dev-shm-usage']}:{},screenshot:'only-on-failure',trace:'retain-on-failure'},
 projects:[{name:'phone',use:{viewport:{width:390,height:900}}},{name:'tablet',use:{viewport:{width:768,height:1000}}},{name:'desktop',use:{viewport:{width:1440,height:1000}}}],
 webServer:{command:`npm run start -- --hostname 0.0.0.0 --port ${port}`,url:`http://127.0.0.1:${port}`,reuseExistingServer:!process.env.CI,timeout:60000},
});
