import { z } from 'zod';

export const ProductSchema = z.object({
  id: z.number(),
  title: z.string(),
  price: z.number().optional(),
  brand: z.string().optional(),
  category: z.string().optional(),
});