import { Locator, Page } from 'playwright/test';

export async function retryClick(
  page: Page,
  buttonElement: Locator,
  maxAttempts: number = 2
): Promise<void> {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      await page.waitForTimeout(500);
      await buttonElement.waitFor();
      await buttonElement.click();
      return;
    } catch (error) {
      console.log(`Click attempt ${attempt} failed: ${error}`);
    }
  }
  throw new Error(`Failed to click element after ${maxAttempts} attempts.`);
}
