import { test } from '../../ui/base-models/base-test';
import { loginData } from '../../ui/data/login/LoginData';
import { videoData } from '../../ui/data/video-data/VideoData';

test.skip('Verify_initial_play_after_selecting_question_conversation_player', async ({
  homePage,
  conversationVideoPlayer
}) => {
  homePage.setData(videoData);
  conversationVideoPlayer.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.playFirstVideoFromConversationGroup();
  await conversationVideoPlayer.verifyVideoPlayOnSelectQuestion();
});

test.skip('Verify_pause_function_conversation_player', async ({ homePage, conversationVideoPlayer }) => {
  homePage.setData(videoData);
  conversationVideoPlayer.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.playFirstVideoFromConversationGroup();
  await conversationVideoPlayer.verifyVideoIsPaused();
});

test.skip('Verify_play_resume_function_conversation_player', async ({
  homePage,
  conversationVideoPlayer
}) => {
  homePage.setData(videoData);
  conversationVideoPlayer.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.playFirstVideoFromConversationGroup();
  await conversationVideoPlayer.verifyVideoIsPlaying();
});

test.skip('Verify_mute_function_conversation_player', async ({ homePage, conversationVideoPlayer }) => {
  homePage.setData(videoData);
  conversationVideoPlayer.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.playFirstVideoFromConversationGroup();
  await conversationVideoPlayer.verifyVideoIsMuted();
});

test.skip('Verify_unmute_function_conversation_player', async ({
  homePage,
  conversationVideoPlayer
}) => {
  homePage.setData(videoData);
  conversationVideoPlayer.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.playFirstVideoFromConversationGroup();
  await conversationVideoPlayer.verifyVideoIsUnmuted();
});

test.skip('Verify_subtitles_turn_on_function_conversation_player', async ({
  homePage,
  conversationVideoPlayer
}) => {
  homePage.setData(videoData);
  conversationVideoPlayer.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.playFirstVideoFromConversationGroup();
  await conversationVideoPlayer.verifyVideoIsWithSubtitles();
});

test.skip('Verify_subtitles_turn_off_function_conversation_player', async ({
  homePage,
  conversationVideoPlayer
}) => {
  homePage.setData(videoData);
  conversationVideoPlayer.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.playFirstVideoFromConversationGroup();
  await conversationVideoPlayer.verifyVideoIsWithoutSubtitles();
});

test.skip('Verify_slider_function_conversation_player', async ({
  homePage,
  conversationVideoPlayer
}) => {
  homePage.setData(videoData);
  conversationVideoPlayer.setData(videoData);
  await homePage.goToUrl(loginData.withoutOrganizationURL);
  await homePage.playFirstVideoFromConversationGroup();
  await conversationVideoPlayer.verifySliderMovement();
});

// test('Verify video feedback', async({ homePage, conversationVideoPlayer})=>{
//   homePage.setData(videoData);
//   await homePage.goToUrl(loginData.withoutOrganizationURL)
//   await homePage.navigateToFeedbackVideo();
//   await conversationVideoPlayer.setFeedbackOnQuestion()
// })
