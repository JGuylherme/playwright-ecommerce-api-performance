import { z } from 'zod';

export const AuthSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
});