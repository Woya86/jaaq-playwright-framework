import { Page } from 'playwright';

export const isExperiment = async (page: Page): Promise<void> => {
  if (await page.getByRole('button', { name: 'View All Answers' }).isVisible({ timeout: 4000 })) {
    await page.getByRole('button', { name: 'View All Answers' }).waitFor();
    await page.getByRole('button', { name: 'View All Answers' }).click();
  }
};
