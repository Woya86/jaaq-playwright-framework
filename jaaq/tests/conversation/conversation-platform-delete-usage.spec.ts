import { test } from '../../ui/base-models/base-test';
import {
  conversationData,
  editConversationData
} from '../../ui/data/conversation/ConversationData';
import { loginData } from '../../ui/data/login/LoginData';

test('delete usage', async ({ conversationPlatformPage, conversationUsagePage }) => {
  conversationPlatformPage.setData(loginData);
  conversationUsagePage.setData(conversationData);
  conversationUsagePage.setAdditionalData(editConversationData);
  await conversationPlatformPage.conversationLogin();
  await conversationUsagePage.deleteUsage();
});
