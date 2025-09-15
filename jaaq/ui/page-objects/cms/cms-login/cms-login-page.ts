import { BasePage } from '../../../base-models/base-page';
import { LoginLocators } from './cms-login-locators';
import { Page } from '@playwright/test';
import logger from '../../../../logger';
import { ICmsData, ILoginData } from '../../../types/data';

export class CmsLoginPage extends BasePage<LoginLocators, ICmsData, ILoginData> {
  constructor(page: Page) {
    super(page, LoginLocators);
  }

  async loginToCms(): Promise<void> {
    logger.info('Navigating to CMS login page');
    await this.page.waitForTimeout(1000);
    await this.page.goto(this.data.cmsUrl);
    await this.fillElement(this.locators.emailField, this.additionalData.adminUserName);
    await this.fillElement(this.locators.passwordField, this.additionalData.adminPassword);
    await this.clickElement(this.locators.loginButton);
    await this.page.waitForURL(this.data.landUrl);
    logger.info('Successfully logged in to CMS');
  }
}
