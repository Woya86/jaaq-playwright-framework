import { test } from '../../ui/base-models/base-test';
import {
  conversationData,
  editConversationData
} from '../../ui/data/conversation/ConversationData';
import { loginData } from '../../ui/data/login/LoginData';

test('Edit_initial_usage', async ({
  conversationPlatformPage,
  conversationUsagePage,
  azurePage
}) => {
  test.setTimeout(400000);

  conversationPlatformPage.setData(loginData);
  conversationUsagePage.setData(conversationData);
  conversationUsagePage.setAdditionalData(editConversationData);
  azurePage.setData(loginData);

  await conversationPlatformPage.conversationLogin();
  await conversationUsagePage.addInitialUsageEdit();
  // await azurePage.refreshAzureFunction();
});
