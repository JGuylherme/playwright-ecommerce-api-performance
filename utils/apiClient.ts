import { request } from '@playwright/test';

export async function getApiContext(token?: string) {
  return await request.newContext({
    baseURL: 'https://dummyjson.com',
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });
}