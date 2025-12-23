# SauceDemo Automation Project

Automated end-to-end testing of [SauceDemo](https://www.saucedemo.com/) using **Playwright**. This project covers a wide range of real-world SQA scenarios including login, add/remove items, cart verification, checkout, sorting, product details, responsiveness, and performance testing.

---

## 🚀 Features

- **Login Validation**
  - Valid and invalid user login scenarios
  - Multi-user login testing

- **Cart Management**
  - Add all products to cart
  - Remove items from cart
  - Verify item count dynamically

- **Product Verification**
  - Check individual product name, price, and description
  - Verify third product name
  - Sort products by price

- **Checkout Flow**
  - Full checkout process automation
  - Validate summary, totals, and order confirmation

- **Responsive Testing**
  - Mobile viewport verification
  - Mobile menu and logout functionality

- **Performance Testing**
  - Measure page load and API response times

---

## 📂 Project Structure
tests/
├─ add-all-products-to-cart.spec.js
├─ example.spec.js
├─ full-checkout-process.js
├─ login-multiple-users.spec.js
├─ remove-item-from-cart.spec.js
├─ responsive-login-logout.js
├─ saucedemo.performance.spec.js
├─ saucedemo.spec.js
├─ sort-products-by-price.spec.js
├─ third-product-name.spec.js
├─ verify-add-to-cart-func.js
├─ verify-cart-item-count.js
├─ verify-first-product-details.js
├─ verify-login-failure.js


---

## 🧑‍💻 How to Run

1. Install dependencies:
```
npm install
npx playwright install

#Run a single test:
node tests/remove-item-from-cart.js

Or use Playwright Test Runner:

npx playwright test tests/add-all-products-to-cart.spec.js --headed


View HTML report (if using Playwright Test):

npx playwright show-report

✨ Notes

Scripts are structured for portfolio and real-world SQA practice.

Supports both desktop and mobile viewports.

All scripts include console logs and error handling for robust testing
```
