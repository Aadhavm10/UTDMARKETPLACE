import { z } from "zod/v4";

const categoryEnum = z.enum([
  "textbooks",
  "electronics",
  "furniture",
  "clothing",
  "tickets_events",
  "housing_subletting",
  "services",
  "free_stuff",
  "other",
]);

const conditionEnum = z.enum(["new", "like_new", "good", "fair", "poor"]);

export const createListingSchema = z.object({
  title: z.string().min(3).max(100).trim(),
  description: z.string().min(10).max(2000).trim(),
  category: categoryEnum,
  price: z.number().min(0).max(99999.99),
  is_negotiable: z.boolean(),
  is_trade: z.boolean(),
  condition: conditionEnum,
  course_number: z.string().max(20).trim().optional(),
  image_ids: z.array(z.string().uuid()).min(1).max(8),
});

export const updateListingSchema = z.object({
  title: z.string().min(3).max(100).trim().optional(),
  description: z.string().min(10).max(2000).trim().optional(),
  category: categoryEnum.optional(),
  price: z.number().min(0).max(99999.99).optional(),
  is_negotiable: z.boolean().optional(),
  is_trade: z.boolean().optional(),
  condition: conditionEnum.optional(),
  course_number: z.string().max(20).trim().optional().nullable(),
  status: z.enum(["active", "sold"]).optional(),
  sold_to: z.string().uuid().optional(),
});

export type CreateListingInput = z.infer<typeof createListingSchema>;
export type UpdateListingInput = z.infer<typeof updateListingSchema>;
