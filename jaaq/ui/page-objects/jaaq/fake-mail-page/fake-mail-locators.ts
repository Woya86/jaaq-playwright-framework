import { BaseLocators } from '../../../base-models/base-locators';
import { ILoginData } from '../../../types/data';
import { generateNewEmailPrefix } from '../../../utils/generators/generate-new-email-prefix';
import { Locator, Page } from 'playwright';
import { loginData } from '../../../data/login/LoginData';

export class FakeMailLocators extends BaseLocators {
  public loginData: ILoginData;

  public generatedEmailPrefix: string;

  public consentButton: Locator;

  public editButton: Locator;

  public emailField: Locator;

  public confirmButton: Locator;

  public inboxButton: Locator;

  public activateAccountButton: Locator;

  public emailHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.loginData = loginData;
    this.generatedEmailPrefix = generateNewEmailPrefix();
    this.consentButton = this.page.getByRole('button', { name: 'Consent' });
    this.editButton = this.page.getByRole('link', { name: 'Edit' });
    this.emailField = this.page.locator('input[name="emailInput"]');
    this.confirmButton = this.page.getByText('Confirm');
    this.inboxButton = this.page.getByRole('cell', { name: 'Welcome to JAAQ' });
    this.activateAccountButton = this.page
      .frameLocator('#iframeMail')
      .getByRole('link', { name: 'ACTIVATE ACCOUNT' });
    this.emailHeading = this.page.getByRole('heading', { name: 'Congratulations, your account' });
  }
}
