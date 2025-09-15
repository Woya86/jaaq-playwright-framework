import { BaseLocators } from '../../../base-models/base-locators';
import { Page, Locator } from 'playwright';
import { loginData } from '../../../data/login/LoginData';
import { ILoginData } from '../../../types/data';

export class LoginPageAppLocators extends BaseLocators {
  public loginData: ILoginData;

  public microsoftButton: Locator;

  public microsoftEmailField: Locator;

  public nextButton: Locator;

  public microsoftPasswordField: Locator;

  public signInButton: Locator;

  public microsoftAskLaterButton: Locator;

  public microsoftStaySignInYesButton: Locator;

  public searchTopicsButton: Locator;

  public oktaButton: Locator;

  public oktaUsernameField: Locator;

  public oktaPasswordField: Locator;

  public emailField: Locator;

  public passwordField: Locator;

  public localSignInButton: Locator;

  public signInWithSSOButton: Locator;

  public organizationIdField: Locator;

  public continueButton: Locator;

  public createAccountLink: Locator;

  public firstNameField: Locator;

  public lastNameField: Locator;

  public emailAddressField: Locator;

  public createPasswordField: Locator;

  public repeatPasswordField: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.loginData = loginData;
    this.microsoftButton = this.page.locator(
      'button.SingleSignOnLogin_button__TklR_ svg[viewBox="0 0 23 23"] path[fill="#F35325"]'
    );
    this.microsoftEmailField = this.page.getByLabel('Enter your email, phone, or');
    this.nextButton = this.page.getByRole('button', { name: 'Next' });
    this.microsoftPasswordField = this.page.locator('#i0118');
    this.signInButton = this.page.getByRole('button', { name: 'Sign in' });
    this.microsoftAskLaterButton = this.page.getByRole('button', { name: 'Ask later' });
    this.microsoftStaySignInYesButton = this.page.getByRole('button', { name: 'Yes' });
    this.searchTopicsButton = this.page.getByRole('button', { name: 'Search Topics' });
    this.oktaButton = this.page.locator(
      'button.SingleSignOnLogin_button__TklR_ svg[viewBox="0 0 23 22"] path[fill="#3b7ec3"]'
    );
    this.oktaUsernameField = this.page.getByLabel('Username');
    this.oktaPasswordField = this.page.getByLabel('Password');
    this.emailField = this.page.getByPlaceholder('Enter your email address');
    this.passwordField = this.page.getByPlaceholder('Enter your password');
    this.localSignInButton = this.page.getByRole('button', { name: 'SIGN IN' });
    this.signInWithSSOButton = this.page.getByRole('link', { name: 'Sign in with SSO' });
    this.organizationIdField = this.page.getByPlaceholder("Enter organization's login ID");
    this.continueButton = this.page.getByRole('button', { name: 'Continue' });
    this.createAccountLink = this.page.getByRole('link', { name: 'Create Account' });
    this.firstNameField = this.page.getByPlaceholder('First name');
    this.lastNameField = this.page.getByPlaceholder('Last name');
    this.emailAddressField = this.page.getByPlaceholder('Enter your email address');
    this.createPasswordField = this.page.getByPlaceholder('Enter your password');
    this.repeatPasswordField = this.page.getByPlaceholder('Please type your password');
  }
}
