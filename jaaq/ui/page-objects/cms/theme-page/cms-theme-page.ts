import { Page, expect } from 'playwright/test';
import logger from '../../../../logger';
import { BasePage } from '../../../base-models/base-page';
import { ThemePageLocators } from './theme-page-locators';
import { ICmsData } from '../../../types/data';

export class CmsThemePage extends BasePage<ThemePageLocators, ICmsData> {
  constructor(page: Page) {
    super(page, ThemePageLocators);
  }

  async editThemeSetings(): Promise<void> {
    await this.navigateToThemeSettings();
    await this.editPrimaryLogo(this.data.editTheme.primaryLogoValue, this.data.cmsSearchLogo);
    await this.editSecondaryLogo(this.data.editTheme.secondaryLogoValue, this.data.cmsSearchLogo);
    await this.editSiteBackgroundColor(this.data.editTheme.backgroundColor);
    await this.editSearchBarText(this.data.editTheme.searchbarText);
    await this.editSearchBarColor(this.data.editTheme.searchbarColor);
    await this.editSearchResultsColor(this.data.editTheme.searchResultsColor);
    await this.editAccessPageLogo(this.data.editTheme.accessLogo, this.data.cmsSearchLogo);
    await this.editAccessPageColor(this.data.editTheme.accessPageColor);
    await this.saveAndPublish();
  }

  async navigateToThemeSettings(): Promise<void> {
    logger.info('Navigating to theme settings');
    await this.clickElement(this.locators.themeSettingsButton);
    logger.info('Navigated to theme settings');
  }

  async editPrimaryLogo(logo: string, search: string): Promise<void> {
    logger.info(`Editing primary logo`);
    await this.clickElement(this.locators.removePrimaryLogo);
    await this.clickElement(this.locators.primarySiteLogo);
    await this.clickElement(this.locators.searchField);
    await this.page.waitForTimeout(1000);
    await this.fillElement(this.locators.searchField, search);
    await this.page.waitForTimeout(2000);
    let primaryLogo = this.page.getByText(logo, { exact: true }).first();
    if (!(await primaryLogo.isVisible())) {
      primaryLogo = this.page.getByRole('button', { name: logo, exact: true });
    }
    await this.clickElement(primaryLogo);
    await this.page.waitForTimeout(1000);
    await this.clickElement(this.locators.selectButton);
    await this.page.waitForTimeout(1000);
    logger.info(`Edited primary logo`);
    await this.page.waitForTimeout(1000);
  }

  async editSecondaryLogo(logo: string, search: string): Promise<void> {
    logger.info(`Editing secondary logo`);
    await this.clickElement(this.locators.removeSecondaryLogo);
    await this.clickElement(this.locators.secondarySiteLogo);
    await this.clickElement(this.locators.searchField);
    await this.page.waitForTimeout(1000);
    await this.fillElement(this.locators.searchField, search);
    await this.page.waitForTimeout(2000);
    let secondaryLogo = this.page.getByText(logo, { exact: true }).first();
    if (!(await secondaryLogo.isVisible())) {
      secondaryLogo = this.page.getByRole('button', { name: logo, exact: true });
    }
    await this.clickElement(secondaryLogo);
    await this.clickElement(this.locators.selectButton);
    logger.info(`Edited secondary logo`);
  }

  async editSiteBackgroundColor(color: string): Promise<void> {
    logger.info('Editing site background color');
    await this.clickElement(this.locators.colorPickerSiteBackground);
    await this.fillElement(this.locators.enterCssValueField, color);
    await this.clickElement(this.locators.choseButton);
    logger.info('Edited site background color');
  }

  async editSearchBarText(text: string): Promise<void> {
    logger.info('Editing search bar text');
    await this.fillElement(this.locators.searchBarText, text);
    logger.info('Edited search bar text');
  }

  async editSearchBarColor(color: string): Promise<void> {
    logger.info('Editing search bar color');
    await this.clickElement(this.locators.colorPickerSearchBar);
    await this.fillElement(this.locators.enterCssValueField, color);
    await this.clickElement(this.locators.choseButton);
    logger.info('Edited search bar color');
  }

  async editSearchResultsColor(color: string): Promise<void> {
    logger.info('Editing search results color');
    await this.clickElement(this.locators.colorPickerSearchResults);
    await this.fillElement(this.locators.enterCssValueField, color);
    await this.clickElement(this.locators.choseButton);
    logger.info('Edited search results color');
  }

  async editAccessPageLogo(logo: string, search: string): Promise<void> {
    logger.info('Editing access page logo');
    await this.clickElement(this.locators.removeAccessPageLogo);
    await this.clickElement(this.locators.accessPageLogo);
    await this.clickElement(this.locators.searchField);
    await this.page.waitForTimeout(1000);
    await this.fillElement(this.locators.searchField, search);
    await this.page.waitForTimeout(2000);
    const accessLogo = this.page.getByText(logo, { exact: true }).first();
    await this.clickElement(accessLogo);
    await this.clickElement(this.locators.selectButton);
    logger.info('Edited access page logo');
  }

  async editAccessPageColor(color: string): Promise<void> {
    logger.info('Editing access page color');
    await this.clickElement(this.locators.colorPickerAccessPage);
    await this.fillElement(this.locators.enterCssValueField, color);
    await this.clickElement(this.locators.choseButton);
    logger.info('Edited access page color');
  }

  async saveAndPublish(): Promise<void> {
    logger.info('Saving changes');
    await this.clickElement(this.locators.saveAndPublishButton);
    await expect(this.locators.contentPublished).toBeVisible();
    logger.info('Changes saved');
  }
}
