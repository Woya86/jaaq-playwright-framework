import { test } from '../../ui/base-models/base-test';
import { cmsData } from '../../ui/data/cms/cms-data';
import { conversationData } from '../../ui/data/conversation/ConversationData';
import { loginData } from '../../ui/data/login/LoginData';

test.beforeEach(async ({ cmsLoginPage, cmsPage }) => {
  cmsLoginPage.setData(cmsData);
  cmsLoginPage.setAdditionalData(loginData);
  cmsPage.setData(conversationData);
  cmsPage.setAdditionalData(cmsData);
});

test('general info', async ({ cmsLoginPage, cmsPage }) => {
  test.setTimeout(800000);

  await cmsLoginPage.loginToCms();
  await cmsPage.navigateToCmsEditWebsite();
  await cmsPage.editGeneralInfo();
});
