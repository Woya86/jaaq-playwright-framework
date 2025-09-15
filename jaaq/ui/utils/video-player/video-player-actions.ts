import { Locator, Page, expect } from 'playwright/test';
import { isMozillaFirefox } from '../browsers/is-firefox';
import logger from '../../../logger';

export async function isVideoPaused(page: Page, locator: Locator): Promise<boolean> {
  await page.waitForTimeout(2000);
  return await locator.evaluate((video: HTMLVideoElement) => video.paused);
}

export async function isVideoRewinding(page: Page, locator: Locator): Promise<boolean> {
  await page.waitForTimeout(1000);
  return await locator.evaluate(async (video: HTMLVideoElement) => {
    video.play();
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return video.currentTime < video.duration;
  });
}

export async function isVideoMuted(page: Page, locator: Locator): Promise<boolean> {
  await page.waitForTimeout(1000);
  return await locator.evaluate((video: HTMLVideoElement) => video.muted);
}

export async function isVideoWithSubtitles(page: Page, locator: Locator): Promise<boolean> {
  await page.waitForTimeout(1000);
  return await locator.evaluate(() => {
    const subtitlesContainer = document.querySelector('.Video_textContainer__ss48J');

    if (subtitlesContainer) {
      const textContent = subtitlesContainer.textContent;
      if (textContent !== null) {
        const trimmedContent = textContent.trim();
        return trimmedContent.length > 0;
      }
    }
    return false;
  });
}

export async function isSliderRewindingVideo(
  page: Page,
  locator: Locator,
  timeStamp: string
): Promise<boolean> {
  const changedValue = parseFloat(timeStamp);
  const currentValue = parseFloat(await locator.inputValue());
  const tolerance = 2;
  const isWithTolerance = Math.abs(currentValue - changedValue) <= tolerance;
  return isWithTolerance;
}

export async function initialPlay(page: Page, locator: Locator): Promise<void> {
  const startTime = Date.now();

  while (Date.now() - startTime < 60000) {
    if (!(await isVideoPaused(page, locator))) {
      return;
    }
    await page.waitForTimeout(1000);
  }
}

export async function isInitialPlay(locator: Locator): Promise<boolean> {
  return await locator.evaluate((video: HTMLVideoElement) => video.played.length > 0);
}

export async function isHtmlWithSubtitles(page: Page, locator: Locator): Promise<void> {
  const isFirefox = await isMozillaFirefox(page);
  if (isFirefox) {
    logger.info('Test disabled for Mozilla Firefox due to unresolved issue (reported)');
  } else {
    try {
      const isVisible = await locator.isVisible({ timeout: 1000 });
      let count = 0;
      while (!isVisible || count < 3) {
        expect(isVisible).toBeTruthy();
        await page.waitForTimeout(500);
        count++;
      }
      expect(isVisible).toBeTruthy();
    } catch (error) {
      logger.error(`Error checking visibility of locator: ${locator}. Error: ${error}`);
      throw error;
    }
  }
}
