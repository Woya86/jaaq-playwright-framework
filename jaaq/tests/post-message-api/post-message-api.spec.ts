import { test } from '../../ui/base-models/base-test';
import { videoData } from '../../ui/data/video-data/VideoData';
import { loginData } from '../../ui/data/login/LoginData';

test('Execute_listener_question_click', async ({ homePage, postMessageApiPage }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.searchVideoPostMessage();
  await homePage.playVideoFromFullConversationLinkPostMessage();
  await postMessageApiPage.questionClickEvent(4);
});

test('Execute_listener_video_paused', async ({ homePage, postMessageApiPage }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.searchVideoPostMessage();
  await homePage.playVideoFromFullConversationLinkPostMessage();
  await postMessageApiPage.pauseVideoEvent(4);
});

test('Execute_listener_video_playback', async ({ homePage, postMessageApiPage }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.searchVideoPostMessage();
  await homePage.playVideoFromFullConversationLinkPostMessage();
  await postMessageApiPage.videoProgressEvent(4);
});

test('Execute_listener_handle_next_video', async ({ homePage, postMessageApiPage }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.searchVideoPostMessage();
  await homePage.playVideoFromFullConversationLinkPostMessage();
  await postMessageApiPage.handleNextVideo(2);
});

test('Execute_listener_video_button_clickout', async ({ homePage, postMessageApiPage }) => {
  homePage.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.searchVideoPostMessage();
  await homePage.playVideoFromFullConversationLinkPostMessage();
  await postMessageApiPage.videoButtonClickOut(4);
});
