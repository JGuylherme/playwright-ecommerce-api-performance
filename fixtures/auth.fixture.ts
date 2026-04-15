import { test as base } from '@playwright/test';
import { getApiContext } from '../utils/apiClient';
import { AuthService } from '../services/auth.service';
import { testUser } from '../utils/testData';

export const test = base.extend<{
  token: string;
}>({
  token: async ({ }, use) => {
    const request = await getApiContext();
    const authService = new AuthService(request);

    const res = await authService.login(
      testUser.username,
      testUser.password
    );

    const body = await res.json();
    await use(body.accessToken);
  },
});