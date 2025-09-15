import { test } from '../../ui/base-models/base-test';
import {
  conversationData,
  editConversationData
} from '../../ui/data/conversation/ConversationData';
import { loginData } from '../../ui/data/login/LoginData';

test.describe.configure({ mode: 'serial' });

test('Add_initial_usage', async ({ conversationPlatformPage, conversationUsagePage }) => {
  test.setTimeout(400000);

  conversationPlatformPage.setData(loginData);
  conversationUsagePage.setData(conversationData);
  conversationUsagePage.setAdditionalData(editConversationData);
  await conversationPlatformPage.conversationLogin();
  await conversationUsagePage.addInitialUsage();
  //expand for organization
});

// test('Send_to_CMS', async ({ conversationPlatformPage, conversationUsagePage, azurePage }) => {
//   test.setTimeout(400000);

//   conversationPlatformPage.setData(loginData);
//   azurePage.setData(loginData);
//   conversationUsagePage.setData(conversationData);
//   conversationUsagePage.setAdditionalData(editConversationData);
//   await conversationPlatformPage.conversationLogin();
//   await conversationUsagePage.sendToCms();
//   await azurePage.refreshAzureFunction();
// });
