import { z } from "zod";

export const chatSchemas = {
  create: z.object({
    messages: z.array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string(),
        id: z.string().optional(),
      })
    ),
    sessionId: z.string().optional(),
  }),
};
