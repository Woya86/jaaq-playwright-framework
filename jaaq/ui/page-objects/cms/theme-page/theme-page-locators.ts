import { BaseLocators } from '../../../base-models/base-locators';
import { Page, Locator } from '@playwright/test';

export class ThemePageLocators extends BaseLocators {
  public themeSettingsButton: Locator;

  public removePrimaryLogo: Locator;

  public primarySiteLogo: Locator;

  public searchField: Locator;

  public selectButton: Locator;

  public removeSecondaryLogo: Locator;

  public secondarySiteLogo: Locator;

  public colorPickerSiteBackground: Locator;

  public choseButton: Locator;

  public searchBarText: Locator;

  public colorPickerSearchBar: Locator;

  public enterCssValueField: Locator;

  public colorPickerSearchResults: Locator;

  public removeAccessPageLogo: Locator;

  public accessPageLogo: Locator;

  public colorPickerAccessPage: Locator;

  public saveAndPublishButton: Locator;

  public contentPublished: Locator;

  constructor(page: Page) {
    super(page);
    this.themeSettingsButton = this.page.getByRole('tab', { name: 'Theme Settings' });
    this.removePrimaryLogo = this.page.getByRole('button', { name: 'Remove' }).first();
    this.primarySiteLogo = this.page.locator('button#button_primarySiteLogo:has-text("Add")');
    this.searchField = this.page.getByPlaceholder('Type to search...');
    this.selectButton = this.page.getByRole('button', { name: 'Select', exact: true });
    this.removeSecondaryLogo = this.page.getByRole('button', { name: 'Remove' }).nth(1);
    this.secondarySiteLogo = this.page.locator('button#button_secondarySiteLogo:has-text("Add")');
    this.colorPickerSiteBackground = this.page.getByText('▼').first();
    this.enterCssValueField = this.page.getByRole('textbox').nth(2);
    this.choseButton = this.page.getByRole('button', { name: 'Choose' });
    this.searchBarText = this.page.getByLabel('Search Bar Placeholder Text');
    this.colorPickerSearchBar = this.page.getByText('▼').nth(1);
    this.colorPickerSearchResults = this.page.getByText('▼').nth(2);
    this.removeAccessPageLogo = this.page.getByRole('button', { name: 'Remove' }).nth(2);
    this.accessPageLogo = this.page.locator('button#button_accessPageLogo:has-text("Add")');
    this.colorPickerAccessPage = this.page.getByText('▼').nth(3);
    this.saveAndPublishButton = this.page.getByRole('button', { name: 'Save and publish' }).first();
    this.contentPublished = this.page.getByText(new RegExp('Frontend Application Subdomain'));
  }
}
