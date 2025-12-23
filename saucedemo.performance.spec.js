const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  // Measure page load time
  const startTime = Date.now();
  await page.goto("https://www.saucedemo.com/", { waitUntil: "load" });
  const loadTime = Date.now() - startTime;

  console.log(`Login page loaded in ${loadTime} ms`);

  // Measure cart load time
  await page.fill("#user-name", "standard_user");
  await page.fill("#password", "secret_sauce");
  await page.click("#login-button");

  const cartStartTime = Date.now();
  await page.click(".shopping_cart_link");
  await page.waitForSelector(".cart_list");
  const cartLoadTime = Date.now() - cartStartTime;

  console.log(`Cart page loaded in ${cartLoadTime} ms`);

  await browser.close();
})();
