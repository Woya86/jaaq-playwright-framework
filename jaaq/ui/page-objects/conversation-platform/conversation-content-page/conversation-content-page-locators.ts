import { Locator, Page } from 'playwright/test';
import { BaseLocators } from '../../../base-models/base-locators';
import { loginData } from '../../../data/login/LoginData';
import { conversationData } from '../../../data/conversation/ConversationData';

export class ConversationContentPageLocators extends BaseLocators {
  public uploadVideoButton: Locator;

  public uploadVideoContainer: Locator;

  public finishButton: Locator;

  public finishButtonPopup: Locator;

  public question1Display: Locator;

  public question2Display: Locator;

  public question3Display: Locator;

  public question4Display: Locator;

  public question5Display: Locator;

  public addGlobalReferenceButton: Locator;

  public globalButtonUrl: Locator;

  public globalButtonText: Locator;

  public globalButtonImg: Locator;

  public globalDisplayImgAsButton: Locator;

  public editVideoDetailsButton: Locator;

  public questionOrderingButton: Locator;

  public questionTextButton: Locator;

  public questionGroupField: Locator;

  public selectAllVideos: Locator;

  public deleteVideos: Locator;

  public noVideosDisplayed: Locator;

  public question1EditedDisplay: Locator;

  public question2EditedDisplay: Locator;

  public question3EditedDisplay: Locator;

  public question4EditedDisplay: Locator;

  public question5EditedDisplay: Locator;

  public groupButton: Locator;

  public addQuestionGroupButton: Locator;

  public addGlobalReferenceFor: Locator;

  public conversationNextButton: Locator;

  public questionButtonUrl: Locator;

  public questionButtonText: Locator;

  public addVideoReferenceButton: Locator;

  public saveButton: Locator;

  constructor(page: Page) {
    super(page);
    this.uploadVideoButton = this.page.getByRole('button', {
      name: 'Upload videos'
    });
    this.uploadVideoContainer = this.page.locator('input[type="file"].dropzone__input');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.finishButtonPopup = page.locator('button.MuiButton-outlined').nth(5);
    this.question1Display = page.getByText('JAAQ-JH-RL-006...mp4');
    this.question2Display = page.getByText('JAAQ-JH-RL-008...mp4');
    this.question3Display = page.getByText('JAAQ-JH-RL-009...mp4');
    this.question4Display = page.getByText('JAAQ-JH-RL-005...mp4');
    this.question5Display = page.getByText('JAAQ-JH-RL-007...mp4');
    this.question1EditedDisplay = page.getByText('JAAQ-DK-BO-058...mp4');
    this.question2EditedDisplay = page.getByText('JAAQ-DK-BO-023...mp4');
    this.question3EditedDisplay = page.getByText('JAAQ-DK-BO-003...mp4');
    this.question4EditedDisplay = page.getByText('JAAQ-DK-BO-002...mp4');
    this.question5EditedDisplay = page.getByText('JAAQ-DK-BO-001...mp4');
    this.addGlobalReferenceButton = page.getByRole('button', {
      name: 'Add Global Video Reference'
    });
    this.globalButtonUrl = page.locator('#video-reference-url');
    this.globalButtonText = page.locator('#video-reference-description');
    this.questionButtonUrl = page.getByLabel(conversationData.conversationGlobalButtonUrl).nth(1);
    this.questionButtonText = page.getByLabel(conversationData.conversationGlobalButtonText).nth(1);
    this.globalButtonImg = page.locator('input[type="file"][accept="image/*"][hidden]');
    this.globalDisplayImgAsButton = page.locator('input[type="checkbox"].PrivateSwitchBase-input.MuiSwitch-input.css-1m9pwf3').nth(1);
    this.editVideoDetailsButton = page.getByText('Edit Video Details');
    this.questionOrderingButton = page.getByLabel('Enter question ordering');
    this.questionTextButton = page.getByLabel('Enter question text: *');
    this.questionGroupField = page.locator('#react-select-2-input');
    this.selectAllVideos = page
      .getByRole('row', { name: 'Id Uploaded on File name File' })
      .getByRole('checkbox');
    this.deleteVideos = page.getByRole('button', { name: 'Delete Videos' });
    this.noVideosDisplayed = page.getByRole('heading', {
      name: 'No Entries Found'
    });
    this.groupButton = this.page.getByRole('option', { name: 'group' }).first();
    this.addQuestionGroupButton = this.page
      .locator('div')
      .filter({ hasText: /^Select or add question group \*$/ })
      .nth(1);
    this.addGlobalReferenceFor = this.page.getByRole('button', {
      name: conversationData.conversationUsageUrl
    });
    this.conversationNextButton = this.page.getByRole('button', {
      name: 'Next'
    });
    this.addVideoReferenceButton = page.getByRole('tab', { name: 'Video references' });
    this.saveButton = this.page.getByRole('button', {
      name: 'Save'
    });
  }
}
