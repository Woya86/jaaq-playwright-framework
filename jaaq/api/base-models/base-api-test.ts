import { test as baseTest } from '@playwright/test';
import { PollingService } from '../services/polling-service/polling-service';
import AccountService from '../services/account-service/account-service';
import ConversationService from '../services/conversation-service/conversation-service';
import { VALID_DATA, INVALID_DATA } from '../test-data/test-data';
import { ERROR_MESSAGES } from '../test-data/constants';
import { validAccountOrg } from '../test-data/user-data';
import { ValidationService } from '../services/validation-service/validation-service';

type ApiTestFixtures = {
  accountService: AccountService;
  conversationService: ConversationService;
  pollingService: PollingService;
  validationService: ValidationService;
  validAccount: typeof validAccountOrg;
  validData: typeof VALID_DATA;
  invalidData: typeof INVALID_DATA;
  errorMessages: typeof ERROR_MESSAGES;
};

export const test = baseTest.extend<ApiTestFixtures>({
  accountService: async ({}, use) => {
    const accountService = new AccountService();
    await use(accountService);
  },
  conversationService: async ({}, use) => {
    const conversationService = new ConversationService();
    await use(conversationService);
  },
  validationService: async ({}, use) => {
    const validationService = new ValidationService();
    await use(validationService);
  },
  pollingService: async ({}, use) => {
    const pollingService = new PollingService();
    await use(pollingService);
  },
  validAccount: async ({}, use) => {
    await use(validAccountOrg);
  },
  validData: async ({}, use) => {
    await use(VALID_DATA);
  },
  invalidData: async ({}, use) => {
    await use(INVALID_DATA);
  },
  errorMessages: async ({}, use) => {
    await use(ERROR_MESSAGES);
  }
});

export { expect } from '@playwright/test';
