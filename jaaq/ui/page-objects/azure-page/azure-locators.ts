import { Page, Locator, FrameLocator } from '@playwright/test';
import { BaseLocators } from '../../base-models/base-locators';

export class AzurePageLocators extends BaseLocators {
  public functionUrl: string;

  public emailField: Locator;

  public nextButton: Locator;

  public passwordField: Locator;

  public signInButton: Locator;

  public codeField: Locator;

  public verifyButton: Locator;

  public yesButton: Locator;

  public headerDisplay: Locator;

  public functionIframe: FrameLocator;

  public refreshButton: Locator;

  constructor(page: Page) {
    super(page);
    this.functionUrl =
      'https://portal.azure.com/#@JAAQ123outlook.onmicrosoft.com/resource/subscriptions/1836d543-7c31-40e5-b3c5-56b11fb761a4/resourceGroups/defaultresourcegroup-cus/providers/Microsoft.Web/sites/JaaqFunctionsStage/appServices';
    this.emailField = this.page.getByPlaceholder('Email, phone, or Skype');
    this.nextButton = this.page.getByRole('button', { name: 'Next' });
    this.passwordField = this.page.getByPlaceholder('Password');
    this.signInButton = this.page.getByRole('button', { name: 'Sign in' });
    this.codeField = this.page.getByPlaceholder('Code');
    this.verifyButton = this.page.getByRole('button', { name: 'Verify' });
    this.yesButton = this.page.getByRole('button', { name: 'Yes' });
    this.headerDisplay = this.page.getByRole('heading', { name: 'JaaqFunctionsStage' });
    this.functionIframe = this.page.frameLocator('iframe[name="FunctionAppOverview\\.ReactView"]');
    this.refreshButton = this.functionIframe.getByLabel('Refresh');
  }
}
