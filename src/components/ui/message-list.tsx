import {
  ChatMessage,
  type ChatMessageProps,
} from "@/components/ui/chat-message";
import { TypingIndicator } from "@/components/ui/typing-indicator";
import { Message } from "@/shared/types/chat";

type AdditionalMessageOptions = Omit<ChatMessageProps, keyof Message>;

interface MessageListProps {
  messages: Message[];
  showTimeStamps?: boolean;
  isTyping?: boolean;
  messageOptions?:
    | AdditionalMessageOptions
    | ((message: Message) => AdditionalMessageOptions);
}

export function MessageList({
  messages,
  showTimeStamps = true,
  isTyping = false,
}: MessageListProps) {
  return (
    <div className="space-y-4 overflow-visible">
      {messages.map((message, index) => {
        return (
          <ChatMessage
            key={index}
            showTimeStamp={showTimeStamps}
            createdAt={message.created_at}
            {...message}
          />
        );
      })}
      {isTyping && <TypingIndicator />}
    </div>
  );
}
