import { z } from "zod";

export const createItemSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().max(2000).nullable(),
});

export const updateItemSchema = createItemSchema.partial();

export type CreateItemInput = z.infer<typeof createItemSchema>;
export type UpdateItemInput = z.infer<typeof updateItemSchema>;
