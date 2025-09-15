import { BaseLocators } from '../../../base-models/base-locators';
import { Page, Locator } from '@playwright/test';

export class WebsiteLocators extends BaseLocators {
  public primarySiteLogo: Locator;

  public secondarySiteLogo: Locator;

  public searchField: Locator;

  public siteBackgroundMain: Locator;

  public searchResultsContainer: Locator;

  public headerElement: Locator;

  public footerElement: Locator;

  public testColumn: Locator;

  public testFooterText: Locator;

  public newsletterHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.primarySiteLogo = this.page.getByRole('img', { name: 'Company logo' });
    this.secondarySiteLogo = this.page.locator('img[alt="Secondary site logo"]').first();
    this.searchField = this.page.getByPlaceholder('eg: What is sleep?');
    this.siteBackgroundMain = this.page.getByRole('main');
    this.searchResultsContainer = this.page.locator(
      '.ConversationSearchSuggestionsDropdown_container__LwrKQ'
    );
    this.headerElement = this.page.locator(
      '//Header[@class="Header_header__NLhag Header_normalHeight__MGGLE"]'
    );
    this.footerElement = this.page.locator('//Footer[@class="Footer_footer__Q5T55"]');
    this.testColumn = this.page.getByRole('heading', { name: 'Test column' });
    this.testFooterText = this.page.getByText('Test footer text');
    this.newsletterHeading = this.page.getByRole('heading', {
      name: 'Sign up to hear more from JAAQ'
    });
  }
}
