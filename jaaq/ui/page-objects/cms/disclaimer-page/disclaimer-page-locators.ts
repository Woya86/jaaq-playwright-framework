import { BaseLocators } from '../../../base-models/base-locators';
import { Page, Locator } from '@playwright/test';

export class DisclaimerPageLocators extends BaseLocators {
  public disclaimerButton: Locator;

  public disclaimerTitle: Locator;

  public disclaimerText: Locator;

  public addContentButton: Locator;

  public urlField: Locator;

  public youtubeIcon: Locator;

  public networkText: Locator;

  public addDisclaimerLink: Locator;

  public addUrl: Locator;

  public urlValue: Locator;

  public linkTitle: Locator;

  public newTabCheckbox: Locator;

  public expandSitesButton: Locator;

  public expandCmsWebsiteButton: Locator;

  public expandPagesButton: Locator;

  public expandChildPagesButton: Locator;

  public privacyAndPolicyPage: Locator;

  public selectMedia: Locator;

  public newSiteImg: Locator;

  public jaaqOrgImg: Locator;

  public coffeeCupImg: Locator;

  public selectButton: Locator;

  public submitButton: Locator;

  public saveAndPublishButton: Locator;

  public contentPublishedMessage: Locator;

  public deleteButton: Locator;

  public confirmDelete: Locator;

  public removeContent: Locator;

  constructor(page: Page) {
    super(page);
    this.disclaimerButton = this.page.getByRole('tab', { name: 'Disclaimer' });
    this.disclaimerTitle = this.page.getByLabel('Disclaimer Title');
    this.disclaimerText = this.page.getByLabel('Disclaimer Text');
    this.addContentButton = this.page.getByRole('button', { name: 'Add content' });
    this.urlField = this.page.getByLabel('Url*');
    this.youtubeIcon = this.page.getByRole('combobox');
    this.networkText = this.page.getByLabel('Label');
    this.addDisclaimerLink = this.page.getByRole('button', { name: 'Disclaimer Links: Add url' });
    this.addUrl = this.page.getByPlaceholder('URL');
    this.urlValue = this.page.getByPlaceholder('#value or ?key=value');
    this.linkTitle = this.page.locator('#nodeNameLinkPicker');
    this.newTabCheckbox = this.page.locator('umb-checkbox svg');
    this.expandSitesButton = this.page
      .locator('#treePicker')
      .getByRole('button', { name: 'Expand child items for Sites' });
    this.expandCmsWebsiteButton = this.page
      .getByRole('button', {
        name: 'Expand child items for vegacms',
        exact: true
      })
      .nth(1);
    this.expandPagesButton = this.page.getByRole('link', { name: 'Pages', exact: true });
    this.expandChildPagesButton = this.page.getByRole('button', {
      name: 'Expand child items for Pages'
    });
    this.privacyAndPolicyPage = this.page.getByRole('button', { name: 'Privacy & Cookie Policy' });
    this.selectMedia = this.page.getByRole('button', { name: 'Select media' });
    this.newSiteImg = this.page.getByRole('button', { name: 'Sites Sites' });
    this.jaaqOrgImg = this.page.getByRole('button', { name: 'jaaq.org jaaq.org' });
    this.coffeeCupImg = this.page.getByRole('button', { name: 'Coffee Cup Double', exact: true });
    this.selectButton = this.page.getByRole('button', { name: 'Select', exact: true });
    this.submitButton = this.page.getByRole('button', { name: 'Submit' });
    this.saveAndPublishButton = this.page.getByRole('button', { name: 'Save and publish' }).first();
    this.contentPublishedMessage = this.page.getByText(
      "If turned on, the login form will be hidden and only 'Sign with SSO' will be available."
    );
    this.deleteButton = this.page.getByRole('button', { name: 'Delete', exact: true }).nth(4);
    this.confirmDelete = this.page.getByRole('button', { name: 'Yes, delete' });
    this.removeContent = this.page.getByRole('button', { name: 'Remove New Site' });
  }
}
