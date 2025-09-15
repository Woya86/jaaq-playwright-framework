import { Page, expect } from 'playwright/test';
import { generateTwoFactorCode } from '../../../utils/generators/2-fa-gen';
import { BasePage } from '../../../base-models/base-page';
import { ConversationPlatformLocators } from './conversation-platform-locators';
import { ILoginData } from '../../../types/data';
import logger from '../../../../logger';

export class ConversationPlatformPage extends BasePage<ConversationPlatformLocators, ILoginData> {
  private url: string;

  constructor(page: Page) {
    super(page, ConversationPlatformLocators);
    this.url = 'https://conversation.stage.jaaq.io/';
  }

  async conversationLogin(): Promise<void> {
    logger.info('Loging in to conversation platform');
    await this.page.goto(this.url);
    await this.fillElement(this.locators.emailField, this.data.adminUserName);
    await this.fillElement(this.locators.passwordField, this.data.adminPassword);
    await this.clickElement(this.locators.signInButton);
    const twoFactorCode = generateTwoFactorCode(this.data.twoFaSecret);
    await this.clickElement(this.locators.enterCodeField);
    await this.fillElement(this.locators.enterCodeField, twoFactorCode);
    await this.clickElement(this.locators.verifyButton);
    await expect(this.locators.logedInLocator).toBeVisible();
    logger.info('Login completed');
  }

  async navigateToConversation(): Promise<void> {
    logger.info('Navigation to Conversation');
    await this.clickElement(this.locators.allConversationButton);
    await this.page.waitForLoadState('networkidle');
    await this.clickElement(this.locators.selectConversation);
    await this.clickElement(this.locators.editConversation);
    logger.info('Navigation completed');
  }

  async deleteConversation(): Promise<void> {
    logger.info('Deleting conversation');
    await this.clickElement(this.locators.allConversationButton);
    await this.page.waitForLoadState('networkidle');
    await this.clickElement(this.locators.selectConversation);
    await this.clickElement(this.locators.deleteConversationButton);
    await this.clickElement(this.locators.confirmDeleteButton);
    await this.waitForElementVisible(this.locators.deleteMessage, 10000);
    logger.info('Conversation deleted');
  }
}
