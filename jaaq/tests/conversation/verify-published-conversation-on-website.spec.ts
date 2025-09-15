import { test } from '../../ui/base-models/base-test';
import { loginData } from '../../ui/data/login/LoginData';
import { videoData } from '../../ui/data/video-data/VideoData';
import { LoginEntry } from '../../ui/enums/LoginEnums';

test('Verify_published_conversation_display_on_the_website', async ({
  loginPage,
  homePage,
  conversationVideoPlayer
}) => {
  loginPage.setData(loginData);
  homePage.setData(videoData);
  conversationVideoPlayer.setData(videoData);
  await loginPage.login(LoginEntry.WITHOUT_ORGANIZATION, LoginEntry.LOCAL);
  await homePage.navigateToPublishedVideo();
  await conversationVideoPlayer.verifyPublishedConvVideoIsPlayed();
  await conversationVideoPlayer.verifyVideoReferences();
});
