import ApiRequests from '../base-service/base-service';
import { ACCOUNTS_BASE_URL } from '../../test-data/constants';
import { APIResponse, request, APIRequestContext } from 'playwright-core';
import logger from '../../../logger';
import { generateTwoFactorCode } from '../../../ui/utils/generators/2-fa-gen';

export default class AccountService extends ApiRequests {
  constructor() {
    super();
  }

  async generateAccessToken(userName: string, password: string): Promise<string> {
    const url = `https://conversation-api.stage.jaaq.io/api/Authentications`;
    let apiContext: APIRequestContext | undefined;

    try {
      apiContext = await request.newContext();
      logger.info(`Logging in with user: ${userName}`);

      const response: APIResponse = await apiContext.post(url, {
        multipart: {
          email: userName,
          password: password
        }
      });

      if (response.ok()) {
        const responseBody = await response.json();
        await apiContext.dispose();
        return responseBody.token;
      } else {
        const responseBody = await response.json();
        await apiContext.dispose();
        throw new Error(`Login failed: ${responseBody.message || response.status()}`);
      }
    } catch (error: any) {
      logger.error(`Error occurred while logging in: ${error.message}`);
      if (apiContext) await apiContext.dispose();
      throw error;
    }
  }

  async validate2FA(token: string, code: string): Promise<string> {
    const url = `https://conversation-api.stage.jaaq.io/api/Authentications/validate-2fa`;
    let apiContext: APIRequestContext | undefined;

    try {
      apiContext = await request.newContext({
        extraHTTPHeaders: {
          Authorization: `Bearer ${token}`
        }
      });

      const response: APIResponse = await apiContext.post(url, {
        data: { token: token, code: code },
        headers: { 'Content-Type': 'application/json' }
      });

      logger.info(`2FA Validation Response Status: ${response.status()}`);

      const responseText = await response.text();

      if (response.ok()) {
        if (responseText) {
          const responseBody = JSON.parse(responseText);
          await apiContext.dispose();
          return responseBody.accessToken;
        } else {
          await apiContext.dispose();
          throw new Error(`Empty response body during 2FA validation.`);
        }
      } else {
        await apiContext.dispose();
        throw new Error(`2FA validation failed: ${responseText || response.status()}`);
      }
    } catch (error: any) {
      logger.error(`Error occurred during 2FA validation: ${error.message}`);
      if (apiContext) await apiContext.dispose();
      throw error;
    }
  }

  async authenticateWith2FA(
    userName: string,
    password: string,
    twoFaSecret: string
  ): Promise<string> {
    const loginToken = await this.generateAccessToken(userName, password);
    const accessToken = await this.validate2FA(loginToken, generateTwoFactorCode(twoFaSecret));
    return accessToken;
  }
}
