import { Page } from 'playwright';

export async function slowScrollToBottom(
  page: Page,
  step: number = 100,
  delay: number = 100
): Promise<void> {
  let scrollHeight = await page.evaluate(() => document.body.scrollHeight);
  let currentPosition = 0;

  while (currentPosition < scrollHeight) {
    currentPosition += step;
    await page.evaluate((position) => window.scrollTo(0, position), currentPosition);
    await page.waitForTimeout(delay);

    const newScrollHeight = await page.evaluate(() => document.body.scrollHeight);
    if (newScrollHeight > scrollHeight) {
      scrollHeight = newScrollHeight;
    }
  }
}
