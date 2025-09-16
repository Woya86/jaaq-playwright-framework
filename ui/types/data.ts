import { cmsData } from '../data/cms/cms-data';
import { conversationData, editConversationData } from '../data/conversation/ConversationData';
import { loginData } from '../data/login/LoginData';
import { videoData } from '../data/video-data/VideoData';
import { websiteData } from '../data/website/website';
import { jaaqData } from '../data/jaaq.org/jaaq-data';

export interface IBaseData {}

export type ILoginData = typeof loginData & IBaseData;

export type IVideoData = typeof videoData & IBaseData;

export type IWebsiteData = typeof websiteData & IBaseData;

export type IConversationData = typeof conversationData & IBaseData;

export type IEditConversationData = typeof editConversationData & IBaseData;

export type ICmsData = typeof cmsData & IBaseData;

export type IJaaqData = typeof jaaqData & IBaseData;
