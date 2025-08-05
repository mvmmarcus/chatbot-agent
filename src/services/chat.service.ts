import { openAIService } from "./openai.service";
import { supabase } from "@/lib/supabase";
import { processStream } from "@/shared/helpers/stream";
import { Message } from "@/shared/types/chat";

interface CreateChatProps {
  userId: string;
  sessionId: string;
  messages: Message[];
}

interface StoreChatMessagesProps {
  userId: string;
  sessionId: string;
  messages: Message[];
  storageStream: ReadableStream;
}

export const chatService = {
  async create({ userId, sessionId, messages }: CreateChatProps) {
    const stream = await openAIService.createChat({ messages, sessionId });
    const [clientStream, storageStream] = stream.tee();

    this.storeChatMessages({ userId, sessionId, messages, storageStream });

    return clientStream;
  },

  async storeChatMessages({
    sessionId,
    userId,
    messages,
    storageStream,
  }: StoreChatMessagesProps) {
    processStream(storageStream).then(async (responseText) => {
      // Insert user message first
      await supabase.from("chats").insert([
        {
          user_id: userId,
          session_id: sessionId,
          content: messages.at(-1)?.content,
          role: "user",
        },
      ]);

      // Wait a moment to ensure timestamp difference
      await new Promise((resolve) => setTimeout(resolve, 100));

      // Insert assistant message with guaranteed later timestamp
      await supabase.from("chats").insert([
        {
          user_id: userId,
          session_id: sessionId,
          content: responseText,
          role: "assistant",
        },
      ]);
    });
  },
};
