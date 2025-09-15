import { Page, expect } from 'playwright/test';
import { BasePage } from '../../../base-models/base-page';
import { CreatorPageLocators } from './creator-page-locators';

export class CmsCreatorPage extends BasePage<CreatorPageLocators> {
  constructor(page: Page) {
    super(page, CreatorPageLocators);
  }

  async navigateToCreatorPage(): Promise<void> {
    await this.clickElement(this.locators.expandVegaCmsButton);
    await this.clickElement(this.locators.selectCreatorPage);
  }

  async addNewCreatorPage(): Promise<void> {
    await this.navigateToCreatorPage();
    await this.clickElement(this.locators.createCreatorPageButton);
    await this.fillElement(this.locators.nameField, 'Test creator page');
    await this.clickElement(this.locators.addButton);
    await this.clickElement(this.locators.selectVegaCmsSite);
    await this.clickElement(this.locators.selectImg);
    await this.clickElement(this.locators.choseImg);
    await this.locators.jaaqOrgImg.click();
    await this.locators.coffeeCupImg.click();
    await this.clickElement(this.locators.selectButton);
    await this.fillElement(this.locators.shortBiography, 'Test short bio');
    await this.locators.mainSubTopic.click();
    await this.locators.expandSiteButton.click();
    await this.locators.expandTopic.click();
    await this.locators.expandTestTopic.click();
    await this.locators.selectTopic.click();
    await this.locators.addSecondarySubTopic.click();
    await this.locators.expandSiteButton.click();
    await this.locators.expandTopic.click();
    await this.locators.expandOtherTopics.click();
    await this.locators.selectSubtopic1.click();
    await this.locators.submitButton.click();
    await this.locators.addSocialMediaLink.click();
    await this.fillElement(this.locators.addUrl, 'https://www.google.com/');
    await this.locators.addUrlIcon.click();
    await this.page.getByRole('combobox').selectOption('string:youtube');
    await this.fillElement(this.locators.addLabel, 'test Label');
    await this.clickElement(this.locators.saveAndPublishButton);
    await expect(this.locators.contentPublishedMessage).toBeVisible();
  }

  async verifyCreatorPage(): Promise<void> {
    await this.locators.creatorPageTree.click();
    await this.locators.searchField.click();
    await this.locators.searchField.fill('test creator');
    await expect(this.locators.testCreatorPage).toBeVisible();
  }
}
