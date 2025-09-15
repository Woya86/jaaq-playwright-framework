import { test } from '../../ui/base-models/base-test';
import { loginData } from '../../ui/data/login/LoginData';
import { videoData } from '../../ui/data/video-data/VideoData';

test('Navigate_to_video_using_search_click_on_question', async ({ homePage }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.searchVideo();
  await homePage.playVideoFromQuestionLink();
});

test('Navigate_to_video_using_search_full_conversation', async ({ homePage }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.searchVideo();
  await homePage.playVideoFromFullConversationLink();
});

test('Navigate_to_video_using_search_thumbnail', async ({ homePage }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.searchVideo();
  await homePage.playVideoFromThumbnail();
});

test('Navigate_to_video_using_browse_category', async ({ homePage }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.navigateToCategoryFromDropDownMenu();
  await homePage.verifyCategoryResults();
  await homePage.playFirstVideoFromCategory();
});

test.skip('Navigate_to_video_using_conversation_group', async ({ homePage }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.playFirstVideoFromConversationGroup();
});

test('Navigate_to_video_using_trending_category', async ({ homePage }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.navigateToCategoryFromTrendingCategory();
  await homePage.verifyCategoryResults();
  await homePage.playFirstVideoFromCategory();
});

test.skip('Navigate_to_video_by_click_on_the_banner', async ({ homePage }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.playFirstVideoFromBanner();
});

test.skip('Inspect_the_home_page_logo_navigation', async ({ homePage }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.navigateToCategoryFromTrendingCategory();
  await homePage.returnToHomePageFromLogoLink();
});

test('Inspect_the_categories_navigation', async ({ homePage }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.navigateToCategoryFromCategoryButton();
  await homePage.verifyCategoryResults();
});
