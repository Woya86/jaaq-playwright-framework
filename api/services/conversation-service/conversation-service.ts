import ApiRequests from '../base-service/base-service';
import { CONVERSATION_OPEN_BASE_URL, CONVERSATION_OPEN_ENDPOINTS } from '../../test-data/constants';
import { APIResponse, request } from 'playwright-core';
import logger from '../../../logger';

export default class ConversationService extends ApiRequests {
  constructor() {
    super();
  }

  async getAllTopics(accessToken: string): Promise<APIResponse> {
    const url = 'https://conversation-api.stage.jaaq.io/api/TopicTags'

    try {
      const response = await (
        await request.newContext()
      ).get(url, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });
      logger.info(`GET Request to ${url}`);
      logger.info(`Response status: ${response.status()}`);

      return response;
    } catch (error: any) {
      logger.error(`Error fetching organizations: ${error.message}`);
      throw error;
    }
  }

  async createNewTopic(accessToken: string, topicName: string): Promise<APIResponse> {
    const url = 'https://conversation-api.stage.jaaq.io/api/TopicTags';
  
    try {
      const response = await (
        await request.newContext()
      ).post(url, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        data: { name: topicName } 
      });
      logger.info(`POST Request to ${url}`);
      logger.info(`Response status: ${response.status()}`);
  
      return response;
    } catch (error: any) {
      logger.error(`Error creating new topic: ${error.message}`);
      throw error;
    }
  }

  async getAllOrganisations(accessToken: string): Promise<APIResponse> {
    const url = 'https://conversation-api.stage.jaaq.io/api/Organisations/all';

    try {
      const response = await (
        await request.newContext()
      ).get(url, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });
      logger.info(`GET Request to ${url}`);
      logger.info(`Response status: ${response.status()}`);

      return response;
    } catch (error: any) {
      logger.error(`Error fetching organizations: ${error.message}`);
      throw error;
    }
  }

  async getAllConversations(
    apiKey: string,
    options?: { pageNumber?: number; pageSize?: number; sortBy?: string; sortOrder?: string; filters?: Record<string, string>; }
  ): Promise<APIResponse> {
    const baseUrl = 'https://conversation-api.stage.jaaq.io/api/Externals/conversations'; // stage
    // const baseUrl = 'https://conversation-api.test.jaaq.io/api/externals/conversations'; // test

    try {
      const queryParams = new URLSearchParams();
      if (options?.pageNumber) queryParams.append('pageNumber', options.pageNumber.toString());
      if (options?.pageSize) queryParams.append('pageSize', options.pageSize.toString());
      if (options?.sortBy && options?.sortOrder) {
        queryParams.append('sort', `${options.sortBy}:${options.sortOrder}`);
      }
      
      if (options?.filters) {
        for (const [key, value] of Object.entries(options.filters)) {
          queryParams.append(key, value);
        }
      }

      const url = `${baseUrl}?${queryParams.toString()}`;
      const context = await request.newContext();

      const response = await context.get(url, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      logger.info(`GET Request to ${url}`);
      logger.info(`Response status: ${response.status()}`);

      return response;
    } catch (error: any) {
      logger.error(`Error fetching conversations: ${error.message}`);
      throw error;
    }
  }

  async getConversationById(apiKey: string, conversationId: string): Promise<APIResponse> {
    const url = `https://conversation-api.stage.jaaq.io/api/Externals/conversations/${conversationId}`;
    logger.info(`GET Request URL: ${url}`);
    try {
      const response = await (
        await request.newContext()
      ).get(url, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      });
      logger.info(`GET Request to ${url}`);
      logger.info(`Response status: ${response.status()}`);

      return response;
    } catch (error: any) {
      logger.error(`Error fetching conversation by ID: ${error.message}`);
      throw error;
    }
  }

  async deleteConversation(accessToken: string, conversationId: string): Promise<APIResponse> {
    const url = `${CONVERSATION_OPEN_BASE_URL}/${CONVERSATION_OPEN_ENDPOINTS.GET_ALL}/${conversationId}`;
    return this.sendDeleteRequest(url, accessToken);
  }
}
