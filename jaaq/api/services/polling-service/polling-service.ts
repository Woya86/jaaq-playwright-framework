import { APIResponse } from 'playwright-core';

export class PollingService {
  async executeWithRetry(
    requestFunction: () => Promise<APIResponse>,
    retries: number = 3,
    delay: number = 2000
  ): Promise<APIResponse> {
    for (let attempt = 0; attempt < retries; attempt++) {
      const response = await requestFunction();
      if (response.status() !== 500) return response;

      console.log(`Attempt ${attempt + 1} failed with status 500. Retrying in ${delay}ms...`);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
    throw new Error(`Request failed after ${retries} attempts`);
  }
}
