import { Message } from "@/shared/types/chat";

interface PromptSuggestionsProps {
  label: string;
  suggestions: string[];
  onSelect: (message: Message) => void;
  disabled?: boolean;
}

export function PromptSuggestions({
  label,
  suggestions,
  disabled,
  onSelect,
}: PromptSuggestionsProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-center text-2xl font-bold">{label}</h2>
      <h4 className="text-center"> Suggestions:</h4>

      <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 text-sm">
        {suggestions.map((suggestion) => (
          <button
            disabled={disabled}
            key={suggestion}
            onClick={() => {
              const date = new Date();
              date.setMilliseconds(0);

              const created_at = date.toISOString();

              onSelect({
                role: "user",
                content: suggestion,
                created_at,
              });
            }}
            className="h-max flex-1 rounded-xl border bg-background p-2 hover:bg-muted"
          >
            <p>{suggestion}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
