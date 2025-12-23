const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  // 1. Go to SauceDemo
  await page.goto("https://www.saucedemo.com/");

  // 2. Try invalid login
  await page.fill("#user-name", "invalid_user");
  await page.fill("#password", "wrong_password");
  await page.click("#login-button");

  // 3. Wait for error message (optional timeout)
  const errorLocator = await page.$("[data-test='error']");
  if (errorLocator) {
    const errorText = await errorLocator.textContent();
    console.log(`❌ Login failed as expected. Error message: "${errorText}"`);
  } else {
    console.log("⚠️ Error message not found. Something went wrong.");
  }

  await browser.close();
})();
