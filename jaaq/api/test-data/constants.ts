const API_BASE_URL = 'https://conversation-api.stage.jaaq.io/api';

export const ACCOUNTS_BASE_URL = `${API_BASE_URL}/Account/v1`;

export const CONVERSATION_OPEN_BASE_URL = `${API_BASE_URL}/externals/`;

export const ACCOUNT_ENDPOINTS = {
  AUTHENTICATION: 'Authentications',
  USER: 'User'
};

export const CONVERSATION_OPEN_ENDPOINTS = {
  GET_ALL: 'conversations',
  GET_BY_ID: 'conversations/'
};

export const ERROR_MESSAGES = {
  CODE400: 'The request was invalid or cannot be served. Check your request formatting and retry',
  CODE401:
    'The API key is not valid. Ensure that your API key is correct and has the necessary permissions',
  CODE403: 'API key expired.',
  CODE404: 'The specified conversation could not be found. Ensure that the UUID is correct',
  CODE500: 'An error has occurred within our servers. Please retry the request',
  CODE503: 'The service is temporarily unavailable. Please retry the request later',
  INVALID_PAGE_SIZE: 'Page size must be an integer between 1 and 50.',
  INVALID_PAGE_NUMBER: 'Page number must be an integer greater than 0.',
  INVALID_SORT_FIELD: '',
  INVALID_SORT_ORDER: '',
  INVALID_DATE_FORMAT: ''
};
