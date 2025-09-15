import { Page } from 'playwright';
import { BasePage } from '../../../base-models/base-page';
import { ConversationInfoPageLocators } from './conversation-info-page-locators';
import { IConversationData, IEditConversationData } from '../../../types/data';
import logger from '../../../../logger';

export class ConversationInfoPage extends BasePage<
  ConversationInfoPageLocators,
  IConversationData,
  IEditConversationData
> {
  constructor(page: Page) {
    super(page, ConversationInfoPageLocators);
  }

  async addConversationInfo(): Promise<void> {
    logger.info('Adding conversaion info');
    await this.fillElement(this.locators.conversationTitle, this.data.conversationTitle);
    await this.fillElement(this.locators.conversationSubtitle, this.data.conversationSubtitle);
    await this.fillElement(
      this.locators.conversationTextActionButton,
      this.data.conversationTextButton
    );
    await this.fillElement(this.locators.conversationWebsiteUrl, this.data.conversationWebsiteUrl);
    await this.fillElement(
      this.locators.conversationUrlCallToAction,
      this.data.conversationUrlCallToAction
    );
    await this.fillElement(
      this.locators.conversationLinkedInUrl,
      this.data.conversationLinkedInUrl
    );
    await this.fillElement(
      this.locators.conversationInstagramUrl,
      this.data.conversationInstagramUrl
    );
    await this.clickElement(this.locators.selectOrganisation);
    await this.clickElement(this.locators.selectBupa);
    await this.clickElement(this.locators.selectOrganisation);
    await this.clickElement(this.locators.selectVega);
    await this.clickElement(this.locators.selectOrganisation);
    await this.clickElement(this.locators.selectExit);
    await this.fillElement(this.locators.selectOrganisation, this.data.searchForOrg);
    await this.clickElement(this.locators.selectOrg);
    await this.fillElement(this.locators.conversationYouTubeUrl, this.data.conversationYouTubeUrl);
    await this.fillElement(
      this.locators.conversationFacebookUrl,
      this.data.conversationFacebookUrl
    );
    await this.fillElement(this.locators.conversationTikTokUrl, this.data.conversationTikTokUrl);
    await this.fillElement(this.locators.conversationTwitterUrl, this.data.conversationTwitterUrl);
    await this.fillElement(this.locators.conversationBrief, this.data.conversationBrief);
    await this.clickElement(this.locators.conversationTagDropdown);
    await this.fillElement(this.locators.tagInputField, 'test stage tag');
    await this.locators.tagInputField.press('Enter');
    await this.clickElement(this.locators.selectConversationLanguage);
    await this.clickElement(this.locators.selectEnglishLanguage);
    await this.uploadFiles(this.locators.conversationIdleVideo, this.data.conversationIdleVideo);
    await this.clickElement(this.locators.conversationNextButton, 1000);
    await this.waitForElementVisible(this.locators.conversationVideoUploadHeading, 40000);
    logger.info('Conversation info added');
  }

  async editConversationInfo(): Promise<void> {
    logger.info('Editing conversation info');
    await this.fillElement(this.locators.conversationTitle, this.additionalData.conversationTitle);
    await this.fillElement(
      this.locators.conversationSubtitle,
      this.additionalData.conversationSubtitle
    );
    await this.fillElement(
      this.locators.conversationTextActionButton,
      this.additionalData.conversationTextButton
    );
    await this.fillElement(
      this.locators.conversationWebsiteUrl,
      this.additionalData.conversationWebsiteUrl
    );
    await this.fillElement(
      this.locators.conversationUrlCallToAction,
      this.additionalData.conversationUrlCallToAction
    );
    await this.fillElement(
      this.locators.conversationLinkedInUrl,
      this.additionalData.conversationLinkedInUrl
    );
    await this.fillElement(
      this.locators.conversationInstagramUrl,
      this.additionalData.conversationInstagramUrl
    );
    await this.fillElement(
      this.locators.conversationYouTubeUrl,
      this.additionalData.conversationYouTubeUrl
    );
    await this.fillElement(
      this.locators.conversationFacebookUrl,
      this.additionalData.conversationFacebookUrl
    );
    await this.fillElement(
      this.locators.conversationTikTokUrl,
      this.additionalData.conversationTikTokUrl
    );
    await this.fillElement(
      this.locators.conversationTwitterUrl,
      this.additionalData.conversationTwitterUrl
    );
    await this.fillElement(this.locators.conversationBrief, this.additionalData.conversationBrief);
    await this.clickElement(this.locators.conversationTagDropdown);
    await this.clickElement(this.locators.conversationTagSelect);
    await this.uploadFiles(
      this.locators.conversationEditIdleVideo,
      this.additionalData.conversationIdleVideo
    );
    await this.clickElement(this.locators.conversationNextButton, 1000);
    await this.waitForElementVisible(this.locators.conversationVideoUploadHeading, 30000);
    logger.info('Conversation info edited');
  }
}
