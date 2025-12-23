const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  // Go to SauceDemo
  await page.goto("https://www.saucedemo.com/");

  // Login
  await page.fill("#user-name", "standard_user");
  await page.fill("#password", "secret_sauce");
  await page.click("#login-button");

  await page.waitForSelector(".inventory_list");

  // Check cart badge
  const cartBadge = await page.$(".shopping_cart_badge");

  let numberOfItemsInCart = 0;

  if (cartBadge) {
    const cartBadgeText = await cartBadge.textContent();
    numberOfItemsInCart = parseInt(cartBadgeText, 10);
    console.log(`🛒 Items in cart: ${numberOfItemsInCart}`);
  } else {
    console.log("🛒 Cart is empty (0 items)");
  }

  await browser.close();
})();
