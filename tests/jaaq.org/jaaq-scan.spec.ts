import { test } from '../../ui/base-models/base-test';
import { jaaqData } from '../../ui/data/jaaq.org/jaaq-data';

test('Scan_Home_Page', async ({ homePageJaaq }) => {
  homePageJaaq.setData(jaaqData);
  await homePageJaaq.scanHomePage();
});

test('Scan_Browse_Topics', async ({ homePageJaaq }) => {
  homePageJaaq.setData(jaaqData);
  await homePageJaaq.scanBrowsTopics();
});

test('Scan_Search', async ({ homePageJaaq }) => {
  homePageJaaq.setData(jaaqData);
  await homePageJaaq.scanSearch();
});

test('Scan_Share_Your_Story', async ({ homePageJaaq }) => {
  homePageJaaq.setData(jaaqData);
  await homePageJaaq.scanShareYourStory();
});

test('Scan_Conversation_Summary', async ({ homePageJaaq }) => {
  homePageJaaq.setData(jaaqData);
  await homePageJaaq.scanConversationSummary();
});

test('Scan_Conversation', async ({ homePageJaaq }) => {
  homePageJaaq.setData(jaaqData);
  await homePageJaaq.scanConversation();
});

test('Scan_Transcripts', async ({ homePageJaaq }) => {
  homePageJaaq.setData(jaaqData);
  await homePageJaaq.scanTranscripts();
});

test('Scan_Subtpoic_Page', async ({ homePageJaaq }) => {
  homePageJaaq.setData(jaaqData);
  await homePageJaaq.scanSubtopicPage();
});

test('Scan_Partnership_Subtopic_Page', async ({ homePageJaaq }) => {
  homePageJaaq.setData(jaaqData);
  await homePageJaaq.scanPartnershipSubtopicPage();
});

test('Scan_Contact_Us', async ({ homePageJaaq }) => {
  homePageJaaq.setData(jaaqData);
  await homePageJaaq.scanContactUs();
});

test('Scan_Terms_Of_Use', async ({ homePageJaaq }) => {
  homePageJaaq.setData(jaaqData);
  await homePageJaaq.scanTermsOfUse();
});

test('Scan_Privacy_Policy', async ({ homePageJaaq }) => {
  homePageJaaq.setData(jaaqData);
  await homePageJaaq.scanPrivacyPolicy();
});
