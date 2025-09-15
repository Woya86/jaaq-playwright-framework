import { Page } from 'playwright/test';
import { BasePage } from '../../../base-models/base-page';
import { ConversationUsagePageLocators } from './conversation-usage-page-locators';
import logger from '../../../../logger';
import { IConversationData, IEditConversationData } from '../../../types/data';

export class ConversationUsagePage extends BasePage<
  ConversationUsagePageLocators,
  IConversationData,
  IEditConversationData
> {
  constructor(page: Page) {
    super(page, ConversationUsagePageLocators);
  }

  async addInitialUsage(): Promise<void> {
    logger.info('Adding initial usage');
    await this.navigateToAddNewUsage();
    await this.enterUsageSite();
    await this.designLayout();
    await this.manageFeatures();
    await this.verifyIframeVideo();
    logger.info('Usage added');
  }

  async addInitialUsageEdit(): Promise<void> {
    logger.info('Editing initial usage');
    await this.navigateToAddNewUsage();
    await this.enterUsageSiteEdit();
    await this.designLayoutEdit();
    await this.manageFeatures();
    await this.verifyIframeVideoEdit();
    logger.info('Initial usage edited');
  }

  async navigateToAddNewUsage(): Promise<void> {
    logger.info('Navigating to add new usage');
    await this.clickElement(this.locators.distributeConversationLink);
    await this.clickElement(this.locators.conversationButton);
    await this.waitForPartialUrl('distribute-conversations');
    await this.clickElement(this.locators.addNewUsageButton);
    logger.info('Navigation completed');
  }

  async enterUsageSite(): Promise<void> {
    logger.info('Entering value to usage');
    await this.clickElement(this.locators.websiteUrlTextbox);
    await this.fillElement(this.locators.websiteUrlTextbox, this.data.conversationUsageUrl);
    await this.clickElement(this.locators.nextButton);
    logger.info('Usage completed');
  }

  async enterUsageSiteEdit(): Promise<void> {
    logger.info('Editing value to usage');
    await this.clickElement(this.locators.websiteUrlTextbox);
    await this.fillElement(
      this.locators.websiteUrlTextbox,
      this.additionalData.conversationUsageUrl
    );
    await this.clickElement(this.locators.nextButton);
    logger.info('Edit completed');
  }

  async designLayout(): Promise<void> {
    logger.info('Adding design layout');
    await this.clickElement(this.locators.backgroundColour);
    await this.fillElement(this.locators.backgroundColour, this.data.conversationBackgroundColour);
    await this.clickElement(this.locators.bannerFont);
    await this.fillElement(this.locators.bannerFont, this.data.conversationBannerFont);
    await this.clickElement(this.locators.questionsFont);
    await this.fillElement(this.locators.questionsFont, this.data.conversationQuestionsFont);
    await this.clickElement(this.locators.buttonBackground);
    await this.fillElement(this.locators.buttonBackground, this.data.conversationButtonBackground);
    await this.clickElement(this.locators.logosBackground);
    await this.fillElement(this.locators.logosBackground, this.data.conversationLogosBackground);
    await this.clickElement(this.locators.textFont);
    await this.clickElement(this.locators.textFontOption);
    await this.uploadFiles(this.locators.bottomLogoInput, this.data.conversationBottomLogoImg);
    await this.fillElement(this.locators.bottomLogoUrl, this.data.conversationFacebookUrl);
    await this.clickElement(this.locators.nextButton);
    logger.info('Layout completed');
  }

  async designLayoutEdit(): Promise<void> {
    logger.info('Editing layout');
    await this.clickElement(this.locators.backgroundColour);
    await this.fillElement(
      this.locators.backgroundColour,
      this.additionalData.conversationBackgroundColour
    );
    await this.clickElement(this.locators.bannerFont);
    await this.fillElement(this.locators.bannerFont, this.additionalData.conversationBannerFont);
    await this.clickElement(this.locators.questionsFont);
    await this.fillElement(
      this.locators.questionsFont,
      this.additionalData.conversationQuestionsFont
    );
    await this.clickElement(this.locators.buttonBackground);
    await this.fillElement(
      this.locators.buttonBackground,
      this.additionalData.conversationButtonBackground
    );
    await this.clickElement(this.locators.logosBackground);
    await this.fillElement(
      this.locators.logosBackground,
      this.additionalData.conversationLogosBackground
    );
    await this.clickElement(this.locators.textFont);
    await this.clickElement(this.locators.textFontOption);
    await this.uploadFiles(
      this.locators.bottomLogoInput,
      this.additionalData.conversationBottomLogoImg
    );
    await this.fillElement(
      this.locators.bottomLogoUrl,
      this.additionalData.conversationFacebookUrl
    );
    await this.clickElement(this.locators.nextButton);
    logger.info('Layout edited');
  }

  async manageFeatures(): Promise<void> {
    logger.info('Enabling manage features');
    await this.checkElement(this.locators.infoButtonCheck);
    await this.checkElement(this.locators.feedbackCheck);
    await this.clickElement(this.locators.nextButton);
    logger.info('Manage features enabled');
  }

  async verifyIframeVideo(): Promise<void> {
    logger.info('Verifying video in the iframe');
    const iframeUrl = await this.page.getByRole('textbox').inputValue();
    const context = this.page.context();
    const newTab = await context.newPage();
    await newTab.goto(iframeUrl);
    const newTab2Promise = newTab.waitForEvent('popup');
    await newTab.getByRole('link', { name: 'logo' }).click();
    const newTab2 = await newTab2Promise;
    await this.page.waitForTimeout(500);
    await newTab2.waitForURL(new RegExp('facebook'));
    await newTab2.close();
    await newTab.getByRole('button').filter({ hasText: /^$/ }).click();
    const newTab3Promise = newTab.waitForEvent('popup');
    await newTab.getByRole('link', { name: 'Demo Action button' }).click();
    const newTab3 = await newTab3Promise;
    await this.page.waitForTimeout(500);
    await newTab3.waitForURL(new RegExp('google'));
    await newTab3.close();
    await newTab.close();
    logger.info('Video verified');
  }

  async verifyIframeVideoEdit(): Promise<void> {
    logger.info('Verifying edited video in the iframe');
    const iframeUrl = await this.page.getByRole('textbox').inputValue();
    const context = this.page.context();
    const newTab = await context.newPage();
    await newTab.goto(iframeUrl);
    const newTab2Promise = newTab.waitForEvent('popup');
    await newTab.getByRole('link', { name: 'logo' }).click();
    const newTab2 = await newTab2Promise;
    await this.page.waitForTimeout(500);
    await newTab2.waitForURL(new RegExp('Jaaq'));
    await newTab2.close();
    await newTab.bringToFront();
    await this.waitForElementVisible(newTab.getByRole('button', { name: 'Question 1' }));
    await this.waitForElementVisible(newTab.getByRole('button', { name: 'Question 3' }));
    await this.waitForElementVisible(newTab.getByRole('button', { name: 'Question 5' }));
    await this.clickElement(newTab.locator('.Video_overlayTrigger__tvP3Y'));
    await this.waitForElementVisible(
      newTab.getByRole('heading', { name: this.additionalData.conversationTitle })
    );
    await this.waitForElementVisible(newTab.getByText(this.additionalData.conversationSubtitle));
    await this.waitForElementVisible(newTab.getByText('Edited Demo brief'));
    await this.clickElement(
      newTab.getByRole('link', { name: this.additionalData.conversationTextButton })
    );
    const newTab3Promise = newTab.waitForEvent('popup');
    await newTab.getByRole('link', { name: 'Demo Action button' }).click();
    const newTab3 = await newTab3Promise;
    await this.page.waitForTimeout(500);
    await newTab3.waitForURL(new RegExp('Jaaq'));
    await newTab3.close();
    await newTab.close();
    logger.info('Edited video verified');
  }

  async sendToCms(): Promise<void> {
    logger.info('Sending conversation to CMS');
    await this.clickElement(this.locators.distributeConversationLink);
    await this.waitForPartialUrl('distribute-conversations');
    await this.clickElement(this.locators.conversationButton);
    await this.clickElement(this.locators.sendToCmsButton);
    await this.waitForElementVisible(this.locators.successMessage);
    logger.info('Conversation sent to CMS');
  }

  async deleteUsage(): Promise<void> {
    logger.info('Deleting usage');
    await this.clickElement(this.locators.distributeConversationLink);
    await this.waitForPartialUrl('distribute-conversations');
    await this.clickElement(this.locators.conversationButton);
    await this.clickElement(this.locators.menageUsagesButton);
    await this.clickElement(this.locators.deleteUsageButton);
    await this.clickElement(this.locators.confirmDeleteUsageButton);
    await this.waitForElementVisible(this.locators.usageDeletedMessage);
    logger.info('Usage deleted');
  }
}
