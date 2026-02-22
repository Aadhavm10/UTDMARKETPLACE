import { z } from "zod/v4";

export const createReportSchema = z.object({
  target_type: z.enum(["listing", "user"]),
  target_id: z.string().uuid(),
  reason: z.enum([
    "spam",
    "prohibited_item",
    "offensive",
    "scam",
    "misrepresented",
    "other",
  ]),
  details: z.string().max(1000).trim().optional(),
});

export type CreateReportInput = z.infer<typeof createReportSchema>;
