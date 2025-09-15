import { Page } from 'playwright';
import { BasePage } from '../../base-models/base-page';
import { accessibilityService } from '../../utils/accessibility/accessibility-service';
import { HomePageJaaqLocators } from './home-page-locators';
import { IJaaqData } from '../../types/data';

export class HomePageJaaq extends BasePage<HomePageJaaqLocators, IJaaqData> {
  constructor(page: Page) {
    super(page, HomePageJaaqLocators);
  }

  async navigateToHomePage() {
    await this.goToUrl(this.data.url);
    await this.page.getByLabel('Hide survey').click();
    await this.page.getByRole('button', { name: 'Only necessary' }).click();
  }

  async scanHomePage() {
    await this.navigateToHomePage();
    await accessibilityService(this.page, 'login-page');
  }

  async scanBrowsTopics() {
    await this.navigateToHomePage();
    await this.page.getByRole('button', { name: 'Search Topics' }).click();
    await accessibilityService(this.page, 'search-topics');
  }

  async scanSearch() {
    await this.navigateToHomePage();
    await this.page.getByPlaceholder('Search your mental health').click();
    await this.page.getByPlaceholder('Search your mental health').fill('sleep');
    await accessibilityService(this.page, 'search-bar');
  }

  async scanShareYourStory() {
    await this.navigateToHomePage();
    await this.page.getByRole('link', { name: 'Share Your Story', exact: true }).click();
    await this.page.waitForLoadState('networkidle');
    await accessibilityService(this.page, 'share-your-story');
  }

  async scanConversationSummary() {
    await this.navigateToHomePage();
    await this.page.getByRole('link', { name: 'Davina McCall MBE profile' }).first().click();
    await this.page.waitForLoadState('networkidle');
    await accessibilityService(this.page, 'conversation-summary');
  }

  async scanConversation() {
    await this.navigateToHomePage();
    await this.page.getByRole('link', { name: 'Davina McCall MBE profile' }).first().click();
    await this.page.getByRole('button', { name: 'Conversation' }).click();
    await this.page.waitForTimeout(5000);
    await accessibilityService(this.page, 'conversation-converastion');
  }

  async scanTranscripts() {
    await this.navigateToHomePage();
    await this.page.getByRole('link', { name: 'Davina McCall MBE profile' }).first().click();
    await this.page.getByRole('button', { name: 'Transcripts' }).click();
    await this.page.waitForLoadState('networkidle');
    await accessibilityService(this.page, 'conversation-transcripts');
  }

  async scanSubtopicPage() {
    await this.navigateToHomePage();
    await this.page.getByRole('button', { name: 'Search Topics' }).click();
    await this.page.getByRole('link', { name: 'world leading experts' }).click();
    await this.page.waitForLoadState('networkidle');
    await accessibilityService(this.page, 'subtopic-page');
  }

  async scanPartnershipSubtopicPage() {
    await this.navigateToHomePage();
    await this.page.getByRole('button', { name: 'Browse Topics' }).click();
    await this.page.getByRole('button', { name: 'Browse Topics' }).press('Escape');
    await this.page.getByRole('link', { name: 'world leading experts' }).click();
    await this.page.getByRole('link', { name: 'BWT ALPINE F1 TEAM' }).click();
    await this.page.waitForLoadState('networkidle');
    await accessibilityService(this.page, 'partnership-subtopic-page');
  }

  async scanContactUs() {
    await this.navigateToHomePage();
    await this.page.getByRole('link', { name: 'Contact us' }).click();
    await this.page.getByRole('heading', { name: 'Contact Us' }).waitFor({ timeout: 5000 });
    await accessibilityService(this.page, 'Contact-us');
  }

  async scanTermsOfUse() {
    await this.navigateToHomePage();
    await this.page.getByRole('link', { name: 'Terms Of Use' }).click();
    await this.page.getByRole('heading', { name: 'JAAQ Terms of Use' }).waitFor({ timeout: 5000 });
    await accessibilityService(this.page, 'Terms-of-use');
  }

  async scanPrivacyPolicy() {
    await this.navigateToHomePage();
    await this.page.getByRole('link', { name: 'Privacy & Cookie Policy' }).first().click();
    await this.page
      .getByRole('heading', { name: 'Privacy & Cookies Policy' })
      .waitFor({ timeout: 5000 });
    await accessibilityService(this.page, 'Terms-of-use');
  }
}
