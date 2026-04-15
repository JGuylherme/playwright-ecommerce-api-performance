import { test, expect } from '@playwright/test';
import { getApiContext } from '../../utils/apiClient';
import { AuthService } from '../../services/auth.service';
import { testUser } from '../../utils/testData';
import { AuthSchema } from '../../schemas/auth.schema';

test.describe('Auth API', () => {
    let authService: AuthService;

    test.beforeEach(async () => {
        const request = await getApiContext();
        authService = new AuthService(request);
    });

    test('Login success', async () => {
        const res = await authService.login(
            testUser.username,
            testUser.password
        );

        expect(res.status()).toBe(200);

        const body = await res.json();

        const parsed = AuthSchema.safeParse(body);
        expect(parsed.success).toBe(true);
    });

    test('Login failure - invalid credentials', async () => {
        const res = await authService.login('wrong', 'wrong');
        expect(res.status()).toBe(400);
    });

    test('Get current user with valid token', async () => {
        const loginRes = await authService.login(
            testUser.username,
            testUser.password
        );

        const loginBody = await loginRes.json();

        const res = await authService.getCurrentUser(
            loginBody.accessToken
        );

        expect(res.status()).toBe(200);

        const body = await res.json();
        expect(body.username).toBe(testUser.username);
    });

    test('Get current user with invalid token', async () => {
        const res = await authService.getCurrentUser('invalid_token');
        expect(res.status()).toBe(401);
    });

    test('Refresh token', async () => {
        const loginRes = await authService.login(
            testUser.username,
            testUser.password
        );

        const loginBody = await loginRes.json();

        const res = await authService.refreshToken(
            loginBody.refreshToken
        );

        expect(res.status()).toBe(200);

        const body = await res.json();
        expect(body.accessToken).toBeDefined();
    });

    test('Login with missing password', async () => {
        const res = await authService.login('emilys', '');
        expect(res.status()).toBe(400);
    });

    test('Login with empty body', async () => {
        const request = await getApiContext();

        const res = await request.post('/auth/login', {
            data: {},
        });

        expect(res.status()).toBe(400);
    });

    test('Login response time', async () => {
        const start = Date.now();

        const res = await authService.login(
            testUser.username,
            testUser.password
        );

        const duration = Date.now() - start;

        expect(res.status()).toBe(200);
        expect(duration).toBeLessThan(1000);
    });
});