import { Page, Locator, FrameLocator } from '@playwright/test';
import { BaseLocators } from '../../../base-models/base-locators';
import { IVideoData } from '../../../types/data';
import { videoData } from '../../../data/video-data/VideoData';

export class ConversationVideoPlayerLocators extends BaseLocators {
  public videoData: IVideoData;

  public iframe: FrameLocator;

  public playButton: Locator;

  public selectQuestion: Locator;

  public settingsButton: Locator;

  public videoElement: Locator;

  public muteButton: Locator;

  public subtitlesButton: Locator;

  public videoSlider: Locator;

  public experimentQuestionButton: Locator;

  public experimentQuestionApi: Locator;

  public experimentSettingsButton: Locator;

  public experimentPlayButton: Locator;

  public experimentMuteButton: Locator;

  public experimentSubtitlesButton: Locator;

  public experimentPublishedConvQuestionButton: Locator;

  public questionButtonDisplayed: Locator;

  constructor(page: Page) {
    super(page);
    this.videoData = videoData;
    this.iframe = this.page.frameLocator('iframe[title="jaaq-iframe"]');
    this.selectQuestion = this.iframe.locator(`button[name="question"]`).nth(3);
    this.playButton = this.iframe.locator('#videoHolder').getByRole('button').nth(1);
    this.settingsButton = this.iframe.locator('#videoHolder').getByRole('button').first();
    this.experimentSettingsButton = this.iframe.locator('.Video_videoControlsBtn__wasNh');
    this.videoElement = this.iframe.getByText("Sorry, your browser doesn't");
    this.muteButton = this.iframe.locator('#videoHolder').getByRole('button').nth(2);
    this.subtitlesButton = this.iframe.locator('#videoHolder').getByRole('button').nth(3);
    this.videoSlider = this.iframe.getByRole('slider');
    this.experimentQuestionButton = this.page.getByRole('button', {
      name: this.videoData.selectExperimentQuestion
    });
    this.experimentQuestionApi = this.page.getByRole('button', {
      name: this.videoData.selectExperimentQuestionApi
    });
    this.experimentPlayButton = this.iframe.locator('.VideoControls_btnPlay__VMeRc');
    this.experimentMuteButton = this.iframe.locator('.VideoControls_btnMute__WK9hA');
    this.experimentSubtitlesButton = this.iframe.locator('.VideoControls_btnCC__xLCCT');
    this.experimentPublishedConvQuestionButton = this.page.getByRole('button', {
      name: 'Question 3'
    });
    this.questionButtonDisplayed = this.page
      .frameLocator('iframe[title="jaaq-iframe"]')
      .locator('li')
      .filter({ hasText: 'Question 2' });
  }
}
