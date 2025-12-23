const { chromium } = require("playwright");

(async () => {
  // 1. Launch browser in mobile viewport
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    viewport: { width: 375, height: 667 }, // iPhone X size
  });
  const page = await context.newPage();

  // 2. Go to SauceDemo
  await page.goto("https://www.saucedemo.com/");

  // 3. Login
  await page.fill("#user-name", "standard_user");
  await page.fill("#password", "secret_sauce");
  await page.click("#login-button");

  // Wait for inventory page
  await page.waitForSelector(".inventory_list");

  // 4. Open mobile menu and logout
  const menuButton = await page.$("#react-burger-menu-btn");
  if (menuButton) {
    await menuButton.click();
    await page.waitForSelector("#logout_sidebar_link");
    await page.click("#logout_sidebar_link");
    console.log("✅ Logged out successfully from mobile view.");
  } else {
    console.log("⚠️ Mobile menu button not found. Site might not be responsive.");
  }

  await browser.close();
})();
