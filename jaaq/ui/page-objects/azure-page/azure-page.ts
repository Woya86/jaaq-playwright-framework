import { Page } from 'playwright';
import { generateTwoFactorCode } from '../../utils/generators/2-fa-gen';
import { loginData } from '../../data/login/LoginData';
import { getRandomTimeout } from '../../utils/generators/get-random-timeout';
import { BasePage } from '../../base-models/base-page';
import { AzurePageLocators } from './azure-locators';
import { ILoginData } from '../../types/data';
import logger from '../../../logger';

export class AzurePage extends BasePage<AzurePageLocators, ILoginData> {
  constructor(page: Page) {
    super(page, AzurePageLocators);
  }

  async refreshAzureFunction(): Promise<void> {
    logger.info('refreshing Azure function');
    await this.page.goto(this.locators.functionUrl);
    await this.clickElement(this.locators.emailField, getRandomTimeout());
    await this.fillElement(this.locators.emailField, this.data.azureUsername);
    await this.clickElement(this.locators.nextButton, getRandomTimeout());
    await this.clickElement(this.locators.passwordField, getRandomTimeout());
    await this.fillElement(this.locators.passwordField, this.data.adminPassword);
    await this.clickElement(this.locators.signInButton, getRandomTimeout());
    const twoFactorCode = generateTwoFactorCode(this.data.twoFaSecretMicrosoft);
    await this.clickElement(this.locators.codeField, 1000);
    await this.fillElement(this.locators.codeField, twoFactorCode);
    await this.clickElement(this.locators.verifyButton);
    await this.clickElement(this.locators.yesButton);
    await this.page.waitForTimeout(15000);
    await this.waitForElementVisible(this.locators.headerDisplay);
    await this.clickElement(this.locators.refreshButton);
    await this.page.waitForTimeout(10000);
    logger.info('azure function refreshed');
  }
}
