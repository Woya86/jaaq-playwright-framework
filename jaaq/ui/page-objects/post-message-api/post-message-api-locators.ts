import { BaseLocators } from '../../base-models/base-locators';
import { Page, FrameLocator, Locator } from '@playwright/test';

export class PostMessageApiLocators extends BaseLocators {
  public iframeElement: FrameLocator;

  public isEmpty: boolean;

  public consoleMessages: string[];

  public experimentSettingsButton: Locator;

  public videoElement: Locator;

  constructor(page: Page) {
    super(page);
    this.isEmpty = false;
    this.consoleMessages = [];
    this.iframeElement = this.page.frameLocator('iframe[title="jaaq-iframe"]');
    this.experimentSettingsButton = this.iframeElement.locator('.Video_videoControlsBtn__wasNh');
    this.videoElement = this.iframeElement.getByText("Sorry, your browser doesn't");
  }
}
