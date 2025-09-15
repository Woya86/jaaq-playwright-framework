import { Locator, Page, expect } from 'playwright/test';
import { ConversationVideoPlayerLocators } from './conversation-video-player-locators';
import { retryClick } from '../../../utils/elements/retry-clicks';
import { BasePage } from '../../../base-models/base-page';
import logger from '../../../../logger';
import { IVideoData } from '../../../types/data';
import { isVideoMuted } from '../../../utils/video-player/video-player-actions';
import { isVideoPaused } from '../../../utils/video-player/video-player-actions';
import { isVideoWithSubtitles } from '../../../utils/video-player/video-player-actions';
import { isSliderRewindingVideo } from '../../../utils/video-player/video-player-actions';
import { conversationData } from '../../../data/conversation/ConversationData';
import { TIMEOUT } from 'dns';

export class ConversationVideoPlayer extends BasePage<ConversationVideoPlayerLocators, IVideoData> {
  constructor(page: Page) {
    super(page, ConversationVideoPlayerLocators);
  }

  async verifyVideoPlayOnSelectQuestion(): Promise<void> {
    logger.info('Verifying video play on selected question');
    await this.selectQuestionClick();
    await this.settingsButtonClick();
    expect(await isVideoPaused(this.page, this.locators.videoElement)).toBeFalsy();
    logger.info('Video played successfully');
  }

  async verifyVideoIsPlaying(): Promise<void> {
    logger.info('Verifying video play');
    await this.selectQuestionClick();
    await this.settingsButtonClick();
    await this.playButtonClick();
    expect(await isVideoPaused(this.page, this.locators.videoElement)).toBeTruthy();
    await this.playButtonClick();
    expect(await isVideoPaused(this.page, this.locators.videoElement)).toBeFalsy();
    logger.info('Video played successfully');
  }

  async verifyVideoIsPaused(): Promise<void> {
    logger.info('Verifying video paused');
    await this.selectQuestionClick();
    await this.settingsButtonClick();
    await this.playButtonClick();
    expect(await isVideoPaused(this.page, this.locators.videoElement)).toBeTruthy();
    logger.info('Video paused successfully');
  }

  async verifyVideoIsMuted(): Promise<void> {
    logger.info('Verifying video is muted');
    await this.selectQuestionClick();
    await this.settingsButtonClick();
    await this.muteButtonClick();
    expect(await isVideoMuted(this.page, this.locators.videoElement)).toBeTruthy();
    logger.info('Video is muted successfully');
  }

  async verifyVideoIsUnmuted(): Promise<void> {
    logger.info('Verifying video is unmuted');
    await this.selectQuestionClick();
    await this.settingsButtonClick();
    await this.muteButtonClick();
    expect(await isVideoMuted(this.page, this.locators.videoElement)).toBeTruthy();
    await this.muteButtonClick();
    expect(await isVideoMuted(this.page, this.locators.videoElement)).toBeFalsy();
    logger.info('Video is unmuted successfully');
  }

  async verifyVideoIsWithSubtitles(): Promise<void> {
    logger.info('Verifying video is with subtitles');
    await this.selectQuestionClick();
    await this.settingsButtonClick();
    await this.subtitlesButtonClick();
    expect(await isVideoWithSubtitles(this.page, this.locators.videoElement)).toBeTruthy();
    logger.info('Video is with subtitles');
  }

  async verifyVideoIsWithoutSubtitles(): Promise<void> {
    logger.info('Verifying video is without subtitles');
    await this.selectQuestionClick();
    await this.settingsButtonClick();
    await this.subtitlesButtonClick();
    expect(await isVideoWithSubtitles(this.page, this.locators.videoElement)).toBeTruthy();
    await this.subtitlesButtonClick();
    expect(await isVideoWithSubtitles(this.page, this.locators.videoElement)).toBeFalsy();
    logger.info('Video is without subtitles');
  }

  async verifySliderMovement(): Promise<void> {
    logger.info('Verifying slider is working');
    await this.selectQuestionClick();
    await this.settingsButtonClick();
    await this.fillElement(this.locators.videoSlider, this.data.timeStampForRewind);
    expect(
      await isSliderRewindingVideo(
        this.page,
        this.locators.videoSlider,
        this.data.timeStampForRewind
      )
    ).toBeTruthy();
    logger.info('Slider is working as expected');
  }

  private async selectQuestionClick(): Promise<void> {
    await this.page.waitForTimeout(2500);
    await this.clickElement(this.locators.selectQuestion);
    await this.page.waitForTimeout(2000);
    while(await isVideoPaused(this.page, this.locators.videoElement)){
      await this.clickElement(this.locators.playButton);
      await this.page.waitForTimeout(2000);
    }
    
    
    // const firefox = await isMozillaFirefox(this.page);
    // if (firefox) {
    //   await this.page.waitForTimeout(2500);
    // }
    // else{
    //   await this.page.waitForTimeout(1000)
    // }
  }

  private async settingsButtonClick(): Promise<void> {
    await this.hoverOverIframe(this.locators.videoElement)
    if (await this.locators.experimentSettingsButton.isVisible()) {
      await this.clickElement(this.locators.experimentSettingsButton);
    } else {
      await this.clickElement(this.locators.settingsButton);
    }
  }

  private async playButtonClick(): Promise<void> {
    if (await this.locators.experimentPlayButton.isVisible()) {
      await this.clickElement(this.locators.experimentPlayButton);
    } else {
      await this.clickElement(this.locators.playButton);
    }
  }

  private async muteButtonClick(): Promise<void> {
    if (await this.locators.experimentMuteButton.isVisible()) {
      await this.clickElement(this.locators.experimentMuteButton);
    } else {
      await this.clickElement(this.locators.muteButton);
    }
  }

  private async subtitlesButtonClick(): Promise<void> {
    if (await this.locators.experimentSubtitlesButton.isVisible()) {
      await this.clickElement(this.locators.experimentSubtitlesButton);
    } else {
      await this.clickElement(this.locators.subtitlesButton);
    }
  }

  async verifyPublishedConvVideoIsPlayed(): Promise<void> {
    logger.info('Verifying published video is playing');
    await this.page.waitForTimeout(1000);
    await this.page.reload();
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(3000);

    if (await this.locators.experimentPublishedConvQuestionButton.isVisible()) {
      await retryClick(this.page, this.locators.experimentPublishedConvQuestionButton);
    }

    let retries = 0;
    const maxRetries = 4;

    while (retries < maxRetries) {
      if (await this.locators.experimentSettingsButton.isVisible()) {
        break;
      }

      if (await this.locators.questionButtonDisplayed.isVisible()) {
        await this.locators.questionButtonDisplayed.click();
      } else {
        await this.locators.questionButtonDisplayed.waitFor();
        await this.locators.questionButtonDisplayed.click();
      }

      await this.page.waitForTimeout(3000);
      retries++;
    }

    if (!(await this.locators.experimentSettingsButton.isVisible())) {
      throw new Error('Experiment settings button did not become visible after retries');
    }

    expect(await isVideoPaused(this.page, this.locators.videoElement)).toBeFalsy();
    logger.info('Published video is playing');
  }

  async verifyVideoReferences(): Promise<void> {
    const page1Promise = this.page.waitForEvent('popup');
    await this.page
      .locator('iframe[title="jaaq-iframe"]')
      .contentFrame()
      .getByRole('link', { name: 'Video reference' })
      .click();
    const page1 = await page1Promise;
    await page1.waitForURL(conversationData.conversationGlobalButtonUrl);
    await page1.close();
    await this.page
      .locator('iframe[title="jaaq-iframe"]')
      .contentFrame()
      .getByRole('button', { name: 'Question 1' })
      .click();
    const page2Promise = this.page.waitForEvent('popup');
    await this.page
      .locator('iframe[title="jaaq-iframe"]')
      .contentFrame()
      .getByText('Demo Question Buttonquestion')
      .click();
    const page2 = await page2Promise;
    await page2.waitForURL(conversationData.conversationQuestionButtonUrlo);
    await page2.close();
  }

  async setFeedbackOnQuestion(): Promise<void> {
    await this.page.pause();
  }

  async hoverOverIframe(locator: Locator): Promise<void> {
    await locator.hover()
  }
}
