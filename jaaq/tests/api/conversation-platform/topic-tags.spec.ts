import { error } from 'console';
import { test } from '../../../api/base-models/base-api-test';
import { expect } from '@playwright/test';

let token = ''
    
    test.beforeAll('Should login and validate 2FA, returning status 200 @e2e', async ({
      accountService,
      validAccount
    }) => {
      const accessToken = await accountService.authenticateWith2FA(
        validAccount.userName,
        validAccount.password,
        validAccount.twoFactorCode
      );
      expect(accessToken).toBeTruthy();
      token = accessToken
      console.log('Successfully logged in and validated 2FA. Access Token');
    });

    test('Should verify no duplicates and prevent duplicate topic creation @e2e', async({ conversationService, validationService }) => {

        const getAllResponse = await conversationService.getAllTopics(token);
        expect(getAllResponse.status()).toBe(200);
      
        const topics = await getAllResponse.json();
        validationService.validateNoDuplicateTags(topics);
      
        const existingTopicName = topics[0].name;
        const createResponse = await conversationService.createNewTopic(token, existingTopicName);
        

        expect(createResponse.status()).toBe(403);
        const errorBody = await createResponse.json();
        expect(errorBody.Message).toContain('Topic tag with the same name already exists.');

        const getAllResponseAfter = await conversationService.getAllTopics(token);
        expect(getAllResponseAfter.status()).toBe(200);
        const topicsAfter = await getAllResponseAfter.json();
        validationService.validateNoDuplicateTags(topicsAfter);
      });