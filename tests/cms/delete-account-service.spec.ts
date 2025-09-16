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

test('Delete accounts', async ({ cmsLoginPage, cmsPage }) => {
  test.setTimeout(1000000);
  const vegasite = '12ffc798-ead0-4d65-b0f8-59733a16c375'
  const vegaorgs = '093c4fce-258c-4e25-991b-919dea37c938'
  await cmsLoginPage.loginToCms();
  await cmsPage.deleteAccounts(vegaorgs);
});
