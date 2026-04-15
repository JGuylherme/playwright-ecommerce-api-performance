import { z } from 'zod';

export const CartSchema = z.object({
  id: z.number(),
  userId: z.number(),
  products: z.array(
    z.object({
      id: z.number(),
      quantity: z.number(),
    })
  ),
});