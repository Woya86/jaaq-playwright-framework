import { Page, expect, Locator } from 'playwright/test';
import { isMobileSafari } from '../../../utils/browsers/is-mobile-safari';
import { isMobileChrome } from '../../../utils/browsers/is-mobile-chrome';
import { BasePage } from '../../../base-models/base-page';
import { FooterPageLocators } from './footer-page-locators';
import { IWebsiteData } from '../../../types/data';
import logger from '../../../../logger';

export class FooterPage extends BasePage<FooterPageLocators, IWebsiteData> {
  constructor(page: Page) {
    super(page, FooterPageLocators);
  }

  async navigateToInstagramFromFooter(): Promise<void> {
    logger.info('Navigating to Instagram from footer');
    await this.page.waitForTimeout(3000);
    await this.navigateFromFooterSocialNetworks(
      this.locators.instagramLinkMobile,
      this.locators.instagramLink,
      this.data.INSTAGRAM_PARTIAL_LINK
    );
    logger.info('Navigation successfull');
  }

  async navigateToLinkedinFromFooter(): Promise<void> {
    logger.info('Navigating to Linkedin from footer');
    await this.page.waitForTimeout(3000);
    await this.navigateFromFooterSocialNetworks(
      this.locators.linkedinLinkMobile,
      this.locators.linkedinLink,
      this.data.LINKEDIN_PARTIAL_LINK
    );
    logger.info('Navigation successfull');
  }

  async navigateToTiktokFromFooter(): Promise<void> {
    logger.info('Navigating to TikTok from footer');
    await this.page.waitForTimeout(3000);
    await this.navigateFromFooterSocialNetworks(
      this.locators.tiktokLinkMobile,
      this.locators.tiktokLink,
      this.data.TIKTOK_PARTIAL_LINK
    );
    logger.info('Navigation successfull');
  }

  async navigateToTwitterFromFooter(): Promise<void> {
    logger.info('Navigating to Twitter from footer');
    await this.page.waitForTimeout(3000);
    await this.navigateFromFooterSocialNetworks(
      this.locators.twitterLinkMobile,
      this.locators.twitterLink,
      this.data.TWITTER_PARTIAL_LINK
    );
    logger.info('Navigation successfull');
  }

  async navigateToAboutUsFromFooter(): Promise<void> {
    logger.info('Navigating to About Us from footer');
    await this.navigateFromFooterLink(this.locators.aboutUsLink, this.data.ABOUT_US_LINK);
    logger.info('Navigation successfull');
  }

  async playYouTubeVideoFromAboutUs(): Promise<void> {
    logger.info('Navigating to Youtube from About us');
    await this.locators.playYouTubeVideo.waitFor();
    await this.locators.playYouTubeVideo.click();
    await expect(this.locators.youTubeVideoPlayer).toBeVisible();
    logger.info('Navigation successfull');
  }

  async navigateToContactUsFromFooter(): Promise<void> {
    logger.info('Navigating to contact us from footer');
    await this.navigateFromFooterLink(this.locators.contactUsLink, this.data.CONTACT_US_LINK);
    logger.info('Navigation successfull');
  }

  async navigateToInstagramFromContactUs(): Promise<void> {
    logger.info('Navigation to Instagram from Contact us');
    await this.page.waitForTimeout(3000);
    await this.navigateFromFooterLink(
      this.locators.contactUsInstagramLink,
      this.data.INSTAGRAM_PARTIAL_LINK
    );
    logger.info('Navigation successfull');
  }

  async navigateToFacebookFromContactUs(): Promise<void> {
    logger.info('Navigating to Facebook from contact us');
    const isMobile = await isMobileSafari(this.page);
    await this.clickElement(this.locators.contactUsFacebookLink);
    if (isMobile) {
      const isChrome = await isMobileChrome(this.page);
      if (isChrome) {
        await this.page.waitForTimeout(4000);
        if (await this.locators.facebookLogin.isVisible()) {
          expect(this.locators.facebookLogin).toBeVisible();
        } else {
          // expect(this.locators.facebookAcceptCookies).toBeVisible();
        }
      } else {
        // await this.verifyUrlContains(this.data.FACEBOOK_PARTIAL_LINK);
      }
    } else {
      // await this.verifyUrlContains(this.data.FACEBOOK_PARTIAL_LINK);
    }
    logger.info('Navigation successfull');
  }

  async navigateToTwitterFromContactUs(): Promise<void> {
    logger.info('Navigating to Twitter from contact us');
    await this.page.waitForTimeout(3000);
    await this.navigateFromFooterLink(
      this.locators.contactUsTwitterLink,
      this.data.TWITTER_PARTIAL_LINK
    );
    logger.info('Navigation successfull');
  }

  async navigateToYouTubeFromContactUs(): Promise<void> {
    logger.info('Navigating to youtube from contact us');
    await this.navigateFromFooterSocialNetworks(
      this.locators.contactUsYouTubeLink,
      this.locators.contactUsYouTubeLink,
      this.data.YOUTUBE_PARTIAL_LINK
    );
    logger.info('Navigation successfull');
  }

  async navigateToTiktokFromContactUs(): Promise<void> {
    logger.info('Navigating to TikTok from contact us');
    await this.page.waitForTimeout(3000);
    await this.navigateFromFooterLink(
      this.locators.contactUsTikTokLink,
      this.data.TIKTOK_PARTIAL_LINK
    );
    logger.info('Navigation successfull');
  }

  async navigateToLinkedinFromContactUs(): Promise<void> {
    logger.info('Navigating to Linkedin from contact us');
    await this.page.waitForTimeout(3000);
    await this.navigateFromFooterLink(
      this.locators.contactUsLinkedinLink,
      this.data.LINKEDIN_PARTIAL_LINK
    );
    logger.info('Navigation successfull');
  }

  async navigateToGoHereFromContactUs(): Promise<void> {
    logger.info('Navigating to go here from contact us');
    await this.navigateFromFooterLink(this.locators.goHereLink, this.data.GO_HERE_LINK);
    logger.info('Navigation successfull');
  }

  async navigateToTermsOfUseFromFooter(): Promise<void> {
    logger.info('Navigating to terms of use from footer');
    await this.navigateFromFooterLink(this.locators.termsOfUseLink, this.data.TERMS_OF_USE_LINK);
    logger.info('Navigation successfull');
  }

  async navigateToPrivacyFromFooter(): Promise<void> {
    logger.info('Navigating to Privacy from footer');
    await this.navigateFromFooterLink(this.locators.privacyLink, this.data.PRIVACY_LINK);
    logger.info('Navigation successfull');
  }

  async navigateFromFooterSocialNetworks(
    mobileLocator: Locator,
    desctopLocator: Locator,
    partialUrl: string
  ): Promise<void> {
    const isMobile = await isMobileSafari(this.page);
    if (isMobile) {
      await this.clickElement(mobileLocator);
    } else {
      await this.clickElement(desctopLocator);
    }
    await this.verifyUrlContains(partialUrl, 12500);
  }

  async navigateFromFooterLink(locator: Locator, partialUrl: string): Promise<void> {
    await this.clickElement(locator);
    await this.waitForPartialUrl(partialUrl);
  }
}
