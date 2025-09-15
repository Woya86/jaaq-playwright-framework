import { loginData } from '../../../data/login/LoginData';
import { Page, Locator } from '@playwright/test';
import { BaseLocators } from '../../../base-models/base-locators';

export class FooterPageLocators extends BaseLocators {
  public instagramLink: Locator;

  public instagramLinkMobile: Locator;

  public linkedinLink: Locator;

  public linkedinLinkMobile: Locator;

  public tiktokLink: Locator;

  public tiktokLinkMobile: Locator;

  public twitterLink: Locator;

  public twitterLinkMobile: Locator;

  public aboutUsLink: Locator;

  public playYouTubeVideo: Locator;

  public youTubeVideoPlayer: Locator;

  public contactUsLink: Locator;

  public contactUsInstagramLink: Locator;

  public contactUsFacebookLink: Locator;

  public contactUsTwitterLink: Locator;

  public contactUsYouTubeLink: Locator;

  public contactUsTikTokLink: Locator;

  public contactUsLinkedinLink: Locator;

  public goHereLink: Locator;

  public termsOfUseLink: Locator;

  public privacyLink: Locator;

  public facebookLogin: Locator;

  public facebookAcceptCookies: Locator;

  constructor(page: Page) {
    super(page);
    this.instagramLink = this.page.getByRole('link', { name: 'Instagram' });
    this.instagramLinkMobile = this.page
      .locator('div')
      .filter({ hasText: /^Social media$/ })
      .getByRole('link')
      .first();
    this.linkedinLink = this.page.getByRole('link', { name: 'LinkedIn' });
    this.linkedinLinkMobile = this.page
      .locator('div')
      .filter({ hasText: /^Social media$/ })
      .getByRole('link')
      .nth(1);
    this.tiktokLink = this.page.getByRole('link', { name: 'TikTok' });
    this.tiktokLinkMobile = this.page
      .locator('div')
      .filter({ hasText: /^Social media$/ })
      .getByRole('link')
      .nth(2);
    this.twitterLink = this.page.getByRole('link', { name: 'Twitter' });
    this.twitterLinkMobile = this.page
      .locator('div')
      .filter({ hasText: /^Social media$/ })
      .getByRole('link')
      .nth(3);
    this.aboutUsLink = this.page.getByRole('link', { name: 'About us' });
    this.playYouTubeVideo = this.page
      .frameLocator('iframe[title="THIS IS JAAQ\\."]')
      .getByLabel('Play', { exact: true });
    this.youTubeVideoPlayer = this.page
      .frameLocator('iframe[title="THIS IS JAAQ\\."]')
      .locator('video');
    this.contactUsLink = this.page.getByRole('link', { name: 'Contact us' });
    this.contactUsInstagramLink = this.page.getByRole('link', {
      name: 'JAAQ Instagram Page'
    });
    this.contactUsFacebookLink = this.page.getByRole('link', {
      name: 'JAAQ Facebook Page'
    });
    this.contactUsTwitterLink = this.page.getByRole('link', {
      name: 'JAAQ Twitter Page'
    });
    this.contactUsYouTubeLink = this.page.getByRole('link', {
      name: 'JAAQ YouTube Channel'
    });
    this.contactUsTikTokLink = this.page.getByRole('link', {
      name: 'JAAQ TickTock'
    });
    this.contactUsLinkedinLink = this.page.getByRole('link', {
      name: 'JAAQ LinkedIn'
    });
    this.goHereLink = this.page.getByRole('link', { name: 'here' });
    this.termsOfUseLink = this.page.getByRole('link', { name: 'Terms Of Use' });
    this.privacyLink = this.page.getByRole('link', { name: 'Privacy & Cookie Policy' });
    this.facebookLogin = this.page.getByLabel('Log in').nth(1);
    this.facebookAcceptCookies = this.page.getByRole('button', {
      name: 'Allow essential and optional cookies'
    });
  }
}
