import { z } from "zod/v4";

export const createReviewSchema = z.object({
  listing_id: z.string().uuid(),
  reviewee_id: z.string().uuid(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(500).trim().optional(),
});

export type CreateReviewInput = z.infer<typeof createReviewSchema>;
