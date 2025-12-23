const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://www.saucedemo.com/');

  // Step 1: Get all usernames dynamically
  const usernames = await page.$$eval('#login_credentials', nodes => {
    const text = nodes[0].innerText;
    return text
      .split('\n')
      .filter(line => line.trim() !== '' && !line.toLowerCase().includes('accepted'));
  });

  const password = await page.$eval('.login_password', el =>
    el.innerText.split('\n').filter(line => line && !line.toLowerCase().includes('password'))[0]
  );

  console.log('Trying with usernames:', usernames);
  console.log('Using password:', password);

  for (const username of usernames) {
    // Clear cookies before new login attempt (optional but cleaner)
    await context.clearCookies();
    await page.goto('https://www.saucedemo.com/');

    await page.fill('input[data-test="username"]', username);
    await page.fill('input[data-test="password"]', password);
    await page.click('input[data-test="login-button"]');

    try {
      await page.waitForSelector('.inventory_list', { timeout: 5000 });
      console.log(`✅ Login successful for: ${username}`);

      // Logout
      await page.click('#react-burger-menu-btn');
      await page.waitForTimeout(500); // small delay
      await page.click('#logout_sidebar_link');

    } catch (error) {
      const errorText = await page.textContent('[data-test="error"]');
      console.log(`❌ Login failed for: ${username} | Reason: ${errorText}`);
    }
  }

  await browser.close();
})();
