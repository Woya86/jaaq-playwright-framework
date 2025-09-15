import { BaseLocators } from '../../../base-models/base-locators';
import { Page, Locator } from 'playwright/test';

export class ScriptPageLocators extends BaseLocators {
  public scriptTab: Locator;

  public googleAnalyticsField: Locator;

  public googleTagManagerField: Locator;

  public cookiesField: Locator;

  public saveAndPublishButton: Locator;

  public contentPublished: Locator;

  constructor(page: Page) {
    super(page);
    this.scriptTab = this.page.getByRole('tab', { name: 'Scripts Settings' });
    this.googleAnalyticsField = this.page.getByLabel('Google Analytics');
    this.googleTagManagerField = this.page.getByLabel('Google Tag Manager');
    this.cookiesField = this.page.getByLabel('Cookies');
    this.saveAndPublishButton = this.page.getByRole('button', { name: 'Save and publish' }).first();
    this.contentPublished = this.page.getByText(new RegExp('Content published'));
  }
}
