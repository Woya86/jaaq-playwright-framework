import { BaseLocators } from '../../../base-models/base-locators';
import { Page, Locator } from '@playwright/test';

export class LoginLocators extends BaseLocators {
  public emailField: Locator;

  public passwordField: Locator;

  public loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.emailField = page.getByRole('textbox', { name: 'Email' });
    this.passwordField = page.getByLabel('Password', { exact: true });
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }
}
