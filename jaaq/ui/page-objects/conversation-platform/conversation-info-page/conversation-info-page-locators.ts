import { Page, Locator } from 'playwright';
import { BaseLocators } from '../../../base-models/base-locators';
import { conversationData } from '../../../data/conversation/ConversationData';
import { editConversationData } from '../../../data/conversation/ConversationData';
import { IConversationData } from '../../../types/data';
import { IEditConversationData } from '../../../types/data';

export class ConversationInfoPageLocators extends BaseLocators {
  public conversationData: IConversationData;

  public editConversationData: IEditConversationData;

  public conversationTitle: Locator;

  public conversationSubtitle: Locator;

  public conversationTextActionButton: Locator;

  public conversationWebsiteUrl: Locator;

  public conversationUrlCallToAction: Locator;

  public conversationLinkedInUrl: Locator;

  public conversationInstagramUrl: Locator;

  public selectOrganisation: Locator;

  public selectBupa: Locator;

  public selectVega: Locator;

  public selectExit: Locator;

  public selectOrg: Locator;

  public conversationYouTubeUrl: Locator;

  public conversationFacebookUrl: Locator;

  public conversationTikTokUrl: Locator;

  public conversationTwitterUrl: Locator;

  public conversationBrief: Locator;

  public conversationTagDropdown: Locator;

  public conversationTagSelect: Locator;

  public conversationEditTagSelect: Locator;

  public selectConversationLanguage: Locator;

  public selectEnglishLanguage: Locator;

  public conversationIdleVideo: Locator;

  public conversationEditIdleVideo: Locator;

  public conversationNextButton: Locator;

  public conversationVideoUploadHeading: Locator;

  public tagInputField: Locator;

  constructor(page: Page) {
    super(page);
    this.conversationData = conversationData;
    this.editConversationData = editConversationData;
    this.conversationTitle = this.page.getByLabel('Enter conversation title *');
    this.conversationSubtitle = this.page.getByLabel('Enter conversation subtitle');
    this.conversationTextActionButton = this.page.getByLabel('Enter text for call to action');
    this.conversationWebsiteUrl = this.page.getByLabel('Enter website URL');
    this.conversationUrlCallToAction = this.page.getByLabel('Enter URL for call to action');
    this.conversationLinkedInUrl = this.page.getByLabel('Enter LinkedIn URL');
    this.conversationInstagramUrl = this.page.getByLabel('Enter Instagram URL');
    this.selectOrganisation = this.page.getByRole('combobox', { name: 'Select organisation' });
    this.selectBupa = this.page.getByRole('option', { name: 'BUPA', exact: true });
    this.selectVega = this.page.getByRole('option', { name: 'VEGA' });
    this.selectExit = this.page.getByRole('option', { name: 'EXIT' });
    this.selectOrg = this.page.getByRole('option', { name: 'ORG', exact: true });
    this.conversationYouTubeUrl = this.page.getByLabel('Enter Youtube URL');
    this.conversationFacebookUrl = this.page.getByLabel('Enter Facebook URL');
    this.conversationTikTokUrl = this.page.getByLabel('Enter TikTok URL');
    this.conversationTwitterUrl = this.page.getByLabel('Enter Twitter URL');
    this.conversationBrief = this.page.getByLabel('Enter conversation brief (');
    this.conversationTagDropdown = this.page.getByLabel('Select a tag or create a new');
    this.conversationTagSelect = this.page
      .getByRole('option', { name: this.conversationData.conversationTag })
      .locator('div');
    this.conversationEditTagSelect = this.page
      .getByRole('option', { name: this.editConversationData.conversationTag })
      .locator('div')
      .first();
    this.selectConversationLanguage = this.page.getByRole('combobox', { name: 'Select a conversation' });
    this.selectEnglishLanguage = this.page.getByRole('option', { name: 'English (UK)' });
    this.conversationIdleVideo = this.page.locator('input[type="file"]');
    this.conversationEditIdleVideo = this.page.getByRole('button', {
      name: new RegExp('Speaker')
    });
    this.conversationNextButton = this.page.getByRole('button', {
      name: 'Next'
    });
    this.conversationVideoUploadHeading = this.page.getByRole('heading', {
      name: 'Upload videos'
    });
    this.tagInputField = this.page.getByRole('combobox', { name: 'Select a tag or create a new' });
  }
}
