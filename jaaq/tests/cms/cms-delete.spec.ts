import { test } from '../../ui/base-models/base-test';
import { cmsData } from '../../ui/data/cms/cms-data';
import { loginData } from '../../ui/data/login/LoginData';
import { conversationData } from '../../ui/data/conversation/ConversationData';

test.beforeEach(async ({ cmsLoginPage, cmsPage }) => {
  cmsLoginPage.setData(cmsData);
  cmsLoginPage.setAdditionalData(loginData);
  cmsPage.setData(conversationData);
  cmsPage.setAdditionalData(cmsData);
});

test('clone website', async ({ cmsLoginPage, cmsPage }) => {
  test.setTimeout(800000);

  await cmsLoginPage.loginToCms();
  await cmsPage.deleteWebsite();
});
