import { test } from '../../ui/base-models/base-test';
import { cmsData } from '../../ui/data/cms/cms-data';
import { loginData } from '../../ui/data/login/LoginData';
import { conversationData } from '../../ui/data/conversation/ConversationData';

test.beforeEach(async ({ cmsLoginPage, cmsPage, cmsHeaderPage, cmsWebsitePage }) => {
  cmsLoginPage.setData(cmsData);
  cmsLoginPage.setAdditionalData(loginData);
  cmsPage.setData(conversationData);
  cmsPage.setAdditionalData(cmsData);
  cmsHeaderPage.setData(cmsData);
  cmsWebsitePage.setData(cmsData);
});

test('Header and footer settings', async ({
  cmsLoginPage,
  cmsPage,
  cmsHeaderPage,
  cmsWebsitePage
}) => {
  await cmsLoginPage.loginToCms();
  await cmsPage.navigateToCmsEditWebsite();
  await cmsHeaderPage.editHeaderAndFooterSettings();
  await cmsWebsitePage.verifyHeaderAndFooterChanges();
});
