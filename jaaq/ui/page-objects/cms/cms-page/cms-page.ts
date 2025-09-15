import { Page, expect } from 'playwright/test';
import logger from '../../../../logger';
import { BasePage } from '../../../base-models/base-page';
import { CmsPageLocators } from './cms-page-locators';
import { ICmsData, IConversationData } from '../../../types/data';

export class CmsPage extends BasePage<CmsPageLocators, IConversationData, ICmsData> {
  constructor(page: Page) {
    super(page, CmsPageLocators);
  }

  async publishConversationToWebsite(): Promise<void> {
    logger.info('Publishing conversation to website');
    await this.navigateToConversationManager();
    await this.navigateToConversation();
    await this.addConversationToCreatorPage();
    logger.info('Conversation published');
  }

  async navigateToConversationManager(): Promise<void> {
    logger.info('Navigating to conversation manager');
    await this.page.reload();
    await this.page.waitForTimeout(3000);
    await this.clickElement(this.locators.contentButton);
    await this.clickElement(this.locators.conentOptions);
    await this.clickElement(this.locators.reloadButton);
    await this.clickElement(this.locators.conversationManagerTab);
    logger.info('Navigation completed');
  }

  async navigateToConversation(): Promise<void> {
    logger.info('Navigating to conversation');
    await this.clickElement(this.locators.searchField);
    await this.fillElement(this.locators.searchField, this.data.conversationTitle);
    await this.clickElement(this.locators.conversationSelect);
    logger.info('Navigation completed');
  }

  async addConversationToCreatorPage(): Promise<void> {
    logger.info('Adding conversation to creator page');
    await this.clickElement(this.locators.addCoverMedia);
    await this.clickElement(this.locators.selectImgItem);
    await this.clickElement(this.locators.selectImg);
    await this.clickElement(this.locators.selectFolder);
    await this.clickElement(this.locators.selectNextFolder);
    await this.clickElement(this.locators.choseImg);
    await this.clickElement(this.locators.selectButton);
    await this.clickElement(this.locators.addCreatorPageButton);
    await this.clickElement(this.locators.backButton);
    await this.clickElement(this.locators.expandButtonForSites);
    await this.clickElement(this.locators.expandButtonForVegaSite);
    await this.clickElement(this.locators.expandButtonForCreatorPages, 1000);
    await this.clickElement(this.locators.expandButtonForCreatorVega, 1000);
    await this.clickElement(this.locators.searchCreator);
    await this.fillElement(this.locators.searchCreator, 'conver');
    await this.clickElement(this.locators.selectCreatorPage);
    await this.clickElement(this.locators.submitButton);
    await this.clickElement(this.locators.saveAndPublishButton);
    await this.clickElement(this.locators.discardChangesButton);
    logger.info('Conversation added');
  }

  async verifyConversationIsReady(): Promise<void> {
    logger.info('Verifying conversation is ready');
    await this.locators.conversationReferenceButton.click();
    await this.page.waitForTimeout(2000);
    while (!(await this.locators.conversationReferenceInfo.isVisible())) {
      await this.page.waitForTimeout(2000);
      await this.page.reload();
      await this.page.waitForLoadState('networkidle');
      await this.locators.conversationReferenceButton.click();
    }
    await expect(this.locators.conversationReferenceInfo).toBeVisible();
    logger.info('Conversation is ready');
  }

  async navigateToCmsEditWebsite(): Promise<void> {
    logger.info('Navigating to CMS edit website section');
    await this.page.reload();
    await this.page.waitForLoadState('networkidle');
    await this.clickElement(this.locators.contentButton);
    await this.page.waitForTimeout(2000);
    if (!(await this.locators.expandButtonForCmsTestWebsite.isVisible())) {
      await this.clickElement(this.locators.expandWebsiteButton);
    }
    await this.clickElement(this.locators.expandButtonForCmsTestWebsite);
    await expect(this.locators.generalInfoLabel).toBeVisible();
    logger.info('Navigated to CMS edit website section');
  }

  async editGeneralInfo(): Promise<void> {
    logger.info('Editing general info');
    await this.fillElement(this.locators.subdomainField, this.additionalData.cmsEditDomain);
    await this.locators.loginRequiredToogle.waitFor();
    const ariaChecked = await this.locators.loginRequiredToogle.getAttribute('aria-checked');
    if (ariaChecked === 'true') {
      await this.locators.loginRequiredToogle.click();
    }
    await this.clickElement(this.locators.hideFromSearchToogle);
    await this.clickElement(this.locators.saveAndPublishButton);
    await expect(this.locators.buildInitiated).toBeVisible();
    logger.info('General info edited and saved');
    await this.page.reload();
    await this.page.waitForLoadState('networkidle');
    while (!(await this.locators.buildInProgress.isVisible())) {
      await this.page.reload();
      await this.page.waitForLoadState('networkidle');
      await this.page.waitForTimeout(2000);
    }
    await expect(this.locators.buildInProgress).toBeVisible();
    logger.info('Build initiated');
    logger.info('Waiting for build to be completed');
    while (!(await this.locators.buildCompleted.isVisible())) {
      logger.info('Checking build status');
      await this.page.waitForTimeout(80000);
      await this.page.reload();
      await this.page.waitForLoadState('networkidle');
      await this.page.waitForTimeout(2000);
      logger.info('Build is not completed yet');
    }
    await expect(this.locators.buildCompleted).toBeVisible();
    logger.info('Build completed successfully');
    logger.info('Waiting couple of seconds for website to be available');
    await this.page.waitForTimeout(40000);
    await this.page.goto(this.additionalData.cmsWebsiteEditedUrl);
    await this.page.waitForURL(new RegExp(this.additionalData.cmsEditDomain));
  }

  async cloneWebsite(): Promise<void> {
    logger.info('Cloning the website');
    await this.page.reload();
    await this.page.waitForLoadState('networkidle');
    await this.clickElement(this.locators.contentButton);
    await this.page.waitForTimeout(2000);
    if (!(await this.locators.expandButtonForCmsTestWebsite.isVisible())) {
      await this.clickElement(this.locators.expandWebsiteButton);
    }
    await this.clickElement(this.locators.expandVegaSite);
    await this.clickElement(this.locators.actionsButton);
    await this.clickElement(this.locators.cloneTheWebsiteButton);
    await this.page.reload();
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(5000);
    await this.clickElement(this.locators.expandVegaSite);
    await this.clickElement(this.locators.actionsButton);
    await this.clickElement(this.locators.cloneTheWebsiteButton);
    await this.fillElement(this.locators.siteName, this.additionalData.header.siteName);
    await this.fillElement(this.locators.newSubdomain, this.additionalData.header.newSubdomain);
    await this.clickElement(this.locators.cloneButton);
    await this.locators.cloningMessage1.waitFor();
    await this.locators.cloningMessage2.waitFor();
    await this.locators.cloningMessage3.waitFor();
    await this.locators.cloningMessage4.waitFor();
    await this.locators.cloningMessage5.waitFor();
    await this.locators.cloningMessage6.waitFor();
    await this.locators.cloneSuccessMesage.waitFor();
    logger.info('Website cloned');
  }

  async deleteWebsite(): Promise<void> {
    logger.info('Deleting website');
    await this.page.reload();
    await this.page.waitForLoadState('networkidle');
    await this.clickElement(this.locators.contentButton);
    await this.page.waitForTimeout(2000);
    if (!(await this.locators.expandButtonForCmsTestWebsite.isVisible())) {
      await this.clickElement(this.locators.expandWebsiteButton);
    }
    await this.locators.openContextMenuVega.click();
    await this.locators.doSomethingElseButton.click();
    await this.locators.deleteButton.click();
    await this.locators.okButton.click();
    await this.locators.deletedMessage.waitFor();
    await this.locators.okButton.click();
    logger.info('Website deleted');
  }

  async deleteAccounts(guid: string): Promise<void> {
    await this.page.getByLabel('Content').waitFor();
    await this.page.getByLabel('Content').click();
    await this.page.getByLabel('Members').waitFor();
    await this.page.getByLabel('Members').click();
    await this.page.getByRole('link', { name: 'All Members' }).waitFor();
    await this.page.getByRole('link', { name: 'All Members' }).click();
    await this.page.getByPlaceholder('Type to search...').waitFor();
    await this.page.getByPlaceholder('Type to search...').click();
    await this.page.getByPlaceholder('Type to search...').fill(guid);
    await this.page.waitForTimeout(1000);
    await this.page.getByRole('button', { name: '5', exact: true }).waitFor();
    await this.page.getByRole('button', { name: '5', exact: true }).click();
    await this.page.waitForTimeout(1000);
    while (!(await this.page.getByText(new RegExp('ognjen.rakita')).isVisible())) {
      await this.page.waitForTimeout(1000);
      await this.page.locator('.umb-table__action').waitFor();
      await this.page.locator('.umb-table__action').click();
      await this.page.getByRole('button', { name: 'Delete...' }).waitFor();
      await this.page.getByRole('button', { name: 'Delete...' }).click();
      await this.page.getByRole('button', { name: 'Yes, delete' }).waitFor();
      await this.page.getByRole('button', { name: 'Yes, delete' }).click();
      await this.page.getByText('Deleted 10 items').waitFor();
      await this.page.locator('button').filter({ hasText: '×' }).waitFor();
      await this.page.locator('button').filter({ hasText: '×' }).click();
      await this.page.waitForTimeout(1000);
    }
  }
}
