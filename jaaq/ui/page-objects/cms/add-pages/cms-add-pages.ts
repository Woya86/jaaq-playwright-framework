import { Page, expect } from 'playwright/test';
import logger from '../../../../logger';
import { AddPagesLocators } from './add-pages-locators';
import { BasePage } from '../../../base-models/base-page';
import { ICmsData } from '../../../types/data';

export class CmsAddPages extends BasePage<AddPagesLocators, ICmsData> {
  constructor(page: Page) {
    super(page, AddPagesLocators);
  }

  async navigateToAddPages(): Promise<void> {
    await this.clickElement(this.locators.expandVegaCmsButton);
    await this.clickElement(this.locators.expandPagesButton);
    await this.page.waitForTimeout(1500);
    await expect(this.locators.homePageLocator).toBeVisible();
  }

  async addNewPages(): Promise<void> {
    logger.info('Adding new page');
    await this.navigateToAddPages();
    await this.clickElement(this.locators.createNewPageButton);
    await this.clickElement(this.locators.simpleTextPage);
    await this.fillElement(this.locators.enterNameField, this.data.newPage.pageName);
    await this.fillElement(this.locators.titleField, this.data.newPage.pageTitle);
    await this.clickElement(this.locators.paragraphField);
    await this.locators.paragraphField.fill(this.data.newPage.paragraphField);
    await this.clickElement(this.locators.seoTabButton);
    await this.fillElement(this.locators.seoTitleField, this.data.newPage.seoTitle);
    await this.fillElement(this.locators.seoDescriptionField, this.data.newPage.seoDescription);
    await this.clickElement(this.locators.seoKeywordField);
    await this.fillElement(this.locators.seoKeywordInputField, this.data.newPage.seoKeyword);
    await this.clickElement(this.locators.openGraphTabButton);
    await this.fillElement(this.locators.openGraphTitle, this.data.newPage.openGraphTitle);
    await this.locators.openGraphDescription.fill(this.data.newPage.graphDescription, {
      force: true
    });
    await this.clickElement(this.locators.selectImage);
    await this.clickElement(this.locators.newSiteImg);
    await this.clickElement(this.locators.jaaqOrgImg);
    await this.clickElement(this.locators.coffeeCupImg);
    await this.clickElement(this.locators.selectButton);
    await this.clickElement(this.locators.saveAndPublishButton);
    await expect(this.locators.contentPublishedMessage).toBeVisible();
    logger.info('New page added');
  }
}
