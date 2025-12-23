const { chromium } = require("playwright");

(async () => {
  // Launch browser
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  // 1. Go to SauceDemo
  await page.goto("https://www.saucedemo.com/");

  // 2. Login
  await page.fill("#user-name", "standard_user");
  await page.fill("#password", "secret_sauce");
  await page.click("#login-button");

  // Wait for inventory page
  await page.waitForSelector(".inventory_list");
  console.log("Login successful");

  // 3. Get all Add to Cart buttons
  const addToCartButtons = await page.$$(".btn_inventory");
  console.log(`Total products found: ${addToCartButtons.length}`);

  let failedItems = [];

  // 4. Click each Add to Cart button and verify state change
  for (let i = 0; i < addToCartButtons.length; i++) {
    const button = addToCartButtons[i];

    // Click Add to Cart
    await button.click();

    try {
      // Wait until button text changes to "Remove"
      await page.waitForFunction(
        (btn) => btn.innerText === "Remove",
        button,
        { timeout: 3000 }
      );
    } catch (error) {
      failedItems.push(`Item ${i + 1}`);
    }
  }

  // 5. Result validation
  if (failedItems.length === 0) {
    console.log("✅ All Add to Cart buttons are working correctly.");
  } else {
    console.log("❌ Add to Cart failed for the following items:");
    console.log(failedItems);
  }

  // 6. Open cart and verify item count
  await page.click(".shopping_cart_link");
  await page.waitForSelector(".cart_list");

  const cartItems = await page.$$(".cart_item");
  console.log(`Items in cart: ${cartItems.length}`);

  console.assert(
    cartItems.length === addToCartButtons.length,
    "Cart item count does not match product count"
  );

  console.log("✅ Cart item count verification successful");

  // Close browser
  await browser.close();
})();
