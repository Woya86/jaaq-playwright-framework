import { Page, Locator, expect } from 'playwright/test';
import logger from '../../../../logger';
import { BasePage } from '../../../base-models/base-page';
import { ScriptPageLocators } from './script-page-locators';
import { ICmsData } from '../../../types/data';

export class CmsScriptPage extends BasePage<ScriptPageLocators, ICmsData> {
  constructor(page: Page) {
    super(page, ScriptPageLocators);
  }

  async navigateToScriptSettings(): Promise<void> {
    logger.info('Navigating to script settings');
    await this.clickElement(this.locators.scriptTab);
    await expect(this.locators.googleAnalyticsField).toBeVisible();
    logger.info('Navigated to script settings');
  }

  async editScriptSettings(): Promise<void> {
    logger.info('Editing script settings');
    await this.fillElement(this.locators.googleAnalyticsField, this.data.cmsGoogleAnalytics);
    await this.fillElement(this.locators.googleTagManagerField, this.data.cmsGoogleTagManager);
    await this.fillElement(this.locators.cookiesField, this.data.cmsCookies);
    logger.info('Scrip settings edited');
  }

  async saveAndPublish(): Promise<void> {
    logger.info('Saving changes');
    await this.clickElement(this.locators.saveAndPublishButton);
    await expect(this.locators.contentPublished).toBeVisible();
    logger.info('Changes saved');
  }
}
