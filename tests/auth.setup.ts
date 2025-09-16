import { test as setup } from '../ui/base-models/base-test';
import { loginData } from '../ui/data/login/LoginData';
import { LoginEntry } from '../ui/enums/LoginEnums';
import fs from 'fs';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page, loginPage }) => {
  loginPage.setData(loginData);
  await loginPage.login(LoginEntry.WITHOUT_ORGANIZATION, LoginEntry.LOCAL);
  await page.waitForTimeout(7000);

  let retries = 3;
  while (retries > 0) {
    await page.context().storageState({ path: authFile });
    const storageState = JSON.parse(fs.readFileSync(authFile, 'utf-8'));

    if (storageState.cookies.length > 0 || storageState.origins.length > 0) {
      console.log('Storage state captured successfully.');
      break;
    } else {
      console.log(`Storage state empty, retrying... (${3 - retries + 1})`);
      retries--;
      await page.waitForTimeout(2000);
    }
  }

  if (retries === 0) {
    console.error('Failed to capture storage state after multiple attempts.');
  }
});
