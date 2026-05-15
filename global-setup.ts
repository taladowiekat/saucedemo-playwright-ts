import { chromium, FullConfig } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

async function globalSetup(config: FullConfig) {
  const baseURL = process.env.BASE_URL || config.projects[0].use.baseURL?.toString() || 'https://www.saucedemo.com/';
  const username = process.env.STANDARD_USER || 'standard_user';
  const password = process.env.PASSWORD || 'secret_sauce';

  fs.mkdirSync(path.join(process.cwd(), 'storage'), { recursive: true });

  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_EXECUTABLE_PATH || undefined
  });
  const page = await browser.newPage();

  await page.goto(baseURL);
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();
  await page.waitForURL('**/inventory.html');

  await page.context().storageState({ path: 'storage/auth.json' });
  await browser.close();
}

export default globalSetup;
