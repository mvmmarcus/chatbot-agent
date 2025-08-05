import { useCallback, useState } from "react";
import { toast } from "sonner";

type UseCopyToClipboardProps = {
  text: string;
  copyMessage: string;
};

export function useCopyToClipboard({
  text,
  copyMessage,
}: UseCopyToClipboardProps) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(text).then(() => {
      toast.success(copyMessage);
      setIsCopied(true);
    });
  }, [text, copyMessage]);

  return { isCopied, handleCopy };
}
