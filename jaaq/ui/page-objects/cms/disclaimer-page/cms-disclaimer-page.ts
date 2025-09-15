import { Page, expect } from 'playwright/test';
import logger from '../../../../logger';
import { BasePage } from '../../../base-models/base-page';
import { DisclaimerPageLocators } from './disclaimer-page-locators';
import { ICmsData } from '../../../types/data';

export class CmsDisclaimerPage extends BasePage<DisclaimerPageLocators, ICmsData> {
  constructor(page: Page) {
    super(page, DisclaimerPageLocators);
  }

  async navigateToDisclaimerPage(): Promise<void> {
    logger.info('Navigating to disclaimer page...');
    await this.clickElement(this.locators.disclaimerButton);
    logger.info('Navigated to disclaimer page...');
  }

  async editDisclaimerSettings(): Promise<void> {
    await this.navigateToDisclaimerPage();
    await this.fillElement(this.locators.disclaimerTitle, this.data.disclaimer.disclaimerTitle);
    await this.fillElement(this.locators.disclaimerText, this.data.disclaimer.disclaimerText);
    await this.clickElement(this.locators.addContentButton);
    await this.fillElement(this.locators.urlField, this.data.disclaimer.disclaimerUrl);
    await this.locators.youtubeIcon.waitFor();
    await this.locators.youtubeIcon.selectOption('string:youtube');
    await this.fillElement(this.locators.networkText, this.data.disclaimer.networkText);
    await this.clickElement(this.locators.addDisclaimerLink);
    await this.fillElement(this.locators.addUrl, this.data.disclaimer.addUrl);
    await this.fillElement(this.locators.urlValue, this.data.disclaimer.urlValue);
    await this.fillElement(this.locators.linkTitle, this.data.disclaimer.linkTitle);
    await this.clickElement(this.locators.newTabCheckbox);
    await this.clickElement(this.locators.expandSitesButton);
    await this.clickElement(this.locators.expandCmsWebsiteButton);
    await this.clickElement(this.locators.expandPagesButton);
    await this.clickElement(this.locators.expandChildPagesButton);
    await this.clickElement(this.locators.privacyAndPolicyPage);
    await this.clickElement(this.locators.selectMedia);
    await this.clickElement(this.locators.newSiteImg);
    await this.clickElement(this.locators.jaaqOrgImg);
    await this.clickElement(this.locators.coffeeCupImg);
    await this.clickElement(this.locators.selectButton);
    await this.clickElement(this.locators.submitButton);
    await this.clickElement(this.locators.saveAndPublishButton);
    await expect(this.locators.contentPublishedMessage).toBeVisible();
  }
}
