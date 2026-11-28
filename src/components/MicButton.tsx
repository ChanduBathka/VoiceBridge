import { Mic, Square } from "lucide-react";

interface MicButtonProps {
  isListening: boolean;
  label: string;
  listeningLabel: string;
  onClick: () => void;
  size?: "lg" | "md";
  disabled?: boolean;
}

export function MicButton({
  isListening,
  label,
  listeningLabel,
  onClick,
  size = "md",
  disabled = false,
}: MicButtonProps) {
  if (size === "lg") {
    return (
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-pressed={isListening}
        aria-label={isListening ? listeningLabel : label}
        className={`group relative inline-flex items-center justify-center gap-4 rounded-2xl px-7 py-5 text-base font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:opacity-50 min-h-[72px] w-full sm:w-auto ${
          isListening
            ? "bg-red-700 text-white shadow-lg shadow-red-900/15 hover:bg-red-800"
            : "bg-blue-700 text-white shadow-lg shadow-blue-900/15 hover:bg-blue-800 active:scale-[0.99]"
        }`}
      >
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors ${
            isListening ? "bg-red-800/80 ring-4 ring-red-300/40" : "bg-blue-600 group-hover:bg-blue-700"
          }`}
        >
          {isListening ? <Square className="h-5 w-5 fill-current" /> : <Mic className="h-6 w-6" />}
        </span>
        <span className="text-left leading-snug">
          <span className="block text-base font-bold tracking-tight">
            {isListening ? listeningLabel : label}
          </span>
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={isListening}
      aria-label={isListening ? listeningLabel : label}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:opacity-50 min-h-[44px] whitespace-nowrap shrink-0 ${
        isListening
          ? "bg-red-700 text-white hover:bg-red-800"
          : "bg-blue-700 text-white hover:bg-blue-800"
      }`}
    >
      {isListening ? <Square className="h-4 w-4 fill-current shrink-0" /> : <Mic className="h-4 w-4 shrink-0" />}
      <span>{isListening ? listeningLabel : label}</span>
    </button>
  );
}
