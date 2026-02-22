import { z } from "zod/v4";

export const updateProfileSchema = z.object({
  display_name: z.string().min(2).max(50).trim().optional(),
  bio: z.string().max(500).trim().optional(),
  campus_area: z.string().max(100).trim().optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
