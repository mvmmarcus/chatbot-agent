"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, X } from "lucide-react";

import { cn } from "@/lib/tailwind-merge";
import { Button } from "@/components/ui/button";

interface MessageInputBaseProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  value: string;
  submitOnEnter?: boolean;
  enableInterrupt?: boolean;
  onInputChange: (value: string) => void;
  onStop?: () => void;
}

export function MessageInput({
  value,
  placeholder = "Ask AI...",
  className,
  submitOnEnter = true,
  enableInterrupt = true,
  disabled,
  onKeyDown: onKeyDownProp,
  onInputChange,
}: MessageInputBaseProps) {
  const [showInterruptPrompt, setShowInterruptPrompt] = useState(false);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (submitOnEnter && event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();

        event.currentTarget.form?.requestSubmit();
      }

      onKeyDownProp?.(event);
    },
    [submitOnEnter, onKeyDownProp]
  );

  const handleInputChange = useCallback(
    (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      onInputChange(event.target.value);
    },
    [onInputChange]
  );

  return (
    <div className="relative flex w-full">
      {enableInterrupt && (
        <InterruptPrompt
          isOpen={showInterruptPrompt}
          close={() => setShowInterruptPrompt(false)}
        />
      )}

      <textarea
        aria-label="Write your prompt here"
        placeholder={placeholder}
        className={cn(
          "z-10 w-full grow resize-none rounded-xl border border-input bg-background p-3 pr-24 text-sm ring-offset-background transition-[border] placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        value={value}
        disabled={disabled}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
      />

      <div className="absolute right-3 top-3 z-20 flex gap-2">
        <Button
          type="submit"
          size="icon"
          className="h-8 w-8 transition-opacity"
          aria-label="Send message"
          disabled={value === "" || disabled}
        >
          <ArrowUp className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
MessageInput.displayName = "MessageInput";

interface InterruptPromptProps {
  isOpen: boolean;
  close: () => void;
}

function InterruptPrompt({ isOpen, close }: InterruptPromptProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ top: 0, filter: "blur(5px)" }}
          animate={{
            top: -40,
            filter: "blur(0px)",
            transition: {
              type: "spring",
              filter: { type: "tween" },
            },
          }}
          exit={{ top: 0, filter: "blur(5px)" }}
          className="absolute left-1/2 flex -translate-x-1/2 overflow-hidden whitespace-nowrap rounded-full border bg-background py-1 text-center text-sm text-muted-foreground"
        >
          <span className="ml-2.5">Press Enter again to interrupt</span>
          <button
            className="ml-1 mr-2.5 flex items-center"
            type="button"
            onClick={close}
            aria-label="Close"
          >
            <X className="h-3 w-3" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
