import { Page, expect } from 'playwright/test';
import { NewsletterLocators } from './newsletter-locators';
import { BasePage } from '../../../base-models/base-page';
import logger from '../../../../logger';

export class CmsNewsletterPage extends BasePage<NewsletterLocators> {
  constructor(page: Page) {
    super(page, NewsletterLocators);
  }

  async navigateToNewsletterPage(): Promise<void> {
    logger.info('Navigating to newsletter page');
    await this.clickElement(this.locators.moreOptions);
    await this.clickElement(this.locators.newsletterTab);
    logger.info('Navigation complete');
  }

  async turnOnNewsletter(): Promise<void> {
    logger.info('Turning on newsletter');
    await this.clickElement(this.locators.newsletterCheck);
    await this.clickElement(this.locators.saveAndPublishButton);
    await expect(this.locators.contentPublishedMessage.first()).toBeVisible();
    logger.info('Newsletter turned off');
  }
}
