"use client";

import { useCallback, useState } from "react";

import { Chat } from "@/components/ui/chat";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { Message } from "@/shared/types/chat";
import { ExternalLink, RefreshCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { UrlPaths } from "@/shared/types/paths";

interface ChatComponentProps {
  historyMessages: Message[];
}

export function ChatComponent({ historyMessages }: ChatComponentProps) {
  const router = useRouter();

  const [messages, setMessages] = useState<Message[]>(historyMessages);
  const [isUpdatingContext, setIsUpdatingContext] = useState<boolean>(false);

  const handleSubmit = useCallback(async (newMessages: Message[]) => {
    const response = await fetch("/api/chat/create", {
      method: "POST",
      body: JSON.stringify({ messages: newMessages }),
    });

    if (!response.body) {
      toast.error("Failed to generate answer. Try again!");

      return;
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder(); // Decodes stream as text
    let done = false;
    let streamText = "";
    const streamId = new Date().toTimeString();

    while (!done) {
      const { value, done: doneReading } = await reader.read();

      done = doneReading;

      if (done) break;

      // Decode the chunk and append to the stream text
      const chunkText = decoder.decode(value, { stream: true });
      streamText += chunkText;

      setMessages((prevMessages) => {
        const currentMessage = prevMessages.find(
          (item) => item.id === streamId
        );

        if (!currentMessage) {
          const date = new Date();
          date.setMilliseconds(0);

          const created_at = date.toISOString();

          return [
            ...prevMessages,
            {
              id: streamId,
              role: "assistant",
              content: streamText,
              created_at,
            },
          ];
        }

        return prevMessages.map((message) => {
          if (message.id === streamId) {
            return {
              ...message,
              content: streamText,
            };
          }
          return message;
        });
      });
    }
  }, []);

  const handleUpdateContext = async () => {
    setIsUpdatingContext(true);

    const response = await fetch("/api/update-context", {
      method: "POST",
      body: JSON.stringify({}),
    });

    if (response.ok) {
      toast.success("Context updated successfully!");
    } else {
      toast.error("Failed to update context. Try again!");
    }
    setIsUpdatingContext(false);
  };

  const handleRedirectToAdmin = () => {
    router.push(UrlPaths.Admin);
  };

  const isProduction = process.env.NODE_ENV === "production";

  return (
    <div className="w-full relative">
      <Button
        onClick={handleRedirectToAdmin}
        variant={"link"}
        className="absolute top-[-54px] right-0"
      >
        Go to admin
        <ExternalLink />
      </Button>
      <Chat
        isUpdatingContext={isUpdatingContext}
        messages={messages}
        suggestions={[
          "Who is Marcus?",
          "What are Marcus's results as a frontend engineer?",
          "What are Marcus's skills?",
          "A significant challenge that Marcus has worked on.",
        ]}
        onSubmit={handleSubmit}
        onMessagesChange={setMessages}
      />
      {!isProduction && (
        <div className="text-center w-full">
          <Button
            title="Update context"
            onClick={handleUpdateContext}
            className="mt-10"
          >
            {isUpdatingContext ? "Updating..." : "Update context"}
            <RefreshCcw />
          </Button>
          <p className="text-sm text-gray-500 mt-2">
            This action sends a request to update the language model&apos;s
            context with new information based on <i>context.md</i> file.
          </p>
        </div>
      )}
    </div>
  );
}
