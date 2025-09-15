import { test } from '../../ui/base-models/base-test';
import { loginData } from '../../ui/data/login/LoginData';
import { videoData } from '../../ui/data/video-data/VideoData';
import { websiteData } from '../../ui/data/website/website';

test('Inspect_the_footer_contact_us_go_to_top', async ({ homePage }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.navigateToGoToTopLink();
});

test.skip('Inspect_the_footer_navigation_Instagram', async ({ footerPage }) => {
  footerPage.setData(websiteData);
  await footerPage.goToUrl(loginData.withoutOrganizationURL);
  await footerPage.navigateToInstagramFromFooter();
});

test('Inspect_the_footer_navigation_LinkedIn', async ({ footerPage }) => {
  footerPage.setData(websiteData);
  await footerPage.goToUrl(loginData.withoutOrganizationURL);
  await footerPage.navigateToLinkedinFromFooter();
});

test('Inspect_the_footer_navigation_TikTok', async ({ footerPage }) => {
  footerPage.setData(websiteData);
  await footerPage.goToUrl(loginData.withoutOrganizationURL);
  await footerPage.navigateToTiktokFromFooter();
});

test('Inspect_the_footer_navigation_twitter', async ({ footerPage }) => {
  footerPage.setData(websiteData);
  await footerPage.goToUrl(loginData.withoutOrganizationURL);
  await footerPage.navigateToTwitterFromFooter();
});

test('Inspect_the_footer_about_us', async ({ footerPage }) => {
  footerPage.setData(websiteData);
  await footerPage.goToUrl(loginData.withoutOrganizationURL);
  await footerPage.navigateToAboutUsFromFooter();
});

test('Inspect_the_footer_contact_us', async ({ footerPage }) => {
  footerPage.setData(websiteData);
  await footerPage.goToUrl(loginData.withoutOrganizationURL);
  await footerPage.navigateToContactUsFromFooter();
});

test.skip('Inspect_the_footer_contact_us_instagram', async ({ footerPage }) => {
  footerPage.setData(websiteData);
  await footerPage.goToUrl(loginData.withoutOrganizationURL);
  await footerPage.navigateToContactUsFromFooter();
  await footerPage.navigateToInstagramFromContactUs();
});

test('Inspect_the_footer_contact_us_facebook', async ({ footerPage }) => {
  footerPage.setData(websiteData);
  await footerPage.goToUrl(loginData.withoutOrganizationURL);
  await footerPage.navigateToContactUsFromFooter();
  await footerPage.navigateToFacebookFromContactUs();
});

test('Inspect_the_footer_contact_us_twitter', async ({ footerPage }) => {
  footerPage.setData(websiteData);
  await footerPage.goToUrl(loginData.withoutOrganizationURL);
  await footerPage.navigateToContactUsFromFooter();
  await footerPage.navigateToTwitterFromContactUs();
});

test('Inspect_the_footer_contact_us_youtube', async ({ footerPage }) => {
  footerPage.setData(websiteData);
  await footerPage.goToUrl(loginData.withoutOrganizationURL);
  await footerPage.navigateToContactUsFromFooter();
  await footerPage.navigateToYouTubeFromContactUs();
});

test('Inspect_the_footer_contact_us_tiktok', async ({ footerPage }) => {
  footerPage.setData(websiteData);
  await footerPage.goToUrl(loginData.withoutOrganizationURL);
  await footerPage.navigateToContactUsFromFooter();
  await footerPage.navigateToTiktokFromContactUs();
});

test('Inspect_the_footer_contact_us_linkedin', async ({ footerPage }) => {
  footerPage.setData(websiteData);
  await footerPage.goToUrl(loginData.withoutOrganizationURL);
  await footerPage.navigateToContactUsFromFooter();
  await footerPage.navigateToLinkedinFromContactUs();
});

test('Inspect_the_footer_contact_us_go_here', async ({ footerPage }) => {
  footerPage.setData(websiteData);
  await footerPage.goToUrl(loginData.withoutOrganizationURL);
  await footerPage.navigateToContactUsFromFooter();
  await footerPage.navigateToGoHereFromContactUs();
});

test('Inspect_the_footer_terms_of_use', async ({ footerPage }) => {
  footerPage.setData(websiteData);
  await footerPage.goToUrl(loginData.withoutOrganizationURL);
  await footerPage.navigateToTermsOfUseFromFooter();
});

test('Inspect_the_footer_privacy', async ({ footerPage }) => {
  footerPage.setData(websiteData);
  await footerPage.goToUrl(loginData.withoutOrganizationURL);
  await footerPage.navigateToPrivacyFromFooter();
});
