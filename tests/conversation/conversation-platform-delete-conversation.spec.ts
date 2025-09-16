import { test } from '../../ui/base-models/base-test';
import { expect } from '@playwright/test';
import { apiLogin } from '../../api/ConversationAPI/ConversationApi';
import { loginData } from '../../ui/data/login/LoginData';
import { validate2FA } from '../../api/ConversationAPI/ConversationApi';
import { getConversations } from '../../api/ConversationAPI/ConversationApi';
import { generateTwoFactorCode } from '../../ui/utils/generators/2-fa-gen';
import logger from '../../logger';

test('delete conversation', async ({ conversationPlatformPage }) => {
  conversationPlatformPage.setData(loginData);
  await conversationPlatformPage.conversationLogin();
  await conversationPlatformPage.navigateToConversation();
  const loginToken = await apiLogin(loginData.adminUserName, loginData.adminPassword);
  const code = generateTwoFactorCode(loginData.twoFaSecret);
  const accessToken = await validate2FA(loginToken, code);
  expect(accessToken).toBeTruthy();
  const conversations = await getConversations(accessToken, 1, 10, 'demo');
  logger.info('Conversations:', conversations);
  await conversationPlatformPage.deleteConversation();
});
