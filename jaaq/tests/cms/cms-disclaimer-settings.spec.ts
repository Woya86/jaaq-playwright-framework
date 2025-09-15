import { test } from '../../ui/base-models/base-test';
import { loginData } from '../../ui/data/login/LoginData';
import { cmsData } from '../../ui/data/cms/cms-data';
import { conversationData } from '../../ui/data/conversation/ConversationData';

test.beforeEach(async ({ cmsLoginPage, cmsPage, cmsDisclaimerPage, cmsWebsitePage }) => {
  cmsLoginPage.setData(cmsData);
  cmsLoginPage.setAdditionalData(loginData);
  cmsPage.setData(conversationData);
  cmsPage.setAdditionalData(cmsData);
  cmsDisclaimerPage.setData(cmsData);
  cmsWebsitePage.setData(cmsData);
});

test('Disclaimer settings', async ({
  cmsLoginPage,
  cmsPage,
  cmsDisclaimerPage,
  cmsWebsitePage
}) => {
  await cmsLoginPage.loginToCms();
  await cmsPage.navigateToCmsEditWebsite();
  await cmsDisclaimerPage.editDisclaimerSettings();
  await cmsWebsitePage.verifyDisclamerChanges();
});
