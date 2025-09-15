import { Page } from 'playwright';

export const isMobileSafari = async (page: Page): Promise<boolean> => {
  const userAgent = await page.evaluate(() => navigator.userAgent);
  return /WebKit/i.test(userAgent) && /Mobile/i.test(userAgent);
};
