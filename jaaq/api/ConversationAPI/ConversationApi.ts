import { request, APIRequestContext, APIResponse } from 'playwright';

interface LoginResponse {
  token: string;
}

interface Validate2FAResponse {
  accessToken: string;
}

interface IConversation {
  id: string;
  title: string;
}

interface IGetConversationsResponse {
  conversations: IConversation[];
  totalCount: number;
}

export async function apiLogin(username: string, password: string): Promise<string> {
  const apiContext: APIRequestContext = await request.newContext({
    baseURL: 'https://conversation-api.stage.jaaq.io'
  });

  const response: APIResponse = await apiContext.post('/api/Authentications', {
    multipart: {
      email: username,
      password: password
    }
  });

  if (response.ok()) {
    const responseBody: LoginResponse = await response.json();
    await apiContext.dispose();
    return responseBody.token;
  } else {
    const responseBody = await response.json();
    await apiContext.dispose();
    throw new Error(`Login failed: ${responseBody.message || response.status()}`);
  }
}

export async function validate2FA(token: string, code: string): Promise<string> {
  const apiContext: APIRequestContext = await request.newContext({
    baseURL: 'https://conversation-api.stage.jaaq.io',
    extraHTTPHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  const response: APIResponse = await apiContext.post('/api/Authentications/validate-2fa', {
    data: {
      token: token,
      code: code
    },
    headers: {
      'Content-Type': 'application/json'
    }
  });

  console.log('2FA Validation Response Status:', response.status());

  if (response.ok()) {
    const responseBody: Validate2FAResponse = await response.json();
    console.log('2FA Validation Response Body:', responseBody);
    await apiContext.dispose();
    return responseBody.accessToken;
  } else {
    const responseBody = await response.json();
    console.log('2FA Validation Error Response Body:', responseBody);
    await apiContext.dispose();
    throw new Error(`2FA validation failed: ${responseBody.message || response.status()}`);
  }
}

export async function getConversations(
  token: string,
  pageNumber: number,
  pageSize: number,
  filterText: string = ''
): Promise<{ id: string; title: string }[]> {
  const apiContext: APIRequestContext = await request.newContext({
    baseURL: 'https://conversation-api.stage.jaaq.io',
    extraHTTPHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  const response: APIResponse = await apiContext.get('/api/Conversations', {
    params: {
      'PaginationFilter.PageNumber': pageNumber,
      'PaginationFilter.PageSize': pageSize,
      'PaginationFilter.FilterText': filterText
    }
  });

  if (response.ok()) {
    const responseBody = await response.json();
    await apiContext.dispose();
    return responseBody.data.map((conversation: { id: string; title: string }) => ({
      id: conversation.id,
      title: conversation.title
    }));
  } else {
    const responseBody = await response.json();
    await apiContext.dispose();
    throw new Error(`Get conversations failed: ${responseBody.message || response.status()}`);
  }
}
