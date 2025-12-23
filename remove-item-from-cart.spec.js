const { chromium } = require("playwright"); // declare only once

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

  // 3. Add first item to cart
  const firstItemButton = await page.$(".inventory_item:nth-child(1) .btn_inventory");
  if (firstItemButton) {
    await firstItemButton.click();
    console.log("✅ First item added to cart");
  } else {
    console.log("⚠️ Add to Cart button not found!");
  }

  // 4. Verify cart count before removal
  const cartBadgeBefore = await page.$(".shopping_cart_badge");
  if (cartBadgeBefore) {
    console.log(`🛒 Items in cart before removal: ${await cartBadgeBefore.textContent()}`);
  } else {
    console.log("🛒 Cart is empty before removal.");
  }

  // 5. Go to cart and remove the item
  await page.click(".shopping_cart_link");
  await page.waitForSelector(".cart_list");
  const removeButton = await page.$(".cart_button");
  if (removeButton) {
    await removeButton.click();
    console.log("🗑️ Item removed from cart");
  } else {
    console.log("⚠️ Remove button not found in cart.");
  }

  // 6. Verify cart count after removal
  await page.waitForTimeout(1000);
  const cartBadgeAfter = await page.$(".shopping_cart_badge");
  if (cartBadgeAfter === null) {
    console.log("✅ Cart is empty after removal.");
  } else {
    console.log(`⚠️ Items in cart after removal: ${await cartBadgeAfter.textContent()}`);
  }

  await browser.close();
})();
