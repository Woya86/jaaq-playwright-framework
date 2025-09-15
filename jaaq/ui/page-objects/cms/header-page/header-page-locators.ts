import { BaseLocators } from '../../../base-models/base-locators';
import { Page, Locator } from '@playwright/test';

export class HeaderPageLocators extends BaseLocators {
  public headerTabButton: Locator;

  public backgroundColor: Locator;

  public backgroundColorField: Locator;

  public chooseButton: Locator;

  public addButton: Locator;

  public urlField: Locator;

  public keyValueField: Locator;

  public linkTitleField: Locator;

  public newWindowCheckbox: Locator;

  public expandSitesButton: Locator;

  public expandCmsWebsiteButton: Locator;

  public expandPagesButton: Locator;

  public selectHomePage: Locator;

  public submitButton: Locator;

  public footerText: Locator;

  public deleteFooterColumn: Locator;

  public confirmFooterColumnDelete: Locator;

  public addFooterColumn: Locator;

  public footerTitleInput: Locator;

  public addUrlFooter: Locator;

  public addUrlFooterValue: Locator;

  public footerUrlValue: Locator;

  public linkTitleFooter: Locator;

  public selectAboutUsPage: Locator;

  public subscriptionFormCheck: Locator;

  public saveAndPublishButton: Locator;

  public contentPublishedMessage: Locator;

  public removeHomePage: Locator;

  public deleteFooterPage: Locator;

  public confirmDeleteFooter: Locator;

  public selectTestPage: Locator;

  public selectCmsWebsite: Locator;

  constructor(page: Page) {
    super(page);
    this.headerTabButton = this.page.getByRole('tab', { name: 'Header And Footer Settings' });
    this.backgroundColor = this.page.getByText('▼').nth(4);
    this.backgroundColorField = this.page.getByRole('textbox').nth(2);
    this.chooseButton = this.page.getByRole('button', { name: 'Choose' });
    this.addButton = this.page.getByRole('button', { name: 'Hamburger Navigation Menu' });
    this.urlField = this.page.getByPlaceholder('URL');
    this.keyValueField = this.page.getByPlaceholder('#value or ?key=value');
    this.linkTitleField = this.page.getByPlaceholder('Enter a name...').nth(2);
    this.newWindowCheckbox = this.page.locator('umb-checkbox svg');
    this.expandSitesButton = this.page
      .locator('#treePicker')
      .getByRole('button', { name: 'Expand child items for Sites' });
    this.expandCmsWebsiteButton = this.page
      .getByRole('button', {
        name: 'Expand child items for vegacms',
        exact: true
      })
      .nth(1);
    this.expandPagesButton = this.page.getByRole('button', {
      name: 'Expand child items for Pages'
    });
    this.selectHomePage = this.page.getByRole('button', { name: 'Home Page', exact: true });
    this.submitButton = this.page.getByRole('button', { name: 'Submit' });
    this.footerText = this.page.getByLabel('Footer Text');
    this.deleteFooterColumn = this.page.getByRole('button', { name: 'Delete', exact: true }).nth(2);
    this.confirmFooterColumnDelete = this.page.getByRole('button', { name: 'Yes, delete' });
    this.addFooterColumn = this.page.getByRole('button', { name: 'Add content' });
    this.footerTitleInput = this.page.getByLabel('Title', { exact: true });
    this.addUrlFooter = this.page.getByRole('button', { name: 'Links: Add url' });
    this.addUrlFooterValue = this.page.getByPlaceholder('URL');
    this.footerUrlValue = this.page.getByPlaceholder('#value or ?key=value');
    this.linkTitleFooter = this.page.getByPlaceholder('Enter a name...').nth(2);
    this.selectAboutUsPage = this.page.getByRole('button', { name: 'About us' });
    this.subscriptionFormCheck = this.page.getByLabel('Subscription Form Visibility');
    this.saveAndPublishButton = this.page.getByRole('button', { name: 'Save and publish' }).first();
    this.contentPublishedMessage = this.page.getByText(
      'Log In Required (the value that was used in the last build of the site)'
    );
    this.removeHomePage = this.page.getByRole('button', { name: 'Remove Home Page' });
    this.deleteFooterPage = this.page.getByRole('button', { name: 'Delete', exact: true }).nth(2);
    this.confirmDeleteFooter = this.page.getByRole('button', { name: 'Yes, delete' });
    this.selectTestPage = this.page.getByRole('button', { name: 'Test name' }).first();
    this.selectCmsWebsite = this.page.locator('#tree').getByRole('link', { name: 'vegacms' });
  }
}
