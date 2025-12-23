const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://www.saucedemo.com/");
  await page.fill("#user-name", "standard_user");
  await page.fill("#password", "secret_sauce");
  await page.click("#login-button");

  // Wait for products to load
  await page.waitForSelector(".inventory_item");

  // Get all products
  const items = await page.$$(".inventory_item");

  if (items.length >= 3) {
    const thirdItemName = await items[2].textContent(".inventory_item_name");
    console.log("3rd item name is:", thirdItemName);
  } else {
    console.log("Less than 3 products available on the page.");
  }

  await browser.close();
})();
