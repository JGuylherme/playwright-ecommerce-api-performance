export class AuthService {
  constructor(private request: any) { }

  async login(username: string, password: string) {
    return this.request.post('/auth/login', {
      data: { username, password },
    });
  }

  async getCurrentUser(token: string) {
    return this.request.get('/auth/me', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  async refreshToken(refreshToken: string) {
    return this.request.post('/auth/refresh', {
      data: {
        refreshToken,
      },
    });
  }
}