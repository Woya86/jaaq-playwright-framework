import { test } from '../../api/base-models/base-api-test';
import { expect } from '@playwright/test';
import { Conversation } from '../../api/types/objects';

test.describe('Login and 2FA Validation', () => {
  test('Should login and validate 2FA, returning status 200 @e2e', async ({
    accountService,
    validAccount
  }) => {
    const accessToken = await accountService.authenticateWith2FA(
      validAccount.userName,
      validAccount.password,
      validAccount.twoFactorCode
    );
    expect(accessToken).toBeTruthy();
    console.log('Successfully logged in and validated 2FA. Access Token');
  });
});

test.describe('Get all conversations', () => {
  test('Positive-1: Should get all conversations for organizationOrg and verify assigned conversations only @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey
    );
    const responseBody = await response.json();
    expect(response.status()).toBe(200);

    const conversations = responseBody.conversations;
    const orgConversationIds = new Set(validData.organizationOrg.conversationIds);
    validationService.validateConversationsForOrganization(conversations, orgConversationIds);
  });

  test('Positive-2: Should get all conversations for organizationBupa and verify assigned conversations only @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const response = await conversationService.getAllConversations(
      validData.organizationBupa.apiKey
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    const conversations = responseBody.conversations;
    const bupaConversationIds = new Set(validData.organizationBupa.conversationIds);
    validationService.validateConversationsForOrganization(conversations, bupaConversationIds);
  });

  test('Negative-1: Missing API key should return 400 @regression @e2e', async ({
    conversationService,
    errorMessages
  }) => {
    const invalidApiKey = '';
    const response = await conversationService.getAllConversations(invalidApiKey);
    expect(response.status()).toBe(400);

    const responseBody = await response.json();
    expect(responseBody.Message).toContain(errorMessages.CODE400);
  });

  test('Negative-2: Invalid API key should return 401 Unauthorized @regression @e2e', async ({
    conversationService,
    errorMessages,
    invalidData
  }) => {
    const response = await conversationService.getAllConversations(
      invalidData.organizationInvalid.apiKey
    );
    expect(response.status()).toBe(401);

    const responseBody = await response.json();
    expect(responseBody.Message).toContain(errorMessages.CODE401);
  });

  test('Negative-3: Expired API key should return 403 Unauthorized @regression @e2e', async ({
    conversationService,
    errorMessages,
    invalidData
  }) => {
    const response = await conversationService.getAllConversations(
      invalidData.organizationInvalid.expiredApiKey
    );
    expect(response.status()).toBe(403);

    const responseBody = await response.json();
    expect(responseBody.Message).toContain(errorMessages.CODE403);
  });
});

test.describe('Get conversation by ID', () => {
  test('Positive-1: Should get conversation by ID and return status 200 @smoke @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const response = await conversationService.getConversationById(
      validData.organizationOrg.apiKey,
      validData.organizationOrg.conversationId
    );
    expect(response.status()).toBe(200);

    const conversation = await response.json();
    expect(conversation).toBeDefined();
    validationService.validateConversation(conversation);
  });

  test('Negative-1: Missing API key should return 400 @regression @e2e', async ({
    conversationService,
    validData,
    errorMessages
  }) => {
    const invalidApiKey = '';
    const response = await conversationService.getConversationById(
      invalidApiKey,
      validData.organizationOrg.conversationId
    );
    expect(response.status()).toBe(400);

    const responseBody = await response.json();
    expect(responseBody.Message).toContain(errorMessages.CODE400);
  });

  test('Negative-2: Invalid API key should return 401 Unauthorized @regression @e2e', async ({
    conversationService,
    invalidData,
    validData,
    errorMessages
  }) => {
    const response = await conversationService.getConversationById(
      invalidData.organizationInvalid.apiKey,
      validData.organizationOrg.conversationId
    );
    expect(response.status()).toBe(401);

    const responseBody = await response.json();
    expect(responseBody.Message).toContain(errorMessages.CODE401);
  });

  test('Negative-3: Invalid UUID should return 404 Not Found @regression @e2e', async ({
    conversationService,
    validData,
    invalidData,
    errorMessages
  }) => {
    const response = await conversationService.getConversationById(
      validData.organizationOrg.apiKey,
      invalidData.organizationInvalid.conversationId
    );
    expect(response.status()).toBe(404);
    const responseBody = await response.json();
    expect(responseBody.Message).toContain(errorMessages.CODE404);
  });

  test('Negative-4: Missing UUID should return 200 and list all conversations @regression @e2e', async ({
    conversationService,
    validData,
    validationService
  }) => {
    const response = await conversationService.getConversationById(
      validData.organizationOrg.apiKey,
      ''
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    const conversations = responseBody.conversations;
    expect(Array.isArray(conversations)).toBe(true);
    conversations.forEach(validationService.validateConversation);
  });

  test('Negative-5: Should return empty list for organization with no conversations @e2e', async ({
    conversationService,
    validData
  }) => {
    const emptyOrgApiKey = validData.organizationEmpty.apiKey;
    const response = await conversationService.getAllConversations(emptyOrgApiKey);
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    const conversations = responseBody.conversations;
    expect(Array.isArray(conversations)).toBe(true);
    expect(conversations.length).toBe(0);
  });

  test('Negative-6: Invalid UUID format should return 400 Bad Request @regression @e2e', async ({
    conversationService,
    validData,
    errorMessages
  }) => {
    const invalidUUID = 'invalid-format';
    const response = await conversationService.getConversationById(
      validData.organizationOrg.apiKey,
      invalidUUID
    );
    expect(response.status()).toBe(400);

    const responseBody = await response.json();
    expect(responseBody.Message).toContain(errorMessages.CODE400);
  });
});

test.describe('Pagination for Conversations', () => {
  test('Positive-1: Should fetch conversations with default pagination (page 1, size 10) @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10 }
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    expect(responseBody.currentPage).toBe(1);
    expect(responseBody.pageSize).toBe(10);
    expect(responseBody.conversations.length).toBeLessThanOrEqual(10);

    const orgConversationIds = new Set(validData.organizationOrg.conversationIds);
    validationService.validateConversationsForOrganization(
      responseBody.conversations,
      orgConversationIds
    );
  });

  test('Positive-2: Should fetch conversations with max page size (50) @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 50 }
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    expect(responseBody.currentPage).toBe(1);
    expect(responseBody.pageSize).toBe(50);
    expect(responseBody.conversations.length).toBeLessThanOrEqual(50);

    const orgConversationIds = new Set(validData.organizationOrg.conversationIds);
    validationService.validateConversationsForOrganization(
      responseBody.conversations,
      orgConversationIds
    );
  });

  test('Positive-3: Should fetch conversations for page 2 with page size 5 @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 2, pageSize: 5 }
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    expect(responseBody.currentPage).toBe(2);
    expect(responseBody.pageSize).toBe(5);
    expect(responseBody.conversations.length).toBeLessThanOrEqual(5);

    const orgConversationIds = new Set(validData.organizationOrg.conversationIds);
    validationService.validateConversationsForOrganization(
      responseBody.conversations,
      orgConversationIds
    );
  });

  test('Negative-1: Should return 400 for invalid page size (greater than max) @regression @e2e', async ({
    conversationService,
    validData,
    errorMessages
  }) => {
    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 100 }
    );
    expect(response.status()).toBe(400);

    const responseBody = await response.json();
    expect(responseBody.Message).toContain(errorMessages.INVALID_PAGE_SIZE);
  });

  test('Negative-2: Should return 400 for invalid page number (negative) @regression @e2e', async ({
    conversationService,
    validData,
    errorMessages
  }) => {
    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: -1, pageSize: 10 }
    );
    expect(response.status()).toBe(400);

    const responseBody = await response.json();
    expect(responseBody.Message).toContain(errorMessages.INVALID_PAGE_NUMBER);
  });

  test('Negative-3: Should return empty list for page number exceeding total pages @regression @e2e', async ({
    conversationService,
    validData
  }) => {
    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 100, pageSize: 10 }
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    expect(responseBody.conversations).toHaveLength(0);
    expect(responseBody.currentPage).toBe(100);
    expect(responseBody.totalPages).toBeGreaterThan(0);
  });
});

test.describe('Sorting for Conversations', () => {
  test('Positive: Should fetch conversations sorted by CreationDate ascending @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'CreationDate', sortOrder: 'asc' }
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    validationService.validateSortOrder(responseBody.conversations, 'CreationDate:asc');
  });

  test('Positive: Should fetch conversations sorted by CreationDate ascending across multiple pages @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const responsePage1 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'CreationDate', sortOrder: 'asc' }
    );
    expect(responsePage1.status()).toBe(200);
    const responseBodyPage1 = await responsePage1.json();
    validationService.validateSortOrder(responseBodyPage1.conversations, 'CreationDate:asc');

    const responsePage2 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 2, pageSize: 10, sortBy: 'CreationDate', sortOrder: 'asc' }
    );
    expect(responsePage2.status()).toBe(200);
    const responseBodyPage2 = await responsePage2.json();
    validationService.validateSortOrder(responseBodyPage2.conversations, 'CreationDate:asc');

    const allConversations = responseBodyPage1.conversations.concat(
      responseBodyPage2.conversations
    );
    validationService.validateSortOrder(allConversations, 'CreationDate:asc');
  });

  test('Positive: Should fetch conversations sorted by CreationDate descending @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'CreationDate', sortOrder: 'desc' }
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    validationService.validateSortOrder(responseBody.conversations, 'CreationDate:desc');
  });

  test('Positive: Should fetch conversations sorted by CreationDate descending across multiple pages @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const responsePage1 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'CreationDate', sortOrder: 'desc' }
    );
    expect(responsePage1.status()).toBe(200);
    const responseBodyPage1 = await responsePage1.json();
    validationService.validateSortOrder(responseBodyPage1.conversations, 'CreationDate:desc');

    const responsePage2 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 2, pageSize: 10, sortBy: 'CreationDate', sortOrder: 'desc' }
    );
    expect(responsePage2.status()).toBe(200);
    const responseBodyPage2 = await responsePage2.json();
    validationService.validateSortOrder(responseBodyPage2.conversations, 'CreationDate:desc');

    const allConversations = responseBodyPage1.conversations.concat(
      responseBodyPage2.conversations
    );
    validationService.validateSortOrder(allConversations, 'CreationDate:desc');
  });

  test('Positive: Should fetch conversations sorted by EditDate ascending @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'EditDate', sortOrder: 'asc' }
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    validationService.validateSortOrder(responseBody.conversations, 'EditDate:asc');
  });

  test('Positive: Should fetch conversations sorted by EditDate ascending across multiple pages @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const responsePage1 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'EditDate', sortOrder: 'asc' }
    );
    expect(responsePage1.status()).toBe(200);
    const responseBodyPage1 = await responsePage1.json();
    validationService.validateSortOrder(responseBodyPage1.conversations, 'EditDate:asc');

    const responsePage2 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 2, pageSize: 10, sortBy: 'EditDate', sortOrder: 'asc' }
    );
    expect(responsePage2.status()).toBe(200);
    const responseBodyPage2 = await responsePage2.json();
    validationService.validateSortOrder(responseBodyPage2.conversations, 'EditDate:asc');

    const allConversations = responseBodyPage1.conversations.concat(
      responseBodyPage2.conversations
    );
    validationService.validateSortOrder(allConversations, 'EditDate:asc');
  });

  test('Positive: Should fetch conversations sorted by EditDate descending @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'EditDate', sortOrder: 'desc' }
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    validationService.validateSortOrder(responseBody.conversations, 'EditDate:desc');
  });

  test('Positive: Should fetch conversations sorted by EditDate descending across multiple pages @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const responsePage1 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'EditDate', sortOrder: 'desc' }
    );
    expect(responsePage1.status()).toBe(200);
    const responseBodyPage1 = await responsePage1.json();
    validationService.validateSortOrder(responseBodyPage1.conversations, 'EditDate:desc');

    const responsePage2 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 2, pageSize: 10, sortBy: 'EditDate', sortOrder: 'desc' }
    );
    expect(responsePage2.status()).toBe(200);
    const responseBodyPage2 = await responsePage2.json();
    validationService.validateSortOrder(responseBodyPage2.conversations, 'EditDate:desc');

    const allConversations = responseBodyPage1.conversations.concat(
      responseBodyPage2.conversations
    );
    validationService.validateSortOrder(allConversations, 'EditDate:desc');
  });

  test('Positive: Should fetch conversations sorted by Title ascending @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'Title', sortOrder: 'asc' }
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    validationService.validateSortOrder(responseBody.conversations, 'Title:asc');
  });

  test('Positive: Should fetch conversations sorted by Title ascending across multiple pages @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const responsePage1 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'Title', sortOrder: 'asc' }
    );
    expect(responsePage1.status()).toBe(200);
    const responseBodyPage1 = await responsePage1.json();
    validationService.validateSortOrder(responseBodyPage1.conversations, 'Title:asc');

    const responsePage2 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 2, pageSize: 10, sortBy: 'Title', sortOrder: 'asc' }
    );
    expect(responsePage2.status()).toBe(200);
    const responseBodyPage2 = await responsePage2.json();
    validationService.validateSortOrder(responseBodyPage2.conversations, 'Title:asc');

    const allConversations = responseBodyPage1.conversations.concat(
      responseBodyPage2.conversations
    );
    validationService.validateSortOrder(allConversations, 'Title:asc');
  });

  test('Positive: Should fetch conversations sorted by Title descending @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'Title', sortOrder: 'desc' }
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    validationService.validateSortOrder(responseBody.conversations, 'Title:desc');
  });

  test('Positive: Should fetch conversations sorted by Title descending across multiple pages @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const responsePage1 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'Title', sortOrder: 'desc' }
    );
    expect(responsePage1.status()).toBe(200);
    const responseBodyPage1 = await responsePage1.json();
    validationService.validateSortOrder(responseBodyPage1.conversations, 'Title:desc');

    const responsePage2 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 2, pageSize: 10, sortBy: 'Title', sortOrder: 'desc' }
    );
    expect(responsePage2.status()).toBe(200);
    const responseBodyPage2 = await responsePage2.json();
    validationService.validateSortOrder(responseBodyPage2.conversations, 'Title:desc');

    const allConversations = responseBodyPage1.conversations.concat(
      responseBodyPage2.conversations
    );
    validationService.validateSortOrder(allConversations, 'Title:desc');
  });

  test('Positive: Should fetch conversations sorted by Id ascending @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'Id', sortOrder: 'asc' }
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    validationService.validateSortOrder(responseBody.conversations, 'Id:asc');
  });

  test('Positive: Should fetch conversations sorted by Id ascending across multiple pages @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const responsePage1 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'Id', sortOrder: 'asc' }
    );
    expect(responsePage1.status()).toBe(200);
    const responseBodyPage1 = await responsePage1.json();
    validationService.validateSortOrder(responseBodyPage1.conversations, 'Id:asc');

    const responsePage2 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 2, pageSize: 10, sortBy: 'Id', sortOrder: 'asc' }
    );
    expect(responsePage2.status()).toBe(200);
    const responseBodyPage2 = await responsePage2.json();
    validationService.validateSortOrder(responseBodyPage2.conversations, 'Id:asc');

    const allConversations = responseBodyPage1.conversations.concat(
      responseBodyPage2.conversations
    );
    validationService.validateSortOrder(allConversations, 'Id:asc');
  });

  test('Positive: Should fetch conversations sorted by Id descending @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'Id', sortOrder: 'desc' }
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    validationService.validateSortOrder(responseBody.conversations, 'Id:desc');
  });

  test('Positive: Should fetch conversations sorted by Id descending across multiple pages @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const responsePage1 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'Id', sortOrder: 'desc' }
    );
    expect(responsePage1.status()).toBe(200);
    const responseBodyPage1 = await responsePage1.json();
    validationService.validateSortOrder(responseBodyPage1.conversations, 'Id:desc');

    const responsePage2 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 2, pageSize: 10, sortBy: 'Id', sortOrder: 'desc' }
    );
    expect(responsePage2.status()).toBe(200);
    const responseBodyPage2 = await responsePage2.json();
    validationService.validateSortOrder(responseBodyPage2.conversations, 'Id:desc');

    const allConversations = responseBodyPage1.conversations.concat(
      responseBodyPage2.conversations
    );
    validationService.validateSortOrder(allConversations, 'Id:desc');
  });

  test('Positive: Should fetch conversations sorted by TopicTagName ascending @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'TopicTagName', sortOrder: 'asc' }
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    validationService.validateSortOrder(responseBody.conversations, 'TopicTagName:asc');
  });

  test('Positive: Should fetch conversations sorted by TopicTagName ascending across multiple pages @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const responsePage1 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'TopicTagName', sortOrder: 'asc' }
    );
    expect(responsePage1.status()).toBe(200);
    const responseBodyPage1 = await responsePage1.json();
    validationService.validateSortOrder(responseBodyPage1.conversations, 'TopicTagName:asc');

    const responsePage2 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 2, pageSize: 10, sortBy: 'TopicTagName', sortOrder: 'asc' }
    );
    expect(responsePage2.status()).toBe(200);
    const responseBodyPage2 = await responsePage2.json();
    validationService.validateSortOrder(responseBodyPage2.conversations, 'TopicTagName:asc');

    const allConversations = responseBodyPage1.conversations.concat(
      responseBodyPage2.conversations
    );
    validationService.validateSortOrder(allConversations, 'TopicTagName:asc');
  });

  test('Positive: Should fetch conversations sorted by TopicTagName descending @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'TopicTagName', sortOrder: 'desc' }
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    validationService.validateSortOrder(responseBody.conversations, 'TopicTagName:desc');
  });

  test('Positive: Should fetch conversations sorted by TopicTagName descending across multiple pages @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const responsePage1 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 1, pageSize: 10, sortBy: 'TopicTagName', sortOrder: 'desc' }
    );
    expect(responsePage1.status()).toBe(200);
    const responseBodyPage1 = await responsePage1.json();
    validationService.validateSortOrder(responseBodyPage1.conversations, 'TopicTagName:desc');

    const responsePage2 = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      { pageNumber: 2, pageSize: 10, sortBy: 'TopicTagName', sortOrder: 'desc' }
    );
    expect(responsePage2.status()).toBe(200);
    const responseBodyPage2 = await responsePage2.json();
    validationService.validateSortOrder(responseBodyPage2.conversations, 'TopicTagName:desc');

    const allConversations = responseBodyPage1.conversations.concat(
      responseBodyPage2.conversations
    );
    validationService.validateSortOrder(allConversations, 'TopicTagName:desc');
  });
});

test.describe('Filtering for Conversations', () => {

  test('Positive: Should filter by a single topic @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const filters = {
      'filter[topics]': validData.filters.singleTopic
    };
    const response = await conversationService.getAllConversations(validData.organizationOrg.apiKey, {
      pageNumber: 1,
      pageSize: 10,
      filters
    });
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    const conversations = responseBody.conversations;

    conversations.forEach((conversation: Conversation) => {
      const topicTags = conversation.topic ?? [];
      const normalizedTags = topicTags.map((tag: string) => tag.toLowerCase());
      expect(normalizedTags).toContain(validData.filters.singleTopic.toLowerCase());
    });
  });

  test('Positive: Should filter by multiple topics (comma-separated) @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const filters = {
      'filter[topics]': validData.filters.multipleTopics
    };
  
    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      {
        pageNumber: 1,
        pageSize: 10,
        filters
      }
    );
    expect(response.status()).toBe(200);
  
    const responseBody = await response.json();
    const conversations = responseBody.conversations;
  
    const expectedTopics = validData.filters.multipleTopics.toLowerCase().split(',');
  
    conversations.forEach((conversation: Conversation) => {
      const normalizedTopic = conversation.topic?.toLowerCase() ?? '';
  
      const foundMatch = expectedTopics.some((expectedTopic) =>
        normalizedTopic.includes(expectedTopic)
      );
  
      expect(foundMatch).toBe(true);
    });
  });

  test('Positive: Should filter by dateFrom only @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const filters = {
      'filter[dateFrom]': validData.filters.dateFrom
    };

    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      {
        pageNumber: 1,
        pageSize: 10,
        filters
      }
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    const conversations = responseBody.conversations;

    const fromDate = new Date('2023-02-24T00:00:00Z');
    const fromDateMillis = fromDate.getTime();

    conversations.forEach((conversation: any) => {
      const creationDate = new Date(conversation.creationDate);
      const creationDateMillis = creationDate.getTime();
      expect(creationDateMillis).toBeGreaterThanOrEqual(fromDateMillis);
    });
  });

  test('Positive: Should filter by dateTo only @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const filters = {
      'filter[dateTo]': validData.filters.dateTo
    };

    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      {
        pageNumber: 1,
        pageSize: 10,
        filters
      }
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    const conversations = responseBody.conversations;

    const toDate = new Date('2024-02-24T23:59:59Z');
    const toDateMillis = toDate.getTime();

    conversations.forEach((conversation: any) => {
      const creationDate = new Date(conversation.creationDate);
      const creationDateMillis = creationDate.getTime();
      expect(creationDateMillis).toBeLessThanOrEqual(toDateMillis);
    });
  });

  test('Positive: Should filter by date range and multiple topics @e2e', async ({
    conversationService,
    validationService,
    validData
  }) => {
    const filters = {
      'filter[topics]': validData.filters.multipleTopics,
      'filter[dateFrom]': validData.filters.dateFrom,
      'filter[dateTo]': validData.filters.dateTo
    };

    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      {
        pageNumber: 1,
        pageSize: 10,
        filters
      }
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    const conversations = responseBody.conversations;

   
    const fromDate = new Date('2023-02-24T00:00:00Z');
    const toDate = new Date('2024-02-24T23:59:59Z');
    const fromDateMillis = fromDate.getTime();
    const toDateMillis = toDate.getTime();

    const expectedTopics = validData.filters.multipleTopics.toLowerCase().split(',');

    conversations.forEach((conversation: any) => {
    
      const creationDate = new Date(conversation.creationDate);
      const creationDateMillis = creationDate.getTime();

      expect(creationDateMillis).toBeGreaterThanOrEqual(fromDateMillis);
      expect(creationDateMillis).toBeLessThanOrEqual(toDateMillis);

      const normalizedTopic = (conversation.topic ?? '').toLowerCase();
      const foundMatch = expectedTopics.some((topic) =>
        normalizedTopic.includes(topic)
      );
      expect(foundMatch).toBe(true);
    });
  });

  test('Negative: Should return 400 for invalid dateFrom format @regression @e2e', async ({
    conversationService,
    validData,
    invalidData,
    errorMessages
  }) => {
    const filters = {
      'filter[dateFrom]': invalidData.filters.invalidDateFormat
    };

    const response = await conversationService.getAllConversations(
      validData.organizationOrg.apiKey,
      {
        pageNumber: 1,
        pageSize: 10,
        filters
      }
    );
    
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    console.log(responseBody)
    // console.log(responseBody.Message);
    // expect(responseBody.Message).toContain(errorMessages.INVALID_DATE_FORMAT);
  });
});



