import { test } from '../../ui/base-models/base-test';
import { cmsData } from '../../ui/data/cms/cms-data';
import { conversationData } from '../../ui/data/conversation/ConversationData';
import { loginData } from '../../ui/data/login/LoginData';

test.beforeEach(async ({ cmsPage, cmsLoginPage, cmsWebsitePage }) => {
  cmsLoginPage.setData(cmsData);
  cmsLoginPage.setAdditionalData(loginData);
  cmsPage.setData(conversationData);
  cmsPage.setAdditionalData(cmsData);
  cmsWebsitePage.setData(cmsData);
});

test('Header and footer settings', async ({
  cmsLoginPage,
  cmsPage,
  cmsNewsletterPage,
  cmsWebsitePage
}) => {
  await cmsLoginPage.loginToCms();
  await cmsPage.navigateToCmsEditWebsite();
  await cmsNewsletterPage.navigateToNewsletterPage();
  await cmsNewsletterPage.turnOnNewsletter();
});
