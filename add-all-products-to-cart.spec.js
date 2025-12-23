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

  // Wait until inventory page loads
  await page.waitForSelector(".inventory_list");
  console.log("Login successful");

  // 3. Locate all "Add to Cart" buttons
  const addToCartButtons = await page.$$("button.btn_inventory");
  console.log(`Found ${addToCartButtons.length} products`);

  // 4. Click all "Add to Cart" buttons
  for (const button of addToCartButtons) {
    await button.click();
    await page.waitForTimeout(500); // small delay
  }

  console.log("All products added to cart");

  // 5. Open cart
  await page.click(".shopping_cart_link");
  await page.waitForSelector(".cart_list");

  // 6. Verify cart items count
  const cartItems = await page.$$(".cart_item");
  console.log(`Items in cart: ${cartItems.length}`);

  console.assert(
    cartItems.length === addToCartButtons.length,
    "Cart item count does not match product count"
  );

  console.log("Cart verification successful");

  // 7. Close browser
  await browser.close();
})();
