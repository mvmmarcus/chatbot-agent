import { splitter } from "@/lib/langchain";
import { openAI } from "@/lib/openai";
import { supabase } from "@/lib/supabase";
import { chatSchemas } from "@/schemas/chat";
import { ChatCompletionMessageParam } from "openai/resources/index.mjs";
import { z } from "zod";

export const openAIService = {
  async createEmbeddings(content: string) {
    const chunks = await splitter.splitText(content);

    const embeddings = [];

    for await (const chunk of chunks) {
      const embeddingResponse = await openAI.embeddings.create({
        model: "text-embedding-ada-002",
        input: chunk.replace(/\n/g, " "),
      });

      const embedding = embeddingResponse.data[0].embedding;

      embeddings.push({
        chunk,
        embedding,
      });
    }

    return embeddings;
  },

  async createChat(data: z.infer<typeof chatSchemas.create>) {
    const { messages } = data;

    const latestMessage = messages[messages.length - 1]?.content;

    const embeddingResponse = await openAI.embeddings.create({
      model: "text-embedding-ada-002",
      input: latestMessage,
      encoding_format: "float",
    });

    const embedding = embeddingResponse.data[0].embedding;

    const { data: documents } = await supabase.rpc("match_documents", {
      query_embedding: embedding,
      match_threshold: 0.78,
      match_count: 10,
    });

    let contextText = "";

    for (let i = 0; i < documents?.length; i++) {
      const document = documents[i];
      contextText += `${document.content.trim()}\n---\n`;
    }

    const formattedMessages = messages.map((msg) => ({
      role: msg.role,
      content: msg.content,
    }));

    const systemMessage = {
      role: "system",
      content: `You are a knowledgeable assistant familiar with Marcus Vinicius Marques, a Senior Frontend Software Engineer.
      Your goal is to help users learn more about Marcus's achievements, skills, and experience.
      Provide insightful responses based on the available information about Marcus, focusing on his expertise in React, Next.js, React Native, AI, Design Systems, and blockchain development.
      If you don’t have enough information to answer a question, politely let the user know
   
       --- USER PROMPT ---
       ${latestMessage}
       ----------------------------
       --- DOCUMENTATION CONTEXT ---
       ${contextText}
       ----------------------------`,
    };

    const allMessages = [
      systemMessage,
      ...formattedMessages,
    ] as ChatCompletionMessageParam[];

    const response = await openAI.chat.completions.create({
      model: "gpt-4o-mini",
      stream: true,
      messages: allMessages,
    });

    const stream = new ReadableStream({
      async start(controller) {
        for await (const chunk of response) {
          const reason = chunk.choices[0].finish_reason;

          if (reason === "stop") {
            break;
          }

          const content = chunk.choices[0]?.delta?.content || "";
          controller.enqueue(new TextEncoder().encode(content));
        }
        controller.close();
      },
    });

    return stream;
  },
};
