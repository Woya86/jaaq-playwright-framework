import { Page } from 'playwright';

export const isMozillaFirefox = async (page: Page): Promise<boolean> => {
  const userAgent = await page.evaluate(() => navigator.userAgent);
  return /Firefox/i.test(userAgent);
};
