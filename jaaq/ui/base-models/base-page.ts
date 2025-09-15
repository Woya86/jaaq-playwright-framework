import logger from '../../logger';
import { Page, Locator, expect, ElementHandle } from 'playwright/test';
import { IBaseData } from '../types/data';
import { IBaseLocators } from '../types/locators';
import path from 'path';

export class BasePage<
  T extends IBaseLocators,
  D extends IBaseData = IBaseData,
  P extends IBaseData = IBaseData
> {
  protected page: Page;

  protected locators: T;

  protected data: D = {} as D;

  protected additionalData: P = {} as P;

  constructor(page: Page, LocatorsClass: new (page: Page) => T) {
    this.page = page;
    this.locators = new LocatorsClass(page);
  }

  public setData(data: D) {
    this.data = data;
  }

  public setAdditionalData(data: P) {
    this.additionalData = data;
  }

  //Interaction Methods

  public async goToUrl(url: string): Promise<void> {
    await this.page.goto(url);
  }

  protected async clickElement(locator: Locator, timeout = 0): Promise<void> {
    try {
      await this.page.waitForTimeout(timeout);
      const maxAttempts: number = 2;
      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
          //  await locator.waitFor();
          await locator.click();
          return;
        } catch (error) {
          logger.debug(`Click attempt ${attempt} failed: ${error}`);
        }
      }
      throw new Error(`Failed to click element after ${maxAttempts} attempts.`);
    } catch (error) {
      logger.error(`Error in clickElement: ${error}`);
      throw error;
    }
  }

  async fillElement(locator: Locator, string: string): Promise<void> {
    try {
      // await locator.waitFor();
      let filledText = await locator.inputValue({ timeout: 10000 });
      while (filledText !== string) {
        await locator.fill(string);
        filledText = await locator.inputValue();
      }
    } catch (error) {
      logger.error(`Error in fillElement: ${error}`);
      throw error;
    }
  }

  async waitForElementVisible(locator: Locator, timeout = 10000): Promise<void> {
    try {
      await locator.waitFor({ state: 'visible', timeout });
    } catch (error) {
      logger.error(`Error in waitForElementVisible: ${error}`);
      throw error;
    }
  }

  async pressKey(locator: Locator, key: string): Promise<void> {
    try {
      await locator.press(key);
    } catch (error) {
      logger.debug(`Error in pressKey: ${error}`);
      throw error;
    }
  }

  async checkElement(locator: Locator, timeout = 0): Promise<void> {
    try {
      await this.page.waitForTimeout(timeout);
      // await locator.waitFor();
      await locator.click();
    } catch (error) {
      logger.debug(`Error in check element: ${error}`);
    }
  }

  async uploadFiles(locator: Locator, pathToFile: string) {
    try {
      // await locator.waitFor();
      const filePath = path.join(__dirname, pathToFile);
      await locator.setInputFiles(filePath);
    } catch (error) {
      logger.debug(`Error in upload element: ${error}`);
    }
  }

  async getElementText(locator: Locator): Promise<string> {
    try {
      // await locator.waitFor();
      const text = (await locator.textContent()) || '';
      return text;
    } catch (error) {
      logger.error(`Error in getElementText: ${error}`);
      throw error;
    }
  }

  async takeScreenshot(path: string): Promise<void> {
    try {
      await this.page.screenshot({ path });
    } catch (error) {
      logger.error(`Error in takeScreenshot: ${error}`);
      throw error;
    }
  }

  async getElementAttribute(locator: Locator, attribute: string): Promise<string | null> {
    try {
      // await locator.waitFor();
      const attrValue = await locator.getAttribute(attribute);
      return attrValue;
    } catch (error) {
      logger.error(`Error in getElementAttribute: ${error}`);
      throw error;
    }
  }

  async hoverOverElement(locator: Locator): Promise<void> {
    try {
      // await locator.waitFor();
      await locator.hover();
    } catch (error) {
      logger.error(`Error in hoverOverElement: ${error}`);
      throw error;
    }
  }

  async focusOnElement(locator: Locator): Promise<void> {
    try {
      // await locator.waitFor();
      await locator.focus();
    } catch (error) {
      logger.error(`Error in focusOnElement: ${error}`);
      throw error;
    }
  }

  async waitForPartialUrl(partialUrl: string, timeout = 20000): Promise<void> {
    try {
      await this.page.waitForTimeout(2500);
      await this.page.waitForURL((url) => url.toString().includes(partialUrl), {
        timeout: timeout
      });
    } catch (error) {
      logger.error(`Error in waitForPartialUrl: ${error}`);
      throw error;
    }
  }

  // Verification Methods

  async verifyElementIsVisible(locator: Locator, timeout = 0): Promise<void> {
    try {
      await this.page.waitForTimeout(timeout);
      const isVisible = await locator.isVisible();
      expect(isVisible).toBe(true);
    } catch (error) {
      logger.error(`Element is not visible: ${locator}. Error: ${error}`);
      throw error;
    }
  }

  async verifyElementContainsText(locator: Locator, text: string): Promise<void> {
    try {
      const elementText = await locator.textContent();
      expect(elementText).toContain(text);
    } catch (error) {
      logger.error(`Element does not contain text: ${text}. Error: ${error}`);
      throw error;
    }
  }

  async verifyUrlContains(partialUrl: string, timeout = 10000): Promise<void> {
    try {
      expect(
        await this.page.waitForURL((url) => url.toString().includes(partialUrl), {
          timeout: timeout
        })
      );
    } catch (error) {
      logger.error(`URL does not contain: ${partialUrl}. Error: ${error}`);
      throw error;
    }
  }

  async verifyElementAttribute(locator: Locator, attribute: string, value: string): Promise<void> {
    try {
      const attrValue = await locator.getAttribute(attribute);
      expect(attrValue).toBe(value);
    } catch (error) {
      logger.error(`Element's attribute '${attribute}' is not: ${value}. Error: ${error}`);
      throw error;
    }
  }

  async verifyResults(page: Page, locator: string, categoryResults: number): Promise<void> {
    const expectedCount = categoryResults;
    let retries = 5;
    let results: ElementHandle[] = [];

    try {
      while (retries > 0) {
        results = await page.$$(locator);

        if (results.length === expectedCount) {
          return;
        } else {
          await page.waitForTimeout(1500);
          retries--;
        }
      }
      expect(results.length).toBe(expectedCount);
    } catch (error) {
      logger.error(`Error during verification of results for locator '${locator}': ${error}`);
      throw error;
    }
  }
}
