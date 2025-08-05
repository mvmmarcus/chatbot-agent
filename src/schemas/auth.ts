import { z } from "zod";

export const authSchemas = {
  signIn: z.object({
    email: z.string().email(),
    password: z.string().min(8),
  }),

  signUp: z.object({
    email: z.string().email(),
    password: z.string().min(8),
  }),
};
