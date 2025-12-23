const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  // 1. Go to SauceDemo
  await page.goto("https://www.saucedemo.com/");

  // 2. Login
  await page.fill("#user-name", "standard_user");
  await page.fill("#password", "secret_sauce");
  await page.click("#login-button");

  // Wait for inventory to load
  await page.waitForSelector(".inventory_item");

  // 3. Add first two items to cart
  const firstItemButton = await page.$(".inventory_item:nth-child(1) .btn_inventory");
  const secondItemButton = await page.$(".inventory_item:nth-child(2) .btn_inventory");

  if (firstItemButton) {
    await firstItemButton.click();
    console.log("✅ First item added to cart");
  }

  if (secondItemButton) {
    await secondItemButton.click();
    console.log("✅ Second item added to cart");
  }

  // 4. Open cart
  await page.click(".shopping_cart_link");
  await page.waitForSelector(".cart_list");
  console.log("🛒 Cart opened");

  // 5. Proceed to checkout
  await page.click("#checkout");
  await page.fill("#first-name", "John");
  await page.fill("#last-name", "Doe");
  await page.fill("#postal-code", "12345");
  await page.click("#continue");

  // 6. Verify checkout summary
  await page.waitForSelector(".summary_subtotal_label");
  const itemTotal = await page.textContent(".summary_subtotal_label");
  console.log(`💰 Item total: ${itemTotal}`);

  // 7. Finish purchase
  await page.click("#finish");
  await page.waitForSelector(".complete-header");
  const confirmationMessage = await page.textContent(".complete-header");
  console.log(`🎉 Order confirmation: ${confirmationMessage}`);

  await browser.close();
})();
