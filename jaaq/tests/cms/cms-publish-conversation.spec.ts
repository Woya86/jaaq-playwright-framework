import { test } from '../../ui/base-models/base-test';
import { cmsData } from '../../ui/data/cms/cms-data';
import { conversationData } from '../../ui/data/conversation/ConversationData';
import { loginData } from '../../ui/data/login/LoginData';

test.beforeEach(async ({ cmsLoginPage, cmsPage, azurePage }) => {
  cmsLoginPage.setData(cmsData);
  cmsLoginPage.setAdditionalData(loginData);
  cmsPage.setData(conversationData);
  cmsPage.setAdditionalData(cmsData);
  azurePage.setData(loginData);
});

test('Publish_Conversation_To_Website', async ({ cmsLoginPage, cmsPage, azurePage }) => {
  test.setTimeout(500000);

  await azurePage.refreshAzureFunction();
  await cmsLoginPage.loginToCms();
  await cmsPage.publishConversationToWebsite();
  await cmsPage.verifyConversationIsReady();
});
