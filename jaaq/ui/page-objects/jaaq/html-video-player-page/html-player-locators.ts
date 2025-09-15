import { BaseLocators } from '../../../base-models/base-locators';
import { Page, Locator } from 'playwright';
import { videoData } from '../../../data/video-data/VideoData';
import { IVideoData } from '../../../types/data';

export class HtmlPlayerLocators extends BaseLocators {
  public videoData: IVideoData;

  public creatorLink: Locator;

  public conversationPlayerDisplayed: Locator;

  public conversationTitle: Locator;

  public subtitlesButton: Locator;

  public subtitleBox: Locator;

  public videoElement: Locator;

  public muteButton: Locator;

  public shareButton: Locator;

  constructor(page: Page) {
    super(page);
    this.videoData = videoData;
    this.creatorLink = this.page.getByRole('link', { name: videoData.creatorNameHtml });
    this.conversationPlayerDisplayed = this.page
      .frameLocator('iframe[title="jaaq-iframe"]')
      .locator('#helper-video');
    this.conversationTitle = this.page.getByText(videoData.creatorNameHtml, { exact: true });
    this.subtitlesButton = this.page.getByRole('button', { name: 'captions' });
    this.subtitleBox = this.page.locator('.Captions_captions__kyRAN.Captions_show__3SdzQ');
    this.videoElement = this.page.locator('video');
    this.muteButton = this.page.getByRole('button', { name: 'mute' });
    this.shareButton = this.page.getByRole('button', { name: 'share' });
  }
}
