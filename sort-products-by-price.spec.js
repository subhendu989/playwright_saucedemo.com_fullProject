const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  await page.goto("https://www.saucedemo.com/");
  await page.fill("#user-name", "standard_user");
  await page.fill("#password", "secret_sauce");
  await page.click("#login-button");

  await page.waitForSelector(".inventory_item");

  await page.selectOption(".product_sort_container", "lohi");
  await page.waitForTimeout(1000);

  const prices = await page.$$eval(".inventory_item_price", items =>
    items.map(item => parseFloat(item.innerText.replace("$", "")))
  );

  console.log("Product prices:", prices);

  const isSorted = prices.every((price, i) => i === 0 || prices[i - 1] <= price);
  console.log("Sorted by price (low to high):", isSorted);

  await browser.close();
})();
