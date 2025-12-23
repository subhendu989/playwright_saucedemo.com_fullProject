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

  // 3. Wait for inventory page
  await page.waitForSelector(".inventory_item");

  // 4. Verify details of the first product
  const itemName = await page.textContent(".inventory_item_name");
  const itemPrice = await page.textContent(".inventory_item_price");
  const itemDescription = await page.textContent(".inventory_item_desc");

  console.log("First product details:");
  console.log(`Name: ${itemName}`);
  console.log(`Price: ${itemPrice}`);
  console.log(`Description: ${itemDescription}`);

  // 5. Optional verification checks (manual assertion)
  if (!itemName || !itemPrice || !itemDescription) {
    console.warn("❌ Some product details are missing!");
  } else {
    console.log("✅ Product details are present and readable.");
  }

  // 6. Add first product to cart
  const addToCartButton = await page.$(".btn_inventory");
  if (addToCartButton) {
    await addToCartButton.click();
    console.log(`✅ ${itemName} added to cart.`);
  } else {
    console.log("❌ Add to Cart button not found!");
  }

  await browser.close();
})();
