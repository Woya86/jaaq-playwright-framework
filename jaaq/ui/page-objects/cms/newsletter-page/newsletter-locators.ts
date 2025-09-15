import { BaseLocators } from '../../../base-models/base-locators';
import { Page, Locator } from '@playwright/test';

export class NewsletterLocators extends BaseLocators {
  public moreOptions: Locator;

  public newsletterTab: Locator;

  public newsletterCheck: Locator;

  public saveAndPublishButton: Locator;

  public contentPublishedMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.moreOptions = this.page.getByRole('button', { name: 'View more options' });
    this.newsletterTab = this.page.getByRole('tab', { name: 'Newsletter Settings' });
    this.newsletterCheck = this.page.getByLabel('Sign up to Newsletter');
    this.saveAndPublishButton = this.page.getByRole('button', { name: 'Save and publish' }).first();
    this.contentPublishedMessage = this.page.getByText('Log In Required (the value that was used in the last build of the site)');
  }
}
