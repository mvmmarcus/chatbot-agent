"use client";

import React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/tailwind-merge";
import { CopyButton } from "./copy-button";
import { MarkdownRenderer } from "./markdow-renderer";
import { Message } from "@/shared/types/chat";

const chatBubbleVariants = cva(
  "group/message relative break-words rounded-lg p-3 text-sm sm:max-w-[70%]",
  {
    variants: {
      isUser: {
        true: "bg-primary text-primary-foreground",
        false: "bg-muted text-foreground",
      },
      animation: {
        none: "",
        slide: "duration-300 animate-in fade-in-0",
        scale: "duration-300 animate-in fade-in-0 zoom-in-75",
        fade: "duration-500 animate-in fade-in-0",
      },
    },
    compoundVariants: [
      {
        isUser: true,
        animation: "slide",
        class: "slide-in-from-right",
      },
      {
        isUser: false,
        animation: "slide",
        class: "slide-in-from-left",
      },
      {
        isUser: true,
        animation: "scale",
        class: "origin-bottom-right",
      },
      {
        isUser: false,
        animation: "scale",
        class: "origin-bottom-left",
      },
    ],
  }
);

type Animation = VariantProps<typeof chatBubbleVariants>["animation"];

export interface ChatMessageProps extends Message {
  showTimeStamp?: boolean;
  animation?: Animation;
  className?: string;
  createdAt?: string;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  role,
  content,
  createdAt,
  showTimeStamp = false,
  animation = "scale",
  className,
}) => {
  const isUser = role === "user";
  const showCreatedTime = showTimeStamp && createdAt;
  const formattedCreatedAt = new Date(createdAt!);

  const formattedTime = formattedCreatedAt?.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={cn("flex flex-col", isUser ? "items-end" : "items-start")}>
      <div className={cn(chatBubbleVariants({ isUser, animation }), className)}>
        {isUser ? (
          content
        ) : (
          <div className="prose prose-base">
            <MarkdownRenderer content={content} />
          </div>
        )}

        {!isUser && (
          <div className="absolute -bottom-4 right-2 flex space-x-1 rounded-lg border bg-background p-1 text-foreground opacity-0 transition-opacity group-hover/message:opacity-100">
            <CopyButton
              content={content}
              copyMessage="Copied response to clipboard!"
            />
          </div>
        )}
      </div>

      {showCreatedTime && (
        <time
          dateTime={formattedCreatedAt.toISOString()}
          className={cn(
            "mt-1 block px-1 text-xs opacity-50",
            animation !== "none" && "duration-500 animate-in fade-in-0"
          )}
        >
          {formattedTime}
        </time>
      )}
    </div>
  );
};
