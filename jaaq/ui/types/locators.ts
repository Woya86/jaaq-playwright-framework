import { AzurePageLocators } from '../page-objects/azure-page/azure-locators';
import { ConversationUsagePageLocators } from '../page-objects/conversation-platform/conversation-usage-page/conversation-usage-page-locators';
import { ConversationVideoPlayerLocators } from '../page-objects/jaaq/conversation-video-player/conversation-video-player-locators';
import { FooterPageLocators } from '../page-objects/jaaq/footer-page/footer-page-locators';

export interface IBaseLocators {}

export type IAzurePageLocators = typeof AzurePageLocators & IBaseLocators;

export type IConversationVideoPlayerLocators = typeof ConversationVideoPlayerLocators &
  IBaseLocators;

export type IFooterPageLocators = typeof FooterPageLocators & IBaseLocators;

export type IConversationUsagePageLocators = typeof ConversationUsagePageLocators & IBaseLocators;
