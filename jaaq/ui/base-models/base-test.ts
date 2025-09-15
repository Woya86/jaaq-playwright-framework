import { test as base, expect, Page } from '@playwright/test';
import { AzurePage } from '../page-objects/azure-page/azure-page';
import { HomePage } from '../page-objects/jaaq/home-page/home-page';
import logger from '../../logger';
import { ConversationVideoPlayer } from '../page-objects/jaaq/conversation-video-player/conversation-video-player';
import { FooterPage } from '../page-objects/jaaq/footer-page/footer-page';
import { HtmlVideoPlayer } from '../page-objects/jaaq/html-video-player-page/html-video-player';
import { LoginPage } from '../page-objects/jaaq/login-page/login-page';
import { FakeMail } from '../page-objects/jaaq/fake-mail-page/fake-mail';
import { ConversationPlatformPage } from '../page-objects/conversation-platform/conversation-platform-page/conversation-platform-page';
import { ConversationInfoPage } from '../page-objects/conversation-platform/conversation-info-page/conversation-info-page';
import { ConversationContentPage } from '../page-objects/conversation-platform/conversation-content-page/conversation-content-page';
import { ConversationUsagePage } from '../page-objects/conversation-platform/conversation-usage-page/conversation-usage-page';
import path = require('path');
import fs from 'fs';
import { PostMessageApi } from '../page-objects/post-message-api/post-message-api-page';
import { DataBoxPage } from '../page-objects/data-box/data-box-page';
import { CmsCreatorPage } from '../page-objects/cms/creator-page/cms-creator-page';
import { CmsAddPages } from '../page-objects/cms/add-pages/cms-add-pages';
import { CmsDisclaimerPage } from '../page-objects/cms/disclaimer-page/cms-disclaimer-page';
import { CmsHeaderPage } from '../page-objects/cms/header-page/cms-header-page';
import { CmsNewsletterPage } from '../page-objects/cms/newsletter-page/cms-newsletter-page';
import { CmsLoginPage } from '../page-objects/cms/cms-login/cms-login-page';
import { CmsPage } from '../page-objects/cms/cms-page/cms-page';
import { CmsScriptPage } from '../page-objects/cms/script-page/cms-script-page';
import { CmsThemePage } from '../page-objects/cms/theme-page/cms-theme-page';
import { CmsWebsitePage } from '../page-objects/cms/website-page/cms-website-page';
import { LoginPageApp } from '../page-objects/multi-tenancy/login-page/login-page-app';
import { HomePageJaaq } from '../page-objects/jaaq.org/home-page';

type Fixtures = {
  page: Page;
  azurePage: AzurePage;
  homePage: HomePage;
  conversationVideoPlayer: ConversationVideoPlayer;
  footerPage: FooterPage;
  htmlVideoPlayer: HtmlVideoPlayer;
  loginPage: LoginPage;
  fakeMail: FakeMail;
  conversationPlatformPage: ConversationPlatformPage;
  conversationInfoPage: ConversationInfoPage;
  conversationContentPage: ConversationContentPage;
  conversationUsagePage: ConversationUsagePage;
  postMessageApiPage: PostMessageApi;
  databoxPage: DataBoxPage;
  cmsCreatorPage: CmsCreatorPage;
  cmsAddPages: CmsAddPages;
  cmsDisclaimerPage: CmsDisclaimerPage;
  cmsHeaderPage: CmsHeaderPage;
  cmsNewsletterPage: CmsNewsletterPage;
  cmsLoginPage: CmsLoginPage;
  cmsPage: CmsPage;
  cmsScriptPage: CmsScriptPage;
  cmsThemePage: CmsThemePage;
  cmsWebsitePage: CmsWebsitePage;
  loginPageApp: LoginPageApp;
  homePageJaaq: HomePageJaaq;
};

export const test = base.extend<Fixtures>({
  azurePage: async ({ page }, use) => {
    const azurePage = new AzurePage(page);
    await use(azurePage);
  },
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },
  conversationVideoPlayer: async ({ page }, use) => {
    const conversationVideoPlayer = new ConversationVideoPlayer(page);
    await use(conversationVideoPlayer);
  },
  footerPage: async ({ page }, use) => {
    const footerPage = new FooterPage(page);
    await use(footerPage);
  },
  htmlVideoPlayer: async ({ page }, use) => {
    const htmlVideoPlayer = new HtmlVideoPlayer(page);
    await use(htmlVideoPlayer);
  },
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  fakeMail: async ({ page }, use) => {
    const fakeMail = new FakeMail(page);
    await use(fakeMail);
  },
  conversationPlatformPage: async ({ page }, use) => {
    const conversationPlatformPage = new ConversationPlatformPage(page);
    await use(conversationPlatformPage);
  },
  conversationInfoPage: async ({ page }, use) => {
    const conversationInfoPage = new ConversationInfoPage(page);
    await use(conversationInfoPage);
  },
  conversationContentPage: async ({ page }, use) => {
    const conversationContentPage = new ConversationContentPage(page);
    await use(conversationContentPage);
  },
  conversationUsagePage: async ({ page }, use) => {
    const conversationUsagePage = new ConversationUsagePage(page);
    await use(conversationUsagePage);
  },
  postMessageApiPage: async ({ page }, use) => {
    const postMessageApi = new PostMessageApi(page);
    await use(postMessageApi);
  },
  databoxPage: async ({ page }, use) => {
    const databoxPage = new DataBoxPage(page);
    await use(databoxPage);
  },
  cmsCreatorPage: async ({ page }, use) => {
    const cmsCreatorPage = new CmsCreatorPage(page);
    await use(cmsCreatorPage);
  },
  cmsAddPages: async ({ page }, use) => {
    const cmsAddPages = new CmsAddPages(page);
    await use(cmsAddPages);
  },
  cmsDisclaimerPage: async ({ page }, use) => {
    const cmsDisclaimerPage = new CmsDisclaimerPage(page);
    await use(cmsDisclaimerPage);
  },
  cmsHeaderPage: async ({ page }, use) => {
    const cmsHeaderPage = new CmsHeaderPage(page);
    await use(cmsHeaderPage);
  },
  cmsNewsletterPage: async ({ page }, use) => {
    const cmsNewsletterPage = new CmsNewsletterPage(page);
    await use(cmsNewsletterPage);
  },
  cmsLoginPage: async ({ page }, use) => {
    const cmsLoginPage = new CmsLoginPage(page);
    await use(cmsLoginPage);
  },
  cmsPage: async ({ page }, use) => {
    const cmsPage = new CmsPage(page);
    await use(cmsPage);
  },
  cmsScriptPage: async ({ page }, use) => {
    const cmsScriptPage = new CmsScriptPage(page);
    await use(cmsScriptPage);
  },
  cmsThemePage: async ({ page }, use) => {
    const cmsThemePage = new CmsThemePage(page);
    await use(cmsThemePage);
  },
  cmsWebsitePage: async ({ page }, use) => {
    const cmsWebsitePage = new CmsWebsitePage(page);
    await use(cmsWebsitePage);
  },
  loginPageApp: async ({ page }, use) => {
    const loginPageApp = new LoginPageApp(page);
    await use(loginPageApp);
  },
  homePageJaaq: async ({ page }, use) => {
    const homePageJaaq = new HomePageJaaq(page);
    await use(homePageJaaq);
  }
});

test.afterAll(async () => {
  const logFilePath = path.join(__dirname, '../../combined.log');
  fs.writeFileSync(logFilePath, '', { flag: 'w' });
});

export { expect };
