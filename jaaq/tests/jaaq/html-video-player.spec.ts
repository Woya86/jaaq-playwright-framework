import { test } from '../../ui/base-models/base-test';
import { loginData } from '../../ui/data/login/LoginData';
import { videoData } from '../../ui/data/video-data/VideoData';

test.skip('Verify_creator_link_function_conversation_player', async ({ homePage, htmlVideoPlayer }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.searchVideoHtml();
  await homePage.playVideoFromQuestionLinkHtml();
  await htmlVideoPlayer.verifyCreatorPageLink();
});

test('Verify_subtitles_on_function_conversation_player', async ({ homePage, htmlVideoPlayer }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.searchVideoHtml();
  await homePage.playVideoFromQuestionLinkHtml();
  await htmlVideoPlayer.verifyVideoIsWithSubtitles();
});

test('Verify_subtitles_off_function_conversation_player', async ({ homePage, htmlVideoPlayer }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.searchVideoHtml();
  await homePage.playVideoFromQuestionLinkHtml();
  await htmlVideoPlayer.verifyVideoIsWithoutSubtitles();
});

test('Verify_mute_functionality', async ({ homePage, htmlVideoPlayer }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.searchVideoHtml();
  await homePage.playVideoFromQuestionLinkHtml();
  await htmlVideoPlayer.verifyVideoIsMuted();
});

test('Verify_unmute_functionality', async ({ homePage, htmlVideoPlayer }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.searchVideoHtml();
  await homePage.playVideoFromQuestionLinkHtml();
  await htmlVideoPlayer.verifyVideoIsUnmuted();
});

test('Verify_share_link_functionality', async ({ homePage, htmlVideoPlayer }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.searchVideoHtml();
  await homePage.playVideoFromQuestionLinkHtml();
  await htmlVideoPlayer.verifyShareLink();
});

test('Verify_pause_video_functionality', async ({ homePage, htmlVideoPlayer }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.searchVideoHtml();
  await homePage.playVideoFromQuestionLinkHtml();
  await htmlVideoPlayer.verifyPauseVideo();
});

test('Verify_resume_video_functionality', async ({ homePage, htmlVideoPlayer }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.searchVideoHtml();
  await homePage.playVideoFromQuestionLinkHtml();
  await htmlVideoPlayer.verifyPlayVideo();
});
