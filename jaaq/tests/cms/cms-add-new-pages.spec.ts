import { test } from '../../ui/base-models/base-test';
import logger from '../../logger';
import { cmsData } from '../../ui/data/cms/cms-data';
import { conversationData } from '../../ui/data/conversation/ConversationData';
import { loginData } from '../../ui/data/login/LoginData';

test.beforeEach(async ({ cmsAddPages, cmsPage, cmsLoginPage, cmsHeaderPage, cmsWebsitePage }) => {
  cmsLoginPage.setData(cmsData);
  cmsLoginPage.setAdditionalData(loginData);
  cmsPage.setData(conversationData);
  cmsPage.setAdditionalData(cmsData);
  cmsAddPages.setData(cmsData);
  cmsHeaderPage.setData(cmsData);
  cmsWebsitePage.setData(cmsData);
});

test('Add new page', async ({
  cmsAddPages,
  cmsPage,
  cmsLoginPage,
  cmsHeaderPage,
  cmsWebsitePage
}) => {
  test.setTimeout(200000);

  logger.info('Starting test: Add new page');
  await cmsLoginPage.loginToCms();
  await cmsPage.navigateToCmsEditWebsite();
  await cmsAddPages.addNewPages();
  await cmsHeaderPage.addFooterLinkForNewPage();
  await cmsWebsitePage.verifyNewPages();
  logger.info('Test completed: Add new page');
});
