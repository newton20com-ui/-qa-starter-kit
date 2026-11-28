// eslint-disable-next-line @typescript-eslint/no-require-imports -- CommonJS Playwright runner.
const { test, expect } = require('@playwright/test');
// eslint-disable-next-line @typescript-eslint/no-require-imports -- Local QA helper.
const { environment } = require('./qa-helpers.cjs');
const routes = ['/']; // Add actual public routes from the target app.
for (const path of routes) {
  for (const width of [320,360,390,768,1280]) {
    test('public route '+path+' at '+width+'px', async ({page}) => {
      const {base}=environment();
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.setViewportSize({width,height:800});
      const response=await page.goto(base+path,{waitUntil:'load'});
      expect(response.status()).toBe(200);
      await expect(page.getByRole('heading',{level:1}).first()).toBeVisible();
      await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3)).toBeTruthy();
      expect(errors).toEqual([]);
    });
  }
}
