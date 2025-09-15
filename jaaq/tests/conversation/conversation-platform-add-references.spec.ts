import { test } from '../../ui/base-models/base-test';
import {
  conversationData,
  editConversationData
} from '../../ui/data/conversation/ConversationData';
import { loginData } from '../../ui/data/login/LoginData';

test('add references', async ({
  conversationPlatformPage,
  conversationInfoPage,
  conversationContentPage
}) => {
  test.setTimeout(400000);

  conversationPlatformPage.setData(loginData);
  conversationInfoPage.setData(conversationData);
  conversationInfoPage.setAdditionalData(editConversationData);
  conversationContentPage.setData(conversationData);
  conversationContentPage.setAdditionalData(editConversationData);

  await conversationPlatformPage.conversationLogin();
  await conversationPlatformPage.navigateToConversation();
  await conversationContentPage.addGlobalReference();
  await conversationContentPage.addQuestionReference();
});
