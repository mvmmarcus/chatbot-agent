import { z } from "zod";

export const documentSchemas = {
  addDocumentSchema: z.object({
    filePath: z.string(),
  }),
};
