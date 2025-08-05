import { ZodSchema } from "zod";

export function validateRequest<T>(data: unknown, schema: ZodSchema<T>) {
  return schema.parse(data);
}
