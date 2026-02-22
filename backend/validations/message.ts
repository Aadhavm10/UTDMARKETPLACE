import { z } from "zod/v4";

export const sendMessageSchema = z.object({
  conversation_id: z.string().uuid(),
  body: z.string().min(1).max(2000).trim(),
});

export const startConversationSchema = z.object({
  listing_id: z.string().uuid(),
  message: z.string().min(1).max(2000).trim(),
});

export type SendMessageInput = z.infer<typeof sendMessageSchema>;
export type StartConversationInput = z.infer<typeof startConversationSchema>;
