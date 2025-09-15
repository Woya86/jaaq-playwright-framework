import { LoginEntry } from '../../../enums/LoginEnums';
import { FakeMail } from '../fake-mail-page/fake-mail';
import { Page, expect } from 'playwright/test';
import { BasePage } from '../../../base-models/base-page';
import { LoginPageLocators } from './login-page-locators';
import { ILoginData } from '../../../types/data';
import { chromium } from 'playwright/test';
import logger from '../../../../logger';
import dotenv from 'dotenv';
import { generateNewEmailPrefix } from '../../../utils/generators/generate-new-email-prefix';

dotenv.config();

export class LoginPage extends BasePage<LoginPageLocators, ILoginData> {
  constructor(page: Page) {
    super(page, LoginPageLocators);
  }

  async navigateToLoginPage(url: string): Promise<void> {
    await this.page.waitForTimeout(2000);
    await this.page.goto(url);
  }

  async login(entry: string, url: string): Promise<void> {
    let username = '';
    let password = '';
    let path = '';

    switch (entry) {
      case LoginEntry.WITH_ORGANIZATION:
        username = this.data.withOrganizationUserName;
        password = this.data.withOrganizationPassword;
        break;
      case LoginEntry.WITHOUT_ORGANIZATION:
        username = this.data.withoutOrganizationUserName;
        password = this.data.withoutOrganizationPassword;
        break;
      case LoginEntry.SSOMICROSOFT:
        username = this.data.ssoMicrosoftUserName;
        password = this.data.ssoMicrosoftPassword;
        break;
      case LoginEntry.SSO_OKTA:
        username = this.data.ssoOktaUserName;
        password = this.data.ssoOktaPassword;
        break;
      case LoginEntry.NEW_WITH_ORGANIZATION:
        username = this.data.newAccountWithOrganizationUserName;
        password = this.data.newAccountWithOrganizationPassword;
        break;
      case LoginEntry.NEW_WITHOUT_ORGANIZATION:
        username = this.data.newAccountWithoutOrganizationUserName;
        password = this.data.newAccountWithoutOrganizationPassword;
        break;
      default:
        throw new Error('invalid username or password parameter');
    }
    switch (url) {
      case LoginEntry.LOCAL:
        path = this.data.withoutOrganizationURL;
        break;
      case LoginEntry.ROOT:
        path = this.data.withOrganizationRootURL;
        break;
      case LoginEntry.ORGANIZATION:
        path = this.data.withOrganizationOrganizationURL;
        break;
      default:
        throw new Error('Invalid url parameter');
    }

    await this.navigateToLoginPage(path);
    await this.performLogin(username, password, entry, path);
  }

  async performLogin(
    username: string,
    password: string,
    entry: string,
    path: string
  ): Promise<void> {
    logger.info('Performing login');
    if (
      entry === LoginEntry.WITH_ORGANIZATION ||
      entry === LoginEntry.WITHOUT_ORGANIZATION ||
      entry == LoginEntry.NEW_WITH_ORGANIZATION ||
      entry == LoginEntry.NEW_WITHOUT_ORGANIZATION
    ) {
      await this.fillElement(this.locators.emailField, username);
      await this.fillElement(this.locators.passwordField, password);
      await this.clickElement(this.locators.localSignInButton);
      await this.waitForElementVisible(this.locators.searchTopicsButton, 20000);
    } else if (entry === LoginEntry.SSOMICROSOFT) {
      if (entry === LoginEntry.SSOMICROSOFT && path === this.data.withOrganizationRootURL) {
        await this.clickElement(this.locators.signInWithSSOButton);
        await this.fillElement(this.locators.organizationIdField, this.data.organizationId);
        await this.clickElement(this.locators.continueButton);
      }
      await this.clickElement(this.locators.microsoftButton);
      await this.fillElement(this.locators.microsoftEmailField, username);
      await this.clickElement(this.locators.nextButton);
      await this.fillElement(this.locators.microsoftPasswordField, password);
      await this.clickElement(this.locators.signInButton);
      await this.page.waitForTimeout(1000);
      if (await this.locators.microsoftAskLaterButton.isVisible({ timeout: 3000 })) {
        await this.clickElement(this.locators.microsoftAskLaterButton);
      }
      await this.page.waitForTimeout(1000);
      if (await this.locators.microsoftStaySignInYesButton.isVisible({ timeout: 3000 })) {
        await this.clickElement(this.locators.microsoftStaySignInYesButton);
      }
      await this.waitForElementVisible(this.locators.searchTopicsButton, 20000);
    } else if (entry === LoginEntry.SSO_OKTA) {
      if (entry === LoginEntry.SSO_OKTA && path === this.data.withOrganizationRootURL) {
        await this.clickElement(this.locators.signInWithSSOButton);
        await this.fillElement(this.locators.organizationIdField, this.data.organizationId);
        await this.clickElement(this.locators.continueButton);
      }
      await this.clickElement(this.locators.oktaButton);
      await this.fillElement(this.locators.oktaUsernameField, username);
      await this.fillElement(this.locators.oktaPasswordField, password);
      await this.clickElement(this.locators.signInButton);
      await this.waitForElementVisible(this.locators.searchTopicsButton, 20000);
    } else throw new Error('Invalid entry parameter');
    logger.info('Login successfull');
  }

  async createNewAccount(entry: string, fakeMail?: FakeMail): Promise<void> {
    logger.info('Creating new account');
    const organizationParameter = entry;
    const browser = await chromium.launch();
    const context = await browser.newContext();

    if (entry === LoginEntry.WITH_ORGANIZATION) {
      await this.navigateToLoginPage(this.data.withOrganizationOrganizationURL);
    } else if (entry === LoginEntry.WITHOUT_ORGANIZATION) {
      await this.navigateToLoginPage(this.data.withoutOrganizationURL);
    } else {
      throw new Error('Invalid organization parameter, Create new account');
    }
    await this.clickElement(this.locators.createAccountLink);

    if (fakeMail) {
      const fakeMailPage = await context.newPage();
      await fakeMail.getFullEmailAddress(fakeMailPage, organizationParameter);
    } else {
      const fullEmail = generateNewEmailPrefix() + '@test.com';
      this.data.newAccountWithOrganizationUserName = fullEmail;
      await this.page.waitForTimeout(1000);
      this.data.newAccountWithoutOrganizationUserName = fullEmail + '2';
      await this.page.waitForTimeout(200);
    }

    if (entry === LoginEntry.WITH_ORGANIZATION) {
      await this.fillElement(this.locators.firstNameField, this.data.newFirstName);
      await this.fillElement(this.locators.lastNameField, this.data.newLastName);
      await this.fillElement(
        this.locators.emailAddressField,
        this.data.newAccountWithOrganizationUserName
      );

      await this.fillElement(
        this.locators.createPasswordField,
        this.data.newAccountWithOrganizationPassword
      );
      await this.fillElement(
        this.locators.repeatPasswordField,
        this.data.newAccountWithOrganizationPassword
      );
      await this.clickElement(this.locators.continueButton, 3000);
      await expect(this.page.getByRole('heading', { name: new RegExp('Thank you') })).toBeVisible({
        timeout: 60000
      });
    } else if (entry === LoginEntry.WITHOUT_ORGANIZATION) {
      await this.fillElement(this.locators.firstNameField, this.data.newFirstName);
      await this.fillElement(this.locators.lastNameField, this.data.newLastName);

      await this.fillElement(
        this.locators.emailAddressField,
        this.data.newAccountWithoutOrganizationUserName
      );

      await this.fillElement(
        this.locators.createPasswordField,
        this.data.newAccountWithoutOrganizationPassword
      );
      await this.fillElement(
        this.locators.repeatPasswordField,
        this.data.newAccountWithoutOrganizationPassword
      );
      await this.clickElement(this.locators.continueButton, 1000);
      await expect(
        this.page.getByRole('heading', { name: 'Thank you for signing up!' })
      ).toBeVisible({ timeout: 20000 });
    } else {
      throw new Error('Invalid organization parameter, getFullEmail');
    }
    if (fakeMail) {
      const fakeMailPage = await context.newPage();
      await this.page.waitForLoadState('networkidle');
      await fakeMail.activateNewAccount(fakeMailPage);
      logger.info('Account created');
    }
  }

  getLoginData(): ILoginData {
    return this.data;
  }
}
