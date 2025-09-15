import { test } from '../../ui/base-models/base-test';
import { cmsData } from '../../ui/data/cms/cms-data';
import { conversationData } from '../../ui/data/conversation/ConversationData';
import { loginData } from '../../ui/data/login/LoginData';

test.beforeEach(async ({ cmsPage, cmsLoginPage, cmsWebsitePage, cmsThemePage }) => {
  cmsLoginPage.setData(cmsData);
  cmsLoginPage.setAdditionalData(loginData);
  cmsPage.setData(conversationData);
  cmsPage.setAdditionalData(cmsData);
  cmsThemePage.setData(cmsData);
  cmsWebsitePage.setData(cmsData);
});

test('Theme settings', async ({ cmsLoginPage, cmsPage, cmsThemePage, cmsWebsitePage }) => {
  await cmsLoginPage.loginToCms();
  await cmsPage.navigateToCmsEditWebsite();
  await cmsThemePage.editThemeSetings();
  await cmsWebsitePage.verifyThemeChanges();
});
