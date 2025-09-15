import { BasePage } from '../../../base-models/base-page';
import { Page } from 'playwright';
import { LoginPageAppLocators } from './login-page-app-locators';
import { ILoginData } from '../../../types/data';
import { accessibilityService } from '../../../utils/accessibility/accessibility-service';

export class LoginPageApp extends BasePage<LoginPageAppLocators, ILoginData> {
  constructor(page: Page) {
    super(page, LoginPageAppLocators);
  }

  async navigateToPage() {
    await this.goToUrl(this.data.withOrganizationRootURL);
    await accessibilityService(this.page, 'login-page');
  }

  async login(username: string, password: string) {
    await this.goToUrl(this.data.withOrganizationRootURL);
    await this.page.getByPlaceholder('Enter your email address').fill(username);
    await this.page.getByPlaceholder('Enter your password').fill(password);
    await this.page.getByTestId('loginFormSubmitButton').click();
    await this.page.getByRole('link', { name: 'Company logo' }).waitFor({ timeout: 20000 });
    await accessibilityService(this.page, 'home-page');
  }
}
