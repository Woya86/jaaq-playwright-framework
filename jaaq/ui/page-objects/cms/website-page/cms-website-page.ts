import { Page, Locator, expect } from 'playwright/test';
import logger from '../../../../logger';
import { BasePage } from '../../../base-models/base-page';
import { WebsiteLocators } from './website-locators';
import { ICmsData } from '../../../types/data';

export class CmsWebsitePage extends BasePage<WebsiteLocators, ICmsData> {
  constructor(page: Page) {
    super(page, WebsiteLocators);
  }

  async verifyThemeChanges(): Promise<void> {
    logger.info('Waiting for 30 seconds for changes to be displayed');
    await this.page.waitForTimeout(30000);
    logger.info('Navigating to cms Website');
    await this.page.goto(this.data.cmsWebsiteEditedUrl);
    await this.page.waitForLoadState('networkidle');

    logger.info('Checking the theme changes');
    const isSecondaryLogo = await this.verifyImgSrcString(this.locators.secondarySiteLogo, 'jaaq');
    expect(isSecondaryLogo).toBe(true);
    await this.locators.searchField.waitFor({ timeout: 3000 });

    await this.locators.searchField.click();
    const isSearchFieldCss = await this.verifyCssVariable(
      this.locators.searchField,
      'background-color',
      this.data.editTheme.searchbarColor
    );

    expect(isSearchFieldCss).toBe(true);
    const isSiteBackgroundCss = await this.verifyCssVariable(
      this.locators.siteBackgroundMain,
      '--background-color',
      this.data.editTheme.backgroundColor
    );
    expect(isSiteBackgroundCss).toBe(true);
    await this.fillElement(this.locators.searchField, 'depress');
    await this.locators.searchResultsContainer.waitFor();
    const isSearchResultsCss = await this.verifyCssVariable(
      this.locators.searchResultsContainer,
      '--background-color',
      this.data.editTheme.searchResultsColor
    );
    expect(isSearchResultsCss).toBe(true);
    logger.info('Theme changes are displayed correctly');
  }

  async verifyImgSrcString(locator: Locator, string: string): Promise<boolean> {
    const imgSrc = await locator.getAttribute('src');
    expect(imgSrc).not.toBeNull();
    expect(imgSrc).toContain(string);
    return true;
  }

  async verifyCssVariable(
    locator: Locator,
    variableName: string,
    expectedValue: string
  ): Promise<boolean> {
    const actualValue = await locator.evaluate((element, variableName) => {
      return getComputedStyle(element).getPropertyValue(variableName).trim();
    }, variableName);
    logger.info('expected value: ' + expectedValue);
    logger.info('actual value: ' + actualValue);

    const normalizeColor = (color: string) => {
      if (color.startsWith('rgb')) {
        const rgbValues = color.match(/\d+/g);
        if (rgbValues) {
          return (
            '#' +
            (
              (1 << 24) +
              (parseInt(rgbValues[0]) << 16) +
              (parseInt(rgbValues[1]) << 8) +
              parseInt(rgbValues[2])
            )
              .toString(16)
              .slice(1)
              .toUpperCase()
          );
        }
      }
      return color.toUpperCase();
    };

    const normalizedExpectedValue = normalizeColor(expectedValue);
    const normalizedActualValue = normalizeColor(actualValue);

    logger.info('normalized expected value: ' + normalizedExpectedValue);
    logger.info('normalized actual value: ' + normalizedActualValue);

    return normalizedActualValue === normalizedExpectedValue;
  }

  async verifyScriptSettings(): Promise<void> {
    logger.info('Waiting for 30 seconds for changes to be displayed');
    await this.page.waitForTimeout(30000);
    logger.info('Navigating to cms Website');
    await this.page.goto(this.data.cmsWebsiteEditedUrl);
    await this.page.waitForLoadState('networkidle');
    await this.page.reload();
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(10000);
    await this.verifyScript(
      this.data.cmsGoogleAnalytics,
      this.data.cmsGoogleTagManager,
      this.data.cmsCookies
    );
  }

  async verifyScript(
    googleAnalytic: string,
    googleTagManager: string,
    cookie: string
  ): Promise<void> {
    const settings = [
      {
        value: googleAnalytic,
        selector: `[src*="googletagmanager.com/gtm.js?id=${googleAnalytic}"]`,
        attribute: 'src',
        additionalString: null
      },
      {
        value: googleTagManager,
        selector: 'script#google-tag-script',
        attribute: null,
        additionalString: null
      },
      {
        value: googleTagManager,
        selector: 'script#google-tag-settings',
        attribute: null,
        additionalString: null
      },
      {
        value: cookie,
        selector: 'script#cookiePro',
        attribute: 'data-domain-script',
        additionalString: null
      }
    ];

    for (const { value, selector, attribute, additionalString } of settings) {
      const exists = await this.verifyElementExists(selector, value, attribute, additionalString);
      expect(exists).toBe(true);
    }
  }

  async verifyElementExists(
    selector: string,
    value: string,
    attribute: string | null,
    additionalString: string | null
  ): Promise<boolean> {
    logger.info(`Waiting for selector: ${selector}`);
    await this.page.waitForTimeout(5000);
    const elements = await this.page.$$(selector);
    logger.info(`Found ${elements.length} elements with selector: ${selector}`);

    for (const element of elements) {
      let content: string | null;
      if (attribute) {
        content = await element.getAttribute(attribute);
        logger.info(`Checking attribute ${attribute} of element with selector: ${selector}`);
      } else {
        content = await element.innerHTML();
        logger.info(`Checking inner HTML of element with selector: ${selector}`);
      }
      logger.info(`Content: ${content}`);
      logger.info(`Looking for value: ${value}`);
      if (additionalString) {
        logger.info(`Looking for additional string: ${additionalString}`);
      }
      if (
        content &&
        content.includes(value) &&
        (!additionalString || content.includes(additionalString))
      ) {
        logger.info(`Found value: ${value}`);
        return true;
      }
    }
    logger.info(`Did not find value: ${value}`);
    return false;
  }

  async verifyHeaderAndFooterChanges(): Promise<void> {
    logger.info('Waiting for 30 seconds for changes to be displayed');
    await this.page.waitForTimeout(30000);
    logger.info('Navigating to cms Website');
    await this.page.goto(this.data.cmsWebsiteEditedUrl);
    await this.page.waitForLoadState('networkidle');
    const isHeader = await this.verifyCssVariable(
      this.locators.headerElement,
      '--swiper-theme-color',
      '#007aff'
    );
    const isFooter = await this.verifyCssVariable(
      this.locators.footerElement,
      '--swiper-theme-color',
      '#007aff'
    );
    expect(isHeader).toBe(true);
    expect(isFooter).toBe(true);
    await expect(this.locators.testColumn).toBeVisible();
    await expect(this.locators.testFooterText).toBeVisible();
  }

  async verifyDisclamerChanges(): Promise<void> {
    logger.info('Waiting for 30 seconds for changes to be displayed');
    await this.page.waitForTimeout(30000);
    logger.info('Navigating to cms Website');
    await this.page.goto(this.data.cmsWebsiteEditedUrl);
    await this.page.waitForLoadState('networkidle');
  }

  async verifyNewPages(): Promise<void> {
    logger.info('Waiting for 30 seconds for changes to be displayed');
    await this.page.waitForTimeout(30000);
    logger.info('Navigating to cms Website');
    await this.page.goto(this.data.cmsWebsiteEditedUrl);
    await this.page.waitForLoadState('networkidle');
    logger.info('Checking the theme changes');
    const page1Promise = this.page.waitForEvent('popup');
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await this.page.waitForTimeout(500);
    await this.clickElement(this.page.getByRole('link', { name: 'Test name' }));
    const page1 = await page1Promise;
    await expect(page1.getByText('404')).toBeVisible({ timeout: 5000 });
  }
}
