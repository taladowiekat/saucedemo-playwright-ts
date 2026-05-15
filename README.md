# SauceDemo Playwright TypeScript Testing Framework

This project is a complete Playwright + TypeScript testing framework for [SauceDemo](https://www.saucedemo.com/).

## Covered Requirements

- Login feature
  - valid user
  - locked out user
  - invalid credentials
  - empty credentials
- Add to cart
  - one item
  - multiple items
  - verify items inside the cart
- Checkout
  - one item
  - multiple items
  - verify successful order completion
- Remove from cart
  - add one item, verify, remove, verify cart is empty
  - add multiple items, remove items one by one, verify cart status
- Sort feature
  - product names from A to Z
  - product prices from high to low
- Page Object Model (POM)
- Fixtures
- Hooks using `beforeEach`
- Parameterized values using `.env`
- Browser storage state so authenticated tests do not repeat login every time
- At least two browsers: Chromium and Firefox
- HTML report, screenshots, videos, and trace on retry

## Project Structure

```text
saucedemo-playwright-ts/
├── fixtures/
│   └── pageFixtures.ts
├── pages/
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── InventoryPage.ts
│   └── LoginPage.ts
├── storage/
│   └── auth.json              # generated automatically, ignored by Git
├── test-data/
│   └── users.ts
├── tests/
│   ├── add-to-cart.spec.ts
│   ├── checkout.spec.ts
│   ├── login.spec.ts
│   ├── remove-from-cart.spec.ts
│   └── sort.spec.ts
├── .env.example
├── .gitignore
├── global-setup.ts
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## Setup

```bash
npm install
npx playwright install
```

Create your `.env` file from the example:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
copy .env.example .env
```

## Run All Tests

```bash
npm test
```

## Run Tests on One Browser

```bash
npm run test:chromium
npm run test:firefox
```

## Run Tests in Headed Mode

```bash
npm run test:headed
```

## Open Playwright UI Mode

```bash
npm run test:ui
```

## Show HTML Report

```bash
npm run report
```

## GitHub Upload Commands

```bash
git init
git add .
git commit -m "Add SauceDemo Playwright testing framework"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/saucedemo-playwright-ts.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Notes

The project uses `global-setup.ts` to log in once and save browser state in `storage/auth.json`. This satisfies the requirement that authenticated tests should not log in repeatedly before every test case. The login tests override storage state so they can test the login page normally.
