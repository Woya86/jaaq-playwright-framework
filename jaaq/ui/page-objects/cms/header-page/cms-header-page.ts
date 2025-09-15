import { Page, expect } from 'playwright/test';
import logger from '../../../../logger';
import { BasePage } from '../../../base-models/base-page';
import { HeaderPageLocators } from './header-page-locators';
import { ICmsData } from '../../../types/data';

export class CmsHeaderPage extends BasePage<HeaderPageLocators, ICmsData> {
  constructor(page: Page) {
    super(page, HeaderPageLocators);
  }

  async editHeaderAndFooterSettings(): Promise<void> {
    await this.navigateToHeaderAndFooterPage();
    await this.editBackgroundColor();
    await this.addMenuItem();
  }

  async navigateToHeaderAndFooterPage(): Promise<void> {
    logger.info('Navigating to Header and footer settings');
    await this.clickElement(this.locators.headerTabButton);
    logger.info('Navigated to Header and footer settings');
  }

  async editBackgroundColor(): Promise<void> {
    logger.info('Editing background color');
    await this.clickElement(this.locators.backgroundColor);
    await this.fillElement(this.locators.backgroundColorField, this.data.header.backgroundColor);
    await this.clickElement(this.locators.chooseButton);
    logger.info('Edited background color');
  }

  async addMenuItem(): Promise<void> {
    logger.info('Adding menu item');
    await this.clickElement(this.locators.addButton);
    await this.fillElement(this.locators.urlField, this.data.header.url);
    await this.fillElement(this.locators.keyValueField, this.data.header.url);
    await this.fillElement(this.locators.linkTitleField, this.data.header.linkTitle);
    await this.clickElement(this.locators.newWindowCheckbox);
    await this.page.waitForTimeout(500);
    await this.clickElement(this.locators.expandSitesButton);
    await this.page.waitForTimeout(500);
    await this.clickElement(this.locators.expandCmsWebsiteButton);
    await this.page.waitForTimeout(500);
    await this.clickElement(this.locators.expandPagesButton);
    await this.clickElement(this.locators.selectHomePage);
    await this.clickElement(this.locators.submitButton);
    await this.fillElement(this.locators.footerText, this.data.header.footerText);
    await this.clickElement(this.locators.addFooterColumn);
    await this.clickElement(this.locators.footerTitleInput);
    await this.fillElement(this.locators.footerTitleInput, this.data.header.columnText);
    await this.clickElement(this.locators.addUrlFooter);
    await this.fillElement(this.locators.addUrlFooterValue, this.data.header.footerUrl);
    await this.fillElement(this.locators.footerUrlValue, this.data.header.footerUrlValue);
    await this.fillElement(this.locators.linkTitleFooter, this.data.header.footerTitleLink);
    await this.clickElement(this.locators.newWindowCheckbox);
    await this.page.waitForTimeout(500);
    await this.clickElement(this.locators.expandSitesButton);
    await this.page.waitForTimeout(500);
    await this.clickElement(this.locators.expandCmsWebsiteButton);
    await this.page.waitForTimeout(500);
    await this.clickElement(this.locators.expandPagesButton);
    await this.clickElement(this.locators.selectAboutUsPage);
    await this.clickElement(this.locators.submitButton);
    await this.clickElement(this.locators.subscriptionFormCheck);
    await this.clickElement(this.locators.saveAndPublishButton);
    await expect(this.locators.contentPublishedMessage).toBeVisible();
    logger.info('Menu item added');
  }

  async addFooterLinkForNewPage(): Promise<void> {
    logger.info('Adding footer link for the new page');
    await this.clickElement(this.locators.selectCmsWebsite);
    await this.navigateToHeaderAndFooterPage();
    await this.clickElement(this.locators.deleteFooterColumn);
    await this.clickElement(this.locators.confirmFooterColumnDelete);
    await this.clickElement(this.locators.addFooterColumn);
    await this.clickElement(this.locators.footerTitleInput);
    await this.fillElement(this.locators.footerTitleInput, this.data.header.footerTitle);
    await this.clickElement(this.locators.addUrlFooter);
    await this.clickElement(this.locators.newWindowCheckbox);
    await this.clickElement(this.locators.expandSitesButton, 500);
    await this.clickElement(this.locators.expandCmsWebsiteButton, 500);
    await this.clickElement(this.locators.expandPagesButton, 500);
    await this.clickElement(this.locators.selectTestPage, 500);
    await this.clickElement(this.locators.submitButton, 500);
    await this.clickElement(this.locators.saveAndPublishButton, 500);
    await expect(this.locators.contentPublishedMessage).toBeVisible();
    logger.info('Footer link added');
  }
}
