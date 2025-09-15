import { test } from '../../ui/base-models/base-test';
import { CmsPage } from '../../ui/page-objects/cms/cms-page/cms-page';
import { cmsData } from '../../ui/data/cms/cms-data';
import { loginData } from '../../ui/data/login/LoginData';
import { conversationData } from '../../ui/data/conversation/ConversationData';

test.beforeEach(async ({ cmsLoginPage, cmsPage, cmsScriptPage, cmsWebsitePage }) => {
  cmsLoginPage.setData(cmsData);
  cmsLoginPage.setAdditionalData(loginData);
  cmsPage.setData(conversationData);
  cmsPage.setAdditionalData(cmsData);
  cmsScriptPage.setData(cmsData);
  cmsWebsitePage.setData(cmsData);
});

test('Script settings', async ({ cmsLoginPage, cmsPage, cmsScriptPage, cmsWebsitePage }) => {
  await cmsLoginPage.loginToCms();
  await cmsPage.navigateToCmsEditWebsite();
  await cmsScriptPage.navigateToScriptSettings();
  await cmsScriptPage.editScriptSettings();
  await cmsScriptPage.saveAndPublish();
  await cmsWebsitePage.verifyScriptSettings();
});
