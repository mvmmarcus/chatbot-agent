import { APIError, errorHandler } from "@/lib/error-handler";
import { validateRequest } from "@/lib/zod";
import { NextResponse } from "next/server";

import fs from "fs";
import path from "path";
import { documentSchemas } from "@/schemas/add-document";
import { openAIService } from "@/services/openai.service";
import { supabase } from "@/lib/supabase";
import { HttpStatus } from "@/shared/types/http";
import { DocumentResponseMessages } from "./types";

const filePath = path.join(process.cwd(), "public", "context.md");

const defaultData = {
  filePath,
};

// TODO: Add a feature to user upload a .md file

export const POST = async () => {
  try {
    const { filePath: parsedFilePath } = validateRequest(
      defaultData,
      documentSchemas.addDocumentSchema
    );

    if (!parsedFilePath) {
      throw new APIError(
        DocumentResponseMessages.BAD_REQUEST,
        HttpStatus.BAD_REQUEST
      );
    }

    const content = await fs.promises.readFile(parsedFilePath, "utf-8");

    const embeddings = await openAIService.createEmbeddings(content);

    for await (const { chunk, embedding } of embeddings) {
      await supabase.from("documents").insert({
        content: chunk,
        embedding,
      });
    }

    return NextResponse.json({
      message: DocumentResponseMessages.SUCCESS,
    });
  } catch (error) {
    return errorHandler(error);
  }
};
