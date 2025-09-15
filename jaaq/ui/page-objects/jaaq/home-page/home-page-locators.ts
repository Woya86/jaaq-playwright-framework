import { BaseLocators } from '../../../base-models/base-locators';
import { Page, Locator, ElementHandle, FrameLocator } from '@playwright/test';
import { IVideoData } from '../../../types/data';
import { videoData } from '../../../data/video-data/VideoData';

export class HomePageLocators extends BaseLocators {
  public videoData: IVideoData;

  public searchBar: Locator;

  public searchResult: Locator;

  public searchResultHtml: Locator;

  public questionLink: Locator;

  public questionLinkHtml: Locator;

  public htmlPlayer: Locator;

  public fullConversationLink: Locator;

  public conversationPlayer: Locator;

  public thumbnailLink: Locator;

  public browseButton: Locator;

  public dropDownCategoryButton: Locator;

  public categoryResults: ElementHandle[];

  public firstVideoFromCategories: Locator;

  public categoryGroupConversation: Locator;

  public trendingCategoryLink: Locator;

  public bannerButton: Locator;

  public bannerVideo: Locator;

  public homePageLogoLink: Locator;

  public homePageLogo: Locator;

  public categoryButton: Locator;

  public goToTopLink: Locator;

  public fullConversationLinkPostMessageApi: Locator;

  public viewAllAnswers: Locator;

  public categoryResultsThumbnails: string;

  public subtopicSelect: Locator;

  public selectFromCategory: Locator;

  constructor(page: Page) {
    super(page);
    this.videoData = videoData;

    this.searchBar = this.page.getByPlaceholder('eg: What is depression');
    this.searchResult = this.page
      .locator('li')
      .filter({ hasText: this.videoData.searchResultQuestion });
    this.searchResult = this.page
      .locator('li')
      .filter({ hasText: this.videoData.searchResultQuestionPostMessage });
    this.searchResultHtml = this.page
      .locator('li')
      .filter({ hasText: this.videoData.searchResultQuestionHtml });
    this.questionLink = this.page.getByRole('button', { name: this.videoData.selectQuestionLink });
    this.questionLinkHtml = this.page.getByRole('button', {
      name: this.videoData.selectQuestionLinkHtml
    });
    this.htmlPlayer = this.page.locator('video');
    this.fullConversationLink = this.page
      .locator('li')
      .filter({ hasText: this.videoData.fullConversationText })
      .getByRole('link');
    this.fullConversationLinkPostMessageApi = this.page
      .locator('li')
      .filter({ hasText: this.videoData.fullConversationTextPostMessageApi })
      .getByRole('link');
    this.conversationPlayer = this.page
      .frameLocator('iframe[title="jaaq-iframe"]')
      .locator('#helper-video');
    this.thumbnailLink = this.page
      .locator('li')
      .filter({ hasText: videoData.fullConversationText })
      .getByRole('button')
      .first();
    this.browseButton = this.page.getByRole('button', { name: 'Topics' });
    this.dropDownCategoryButton = this.page.locator('#portal-root').getByRole('link', {
      name: this.videoData.dropdownCategoryName
    });
    this.categoryResults = [];
    this.firstVideoFromCategories = this.page.getByRole('link').filter({ hasText: /^$/ }).first();
    this.categoryGroupConversation = this.page.getByRole('link', { name: 'conversation link' }).first();
    this.trendingCategoryLink = this.page.getByLabel(this.videoData.trendingCategoryName);
    this.bannerButton = this.page.locator('.swiper-pagination-bullet').first();
    this.bannerVideo = this.page.getByRole('link', { name: 'banner slider item' }).first();
    this.homePageLogoLink = this.page.getByRole('link', { name: 'Home Secondary site logo' });
    this.homePageLogo = this.page.getByRole('img', { name: 'Company background image' });
    this.categoryButton = page.getByLabel(videoData.categoryName);
    this.goToTopLink = this.page.getByRole('button', { name: 'Go to top' });
    this.viewAllAnswers = this.page.getByRole('button', { name: 'View All Answers' });
    this.categoryResultsThumbnails = '.PortraitCard_holder__QrWRd';
    this.subtopicSelect = this.page.getByRole('link', { name: 'jovotestsubtopic' });
    this.selectFromCategory = page.getByRole('link').filter({ hasText: /^$/ }).first();
  }
}
