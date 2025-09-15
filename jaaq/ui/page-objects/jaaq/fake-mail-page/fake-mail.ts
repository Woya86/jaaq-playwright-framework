import { Page } from 'playwright/test';
import { generateNewEmailPrefix } from '../../../utils/generators/generate-new-email-prefix';
import { LoginEntry } from '../../../enums/LoginEnums';
import { ILoginData } from '../../../types/data';
import { FakeMailLocators } from './fake-mail-locators';
import { BasePage } from '../../../base-models/base-page';
import { loginData } from '../../../data/login/LoginData';
import logger from '../../../../logger';

export class FakeMail extends BasePage<FakeMailLocators, ILoginData> {
  private loginData: ILoginData;

  public generatedEmailPrefix: string;

  constructor(page: Page) {
    super(page, FakeMailLocators);
    this.loginData = loginData;
    this.generatedEmailPrefix = generateNewEmailPrefix();
  }

  async getFullEmailAddress(page: Page, entry: string): Promise<void> {
    await page.goto(this.loginData.fakeMailUrl);

    if (await page.getByRole('button', { name: 'Consent' }).isVisible()) {
      await this.clickElement(page.getByRole('button', { name: 'Consent' }), 1000);
    }
    await this.clickElement(page.getByRole('link', { name: 'Edit' }));
    await this.clickElement(page.locator('input[name="emailInput"]'));
    await this.fillElement(page.locator('input[name="emailInput"]'), this.generatedEmailPrefix);
    logger.info(`creating account for : ${this.generatedEmailPrefix}`);
    await this.clickElement(page.locator('input[name="emailInput"]'));
    await page.keyboard.press('a');
    await this.clickElement(page.getByText('Confirm'), 500);
    await page.waitForSelector('[id=email]');
    await page.waitForTimeout(3000);
    const fullEmail = await page.$eval('[id=email]', (element) => element.textContent);
    if (fullEmail !== null) {
      if (entry === LoginEntry.WITH_ORGANIZATION) {
        this.loginData.newAccountWithOrganizationUserName = fullEmail;
        await page.waitForTimeout(200);
      } else if (entry === LoginEntry.WITHOUT_ORGANIZATION) {
        this.loginData.newAccountWithoutOrganizationUserName = fullEmail;
        await page.waitForTimeout(200);
      } else {
        throw new Error('Invalid organization parameter');
      }
    } else {
      throw new Error('Full email is null or undefined');
    }
    await page.waitForTimeout(2000);
  }

  async activateNewAccount(page: Page): Promise<void> {
    await page.waitForTimeout(10000);
    await page.getByRole('cell', { name: 'Welcome to JAAQ' }).click();
    await page.frameLocator('#iframeMail').getByRole('link', { name: 'ACTIVATE ACCOUNT' }).click();
    await page.getByRole('heading', { name: 'Congratulations, your account' }).isVisible();
    await page.waitForTimeout(2000);
    await page.close();
  }
}
