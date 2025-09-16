import { Page } from 'playwright';

export const isMobileChrome = async (page: Page): Promise<boolean> => {
  const userAgent = await page.evaluate(() => navigator.userAgent);
  return /Chrome/i.test(userAgent) && /Mobile/i.test(userAgent);
};
