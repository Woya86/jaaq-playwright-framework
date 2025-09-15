import { request } from 'playwright';
import { APIResponse } from 'playwright-core';
import logger from '../../../logger';

export default class ApiRequests {
  constructor() {}

  async sendRequest(
    url: string,
    method: string,
    body: any = null,
    bearerToken: string = ''
  ): Promise<APIResponse> {
    try {
      const requestOptions: any = {
        method: method,
        headers: bearerToken ? { Authorization: `Bearer ${bearerToken}` } : {}
      };

      if (body) {
        requestOptions.data = body;
        logger.info(`Request body: ${JSON.stringify(body)}`);
      }

      const context = await request.newContext();
      const response = await context.fetch(url, requestOptions);

      logger.info(`${method} Request to ${url}`);
      logger.info(`Response status: ${response.status()}`);
      logger.info(`Response body: ${await response.text()}`);

      return response;
    } catch (error: any) {
      logger.error(`Error during ${method} request to ${url}: ${error.message}`);
      throw error;
    }
  }

  async sendGetRequest(url: string, bearerToken: string): Promise<APIResponse> {
    return this.sendRequest(url, 'GET', null, bearerToken);
  }

  async sendPostRequest(url: string, requestBody: object): Promise<APIResponse> {
    return this.sendRequest(url, 'POST', requestBody);
  }

  async sendDeleteRequest(url: string, bearerToken: string): Promise<APIResponse> {
    return this.sendRequest(url, 'DELETE', null, bearerToken);
  }
}
