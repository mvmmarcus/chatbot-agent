"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useState,
  type ReactElement,
} from "react";

import { cn } from "@/lib/tailwind-merge";
import { MessageInput } from "@/components/ui/message-input";
import { MessageList } from "@/components/ui/message-list";
import { PromptSuggestions } from "@/components/ui/prompt-suggestions";
import { Message } from "@/shared/types/chat";

interface ChatProps {
  messages: Array<Message>;
  isUpdatingContext: boolean;
  suggestions: string[];
  onMessagesChange: (messages: Message[]) => void;
  onSubmit: (messages: Message[]) => void;
  onStop?: () => void;
}

export function Chat({
  messages,
  suggestions,
  isUpdatingContext,
  onMessagesChange,
  onSubmit,
  onStop,
}: ChatProps) {
  const [inpuValue, setInputValue] = useState("");

  const lastMessage = messages.at(-1);
  const isTyping = lastMessage?.role === "user";

  const handleInputChange = useCallback((value: string) => {
    setInputValue(value);
  }, []);

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  };

  const handleSubmit = useCallback(
    (message: Message) => {
      onSubmit([...messages, message]);
      onMessagesChange([...messages, message]);
      setInputValue("");
      scrollToBottom();
    },
    [messages, onMessagesChange, onSubmit]
  );

  useEffect(() => {
    scrollToBottom();
  }, []);

  return (
    <ChatContainer>
      <PromptSuggestions
        disabled={isUpdatingContext}
        label="Ask something about Marcus!"
        onSelect={handleSubmit}
        suggestions={suggestions}
      />

      <ChatMessages messages={messages}>
        <MessageList messages={messages} isTyping={isTyping} showTimeStamps />
      </ChatMessages>

      <ChatForm
        className="mt-8"
        onSubmit={() => {
          if (!inpuValue) return;

          const date = new Date();
          date.setMilliseconds(0);

          const created_at = date.toISOString();

          handleSubmit({
            content: inpuValue,
            role: "user",
            created_at,
          });
        }}
      >
        <MessageInput
          disabled={isUpdatingContext}
          value={inpuValue}
          onInputChange={handleInputChange}
          onStop={onStop}
        />
      </ChatForm>
    </ChatContainer>
  );
}
Chat.displayName = "Chat";

export function ChatMessages({
  messages,
  children,
}: React.PropsWithChildren<{
  messages: Message[];
}>) {
  if (!messages.length) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 overflow-y-auto pb-4 mt-6">
      <div className="max-w-full [grid-column:1/1] [grid-row:1/1]">
        {children}
      </div>
    </div>
  );
}

export const ChatContainer = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn("grid max-h-full w-full grid-rows-[1fr_auto]", className)}
      {...props}
    />
  );
});
ChatContainer.displayName = "ChatContainer";

interface ChatFormProps {
  children: ReactElement;
  className?: string;
  onSubmit: VoidFunction;
}

export const ChatForm = forwardRef<HTMLFormElement, ChatFormProps>(
  ({ children, className, onSubmit }, ref) => {
    const handleSubmit = (event: React.FormEvent) => {
      event.preventDefault();
      onSubmit();
    };

    return (
      <form ref={ref} onSubmit={handleSubmit} className={className}>
        {children}
      </form>
    );
  }
);
ChatForm.displayName = "ChatForm";
