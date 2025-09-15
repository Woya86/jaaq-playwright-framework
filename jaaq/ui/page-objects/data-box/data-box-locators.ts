import { BaseLocators } from '../../base-models/base-locators';
import { Page, Locator, ElementHandle } from '@playwright/test';

export class DataBoxLocators extends BaseLocators {
  public emailField: Locator;

  public passwordField: Locator;

  public signInButton: Locator;

  public closePopUp: Locator;

  public dashboardTabButton: Locator;

  public allDashboardCards: ElementHandle<Element>[];

  public dasboardCards: ElementHandle<Element>[];

  public dashboardsWithData: string[];

  public dashboardsWithMissingData: string[];

  public dashboardsWithMissingDataAndErrors: string[];

  public dashboardsWithErrors: string[];

  public viewDashboard: Locator;

  public errorMessageDisplay: Locator;

  public dashboardTitle: Locator;

  public iframePopup: Locator;

  public errorIndicator: Locator;

  constructor(page: Page) {
    super(page);
    this.emailField = this.page.getByPlaceholder('Email');
    this.passwordField = this.page.getByPlaceholder('Password');
    this.signInButton = this.page.getByRole('button', { name: 'Sign in >' });
    this.closePopUp = this.page.getByRole('button', { name: 'y', exact: true });
    this.dashboardTabButton = page.locator("//a[contains(@class, 'databoards')]");
    this.allDashboardCards = [];
    this.dasboardCards = [];
    this.dashboardsWithData = [];
    this.dashboardsWithMissingData = [];
    this.dashboardsWithMissingDataAndErrors = [];
    this.dashboardsWithErrors = [];
    this.viewDashboard = this.page.getByRole('button', { name: 'View', exact: true });
    this.errorMessageDisplay = this.page.getByText('No data to display');
    this.dashboardTitle = this.page.getByRole('heading').nth(2);
    this.iframePopup = this.page
      .frameLocator('iframe[name="intercom-modal-frame"]')
      .getByLabel('Close');
    this.errorIndicator = this.page.locator('span.icon.icon-attention.color--red');
  }
}
