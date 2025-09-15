import { BaseLocators } from '../../../base-models/base-locators';
import { Page, Locator } from 'playwright/test';

export class AddPagesLocators extends BaseLocators {
  public expandVegaCmsButton: Locator;

  public expandPagesButton: Locator;

  public homePageLocator: Locator;

  public createNewPageButton: Locator;

  public simpleTextPage: Locator;

  public titleField: Locator;

  public paragraphField: Locator;

  public seoTabButton: Locator;

  public seoTitleField: Locator;

  public seoDescriptionField: Locator;

  public seoKeywordField: Locator;

  public seoKeywordInputField: Locator;

  public openGraphTabButton: Locator;

  public openGraphTitle: Locator;

  public openGraphDescription: Locator;

  public selectImage: Locator;

  public newSiteImg: Locator;

  public jaaqOrgImg: Locator;

  public coffeeCupImg: Locator;

  public selectButton: Locator;

  public saveAndPublishButton: Locator;

  public contentPublishedMessage: Locator;

  public enterNameField: Locator;

  public selectNewPage: Locator;

  constructor(page: Page) {
    super(page);
    this.expandVegaCmsButton = this.page.getByRole('button', {
      name: 'Expand child items for vegacms',
      exact: true
    });
    this.expandPagesButton = this.page.getByRole('link', { name: 'Pages', exact: true });
    this.homePageLocator = this.page.getByRole('link', { name: 'Home Page', exact: true });
    this.createNewPageButton = this.page.getByRole('button', { name: 'Create', exact: true });
    this.simpleTextPage = this.page.getByRole('button', { name: 'Simple Text Page' });
    this.titleField = this.page.locator('#title');
    this.paragraphField = this.page
      .locator('iframe[title="Rich Text Area"]')
      .contentFrame()
      .getByRole('paragraph');
    this.seoTabButton = this.page.getByRole('tab', { name: 'SEO' });
    this.seoTitleField = this.page.getByLabel('Seo Title');
    this.seoDescriptionField = this.page.getByLabel('Seo Description');
    this.seoKeywordField = this.page.locator('//div[@ng-if="!isLoading"]');
    this.seoKeywordInputField = this.page.locator('//input[@id="seoKeywords"]');
    this.openGraphTabButton = this.page.getByRole('tab', { name: 'Open Graph' });
    this.openGraphTitle = this.page.locator('#openGraphTitle');
    this.openGraphDescription = this.page.getByLabel('Description', { exact: true });
    this.selectImage = this.page.getByRole('button', { name: 'Add' });
    this.newSiteImg = this.page.getByRole('button', { name: 'Sites Sites' });
    this.jaaqOrgImg = this.page.getByRole('button', { name: 'jaaq.org jaaq.org' });
    this.coffeeCupImg = this.page.getByRole('button', { name: 'Coffee Cup Double', exact: true });
    this.selectButton = this.page.getByRole('button', { name: 'Select', exact: true });
    this.saveAndPublishButton = this.page.getByRole('button', { name: 'Save and publish' }).first();
    this.contentPublishedMessage = this.page.getByText('Content published:');
    this.enterNameField = this.page.getByPlaceholder('Enter a name...');
    this.selectNewPage = this.page.locator(
      'div.umb-content-grid__item.umb-outline.umb-outline--surrounding.-clickable span:has-text("Test name")'
    );
  }
}
