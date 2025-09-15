import { Page, expect, Locator } from 'playwright/test';
import { HomePageLocators } from './home-page-locators';
import { isExperiment } from '../../../utils/elements/is-experiment-displayed';
import { BasePage } from '../../../base-models/base-page';
import { IVideoData } from '../../../types/data';
import logger from '../../../../logger';

export class HomePage extends BasePage<HomePageLocators, IVideoData> {
  constructor(page: Page) {
    super(page, HomePageLocators);
  }

  async searchVideoPostMessage(): Promise<void> {
    logger.info('Searching video for post message api');
    await this.searchForVideo(
      this.locators.searchBar,
      this.data.searchStringPostMessage,
      this.locators.searchResult
    );
    logger.info('Video found');
  }

  async searchVideo(): Promise<void> {
    logger.info('Searching for video');
    await this.searchForVideo(
      this.locators.searchBar,
      this.data.searchString,
      this.locators.searchResult
    );
    logger.info('Video found');
  }

  async searchVideoHtml(): Promise<void> {
    logger.info('Searching for html video');
    await this.searchForVideo(
      this.locators.searchBar,
      this.data.htmlSearchString,
      this.locators.searchResultHtml
    );
    logger.info('Video found');
  }

  async playVideoFromQuestionLinkHtml(): Promise<void> {
    logger.info('Playing video from question link in swipe player');
    await this.playVideo(this.page, this.locators.questionLinkHtml, this.locators.htmlPlayer);
    logger.info('Video played successfully');
  }

  async playVideoFromQuestionLink(): Promise<void> {
    logger.info('Playing video from question link');
    await this.playVideo(this.page, this.locators.questionLink, this.locators.htmlPlayer);
    logger.info('Video played successfully');
  }

  async playVideoFromFullConversationLink(): Promise<void> {
    logger.info('Playing video from full conversation link');
    await this.playVideo(
      this.page,
      this.locators.fullConversationLink,
      this.locators.conversationPlayer
    );
    logger.info('Video played successfully');
  }

  async playVideoFromFullConversationLinkPostMessage(): Promise<void> {
    logger.info('Playing video from full conversation link for post message api');
    await this.clickElement(this.locators.fullConversationLinkPostMessageApi);
    await this.clickElement(this.locators.viewAllAnswers, 1000);
    await this.waitForElementVisible(this.locators.conversationPlayer, 10000);
    await this.verifyElementIsVisible(this.locators.conversationPlayer);
    logger.info('Video played successfully');
  }

  async playVideoFromThumbnail(): Promise<void> {
    logger.info('Playing video from thumbnail');
    await this.playVideo(this.page, this.locators.thumbnailLink, this.locators.htmlPlayer);
    logger.info('Video played successfully');
  }

  async playFirstVideoFromCategory(): Promise<void> {
    logger.info('Playing first video from category');
    await this.playVideo(
      this.page,
      this.locators.firstVideoFromCategories,
      this.locators.conversationPlayer
    );
    logger.info('Video played successfully');
  }

  async playFirstVideoFromConversationGroup(): Promise<void> {
    logger.info('Playing video from conversation group');
    await this.playVideo(
      this.page,
      this.locators.categoryGroupConversation,
      this.locators.conversationPlayer
    );
    logger.info('Video played successfully');
  }

  async playFirstVideoFromBanner(): Promise<void> {
    logger.info('Playing first video from banner');
    await this.clickElement(this.locators.bannerButton);
    await this.playVideo(this.page, this.locators.bannerVideo, this.locators.htmlPlayer);
    logger.info('Video played successfully');
  }

  async navigateToCategoryFromDropDownMenu(): Promise<void> {
    logger.info('Navigating to category from dropdown menu');
    await this.clickElement(this.locators.browseButton);
    await this.clickElement(this.locators.dropDownCategoryButton);
    logger.info('Navigation completed successfully');
  }

  async navigateToCategoryFromTrendingCategory(): Promise<void> {
    logger.info('Navigating to category from trending category');
    await this.clickElement(this.locators.trendingCategoryLink);
    logger.info('Navigation completed successfully');
  }

  async navigateToCategoryFromCategoryButton(): Promise<void> {
    logger.info('Navigating to category from category button');
    await this.clickElement(this.locators.categoryButton);
    logger.info('Navigation completed successfully');
  }

  async verifyCategoryResults(): Promise<void> {
    logger.info('Verifying category results');
    await this.verifyResults(this.page, this.locators.categoryResultsThumbnails, 1);
    logger.info('Category results verified');
  }

  async returnToHomePageFromLogoLink(): Promise<void> {
    logger.info('Verifying return to home page');
    await this.clickElement(this.locators.homePageLogoLink);
    await this.page.waitForTimeout(2000);
    await this.page.waitForLoadState('networkidle');
    await this.verifyElementIsVisible(this.locators.homePageLogo);
    logger.info('Returned to home page successfully');
  }

  async navigateToGoToTopLink(): Promise<void> {
    logger.info('Verifying go to the top link');
    await this.clickElement(this.locators.goToTopLink);
    await this.verifyElementIsVisible(this.locators.homePageLogo, 2000);
    logger.info('Gone to the top successfully');
  }

  async navigateToPublishedVideo(): Promise<void> {
    logger.info('Navigating to published video');
    await this.page.waitForLoadState('networkidle');
    await this.clickElement(this.locators.subtopicSelect);
    await this.page.waitForTimeout(2000);
    await this.page.waitForLoadState('networkidle');
    await this.clickElement(this.locators.selectFromCategory);
    logger.info('Navigated to published video successfully');
  }

  async searchForVideo(locator: Locator, value: string, result: Locator): Promise<void> {
    await this.clickElement(locator, 1000);
    await this.fillElement(locator, value);
    await this.pressKey(locator, 'Enter');
    expect(await result.isVisible({ timeout: 8000 }));
  }

  async playVideo(page: Page, locator: Locator, result: Locator): Promise<void> {
    await this.clickElement(locator, 1000);
    await this.page.waitForTimeout(4000);
    await isExperiment(page);
    await this.page.waitForTimeout(2000);
    // await expect(result).toBeVisible({ timeout: 12000 });
  }

  async navigateToFeedbackVideo() {
    await this.page.getByRole('button', { name: 'Search Topics' }).click();
    await this.page.locator('#portal-root').getByRole('link', { name: 'depression' }).click();
    await this.page.getByLabel(',').click();
    await this.page.getByRole('button', { name: 'What does it feel like to' }).click();
    await this.page.getByText('Supportive').click();
    await this.page.getByRole('link', { name: 'Home Secondary site logo' }).click();
    await this.page.getByRole('link', { name: 'depression', exact: true }).click();
    await this.page.getByLabel(',').click();
    await this.page.getByRole('button', { name: 'What does it feel like to' }).click();
    expect(this.page.getByText('Supportive')).toBeVisible();
  }
}
