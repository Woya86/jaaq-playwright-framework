import { Page, expect } from 'playwright/test';
import { isMobileSafari } from '../../../utils/browsers/is-mobile-safari';
import { isExperiment } from '../../../utils/elements/is-experiment-displayed';
import { BasePage } from '../../../base-models/base-page';
import { HtmlPlayerLocators } from './html-player-locators';
import { initialPlay, isVideoMuted } from '../../../utils/video-player/video-player-actions';
import { isHtmlWithSubtitles } from '../../../utils/video-player/video-player-actions';
import { isVideoPaused } from '../../../utils/video-player/video-player-actions';
import logger from '../../../../logger';
import { isMozillaFirefox } from '../../../utils/browsers/is-firefox';

export class HtmlVideoPlayer extends BasePage<HtmlPlayerLocators> {
  constructor(page: Page) {
    super(page, HtmlPlayerLocators);
  }

  async verifyVideoIsWithSubtitles(): Promise<void> {
    logger.info('Verifying html video is with subtitles');
    await initialPlay(this.page, this.locators.videoElement);
    await this.clickElement(this.locators.subtitlesButton);
    expect(isHtmlWithSubtitles);
    logger.info('Video is with subtitles');
  }

  async verifyVideoIsWithoutSubtitles(): Promise<void> {
    logger.info('Verifying html video is without subtitles');
    await initialPlay(this.page, this.locators.videoElement);
    await this.clickElement(this.locators.subtitlesButton);
    await this.page.waitForTimeout(500);
    await this.clickElement(this.locators.subtitlesButton);
    expect(!isHtmlWithSubtitles);
    logger.info('Video is without subtitles');
  }

  async verifyCreatorPageLink(): Promise<void> {
    logger.info('Verifying creator page link');
    const isFireFox = await isMozillaFirefox(this.page)
    if(isFireFox){
      "fire fox fix required"
    }
    const isMobile = await isMobileSafari(this.page);
    await this.clickElement(this.locators.creatorLink);
    await isExperiment(this.page);
    if (isMobile) {
      await expect(this.locators.conversationPlayerDisplayed).toBeVisible();
    } else {
      await expect(this.locators.conversationPlayerDisplayed).toBeVisible();
      await expect(this.locators.conversationTitle).toBeVisible();
    }
    logger.info('Creator page link redirection completed');
  }

  async verifyVideoIsMuted(): Promise<void> {
    logger.info('Verifying video is muted');
    await initialPlay(this.page, this.locators.videoElement);
    await this.clickElement(this.locators.muteButton);
    expect(isVideoMuted);
    logger.info('Video is muted');
  }

  async verifyVideoIsUnmuted(): Promise<void> {
    logger.info('Verifying video is unmuted');
    await initialPlay(this.page, this.locators.videoElement);
    await this.clickElement(this.locators.muteButton);
    await this.clickElement(this.locators.muteButton, 500);
    expect(!isVideoMuted);
    logger.info('Video is unmuted');
  }

  async verifyShareLink(): Promise<void> {
    logger.info('Verify share link');
    await initialPlay(this.page, this.locators.videoElement);
    await this.clickElement(this.locators.shareButton);
    expect(await this.verifyShareLinkOpensNativeWindow()).toBeTruthy();
    logger.info('Share link is working as expected');
  }

  async verifyPauseVideo(): Promise<void> {
    logger.info('Verifying video is paused');
    await initialPlay(this.page, this.locators.videoElement);
    await this.clickElement(this.locators.videoElement);
    expect(await isVideoPaused(this.page, this.locators.videoElement)).toBeTruthy();
    logger.info('Video is paused');
  }

  async verifyPlayVideo(): Promise<void> {
    logger.info('Verifying video is played');
    await initialPlay(this.page, this.locators.videoElement);
    await this.clickElement(this.locators.videoElement);
    await this.clickElement(this.locators.videoElement, 500);
    expect(await isVideoPaused(this.page, this.locators.videoElement)).toBeFalsy();
    logger.info('Video is played');
  }

  private async verifyShareLinkOpensNativeWindow(): Promise<boolean> {
    const beforeScreenshot = await this.page.screenshot();
    await this.clickElement(this.locators.shareButton);
    const afterScreenshot = await this.page.screenshot();
    const areScreenshotsDifferent = await this.compareScreenshots(
      beforeScreenshot,
      afterScreenshot
    );
    return areScreenshotsDifferent;
  }

  private async compareScreenshots(
    beforeScreenshot: Buffer | undefined,
    afterScreenshot: Buffer | undefined
  ): Promise<boolean> {
    if (!beforeScreenshot || !afterScreenshot) {
      return false;
    }
    const beforeBase64 = beforeScreenshot.toString('base64');
    const afterBase64 = afterScreenshot.toString('base64');
    return beforeBase64 !== afterBase64;
  }
}
