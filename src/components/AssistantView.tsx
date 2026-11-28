import { ArrowRight, RotateCcw, Send, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { UIStrings } from "../i18n/translations";
import type { AssistantMessage, FeatureAreaId, LanguageCode } from "../types/voicebridge";
import { MicButton } from "./MicButton";

interface AssistantViewProps {
  language: LanguageCode;
  strings: UIStrings;
  messages: AssistantMessage[];
  onAddMessages: (userMsg: AssistantMessage, botMsg: AssistantMessage) => void;
  onClearMessages: () => void;
  onNavigateArea: (area: FeatureAreaId) => void;
  isListening: boolean;
  isSpeaking: boolean;
  onStartMic: (onTranscript: (text: string) => void) => void;
  onSpeak: (text: string) => void;
  onStopSpeaking: () => void;
  pendingVoiceQuery: string | null;
  onConsumePendingVoiceQuery: () => void;
}

export function AssistantView({
  language,
  strings,
  messages,
  onAddMessages,
  onClearMessages,
  onNavigateArea,
  isListening,
  isSpeaking,
  onStartMic,
  onSpeak,
  onStopSpeaking,
  pendingVoiceQuery,
  onConsumePendingVoiceQuery,
}: AssistantViewProps) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [demoNotice, setDemoNotice] = useState<string | null>(null);
  const listEndRef = useRef<HTMLDivElement | null>(null);

  const sendQuery = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setError(null);
    setLoading(true);

    const userMsg: AssistantMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
      language,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: trimmed,
          language,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to get an answer.");
      }

      if (data.isDemo && data.notice) {
        setDemoNotice(data.notice);
      } else {
        setDemoNotice(null);
      }

      const botMsg: AssistantMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: data.reply,
        language,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        isDemo: Boolean(data.isDemo),
        suggestedAction: data.suggestedAction,
      };

      onAddMessages(userMsg, botMsg);
      setInput("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (pendingVoiceQuery) {
      onConsumePendingVoiceQuery();
      void sendQuery(pendingVoiceQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingVoiceQuery]);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, loading]);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
      <div className="border-b border-slate-200 p-5 sm:p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {strings.assistant.title}
          </h1>
          <p className="text-sm text-slate-600 mt-1">{strings.assistant.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onClearMessages}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 min-h-[44px] self-start sm:self-auto whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-4 w-4" />
          <span>{strings.assistant.clearChat}</span>
        </button>
      </div>

      {demoNotice && (
        <div className="border-b border-amber-200 bg-amber-50 px-5 py-3 text-sm text-amber-900">
          {demoNotice}
        </div>
      )}

      <div className="p-5 sm:p-6 space-y-6">
        <div className="min-h-[280px] max-h-[460px] overflow-y-auto space-y-4 pr-1">
          {messages.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center space-y-4">
              <p className="text-sm font-medium text-slate-700">
                {strings.assistant.samplePromptsTitle}
              </p>
              <div className="flex flex-wrap justify-center gap-2.5">
                {strings.assistant.samples.map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => void sendQuery(sample)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:border-blue-400 hover:text-blue-700 transition-colors min-h-[44px]"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-2xl rounded-2xl px-5 py-3.5 text-base leading-relaxed ${
                    msg.role === "user"
                      ? "bg-blue-700 text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                  {msg.role === "assistant" && (
                    <div className="mt-3 flex flex-wrap items-center gap-3 pt-2 border-t border-slate-200/80">
                      <button
                        type="button"
                        onClick={() => (isSpeaking ? onStopSpeaking() : onSpeak(msg.text))}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 min-h-[36px]"
                      >
                        {isSpeaking ? (
                          <>
                            <VolumeX className="h-4 w-4" />
                            <span>{strings.mic.stopReading}</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-4 w-4" />
                            <span>{strings.mic.readAloud}</span>
                          </>
                        )}
                      </button>

                      {msg.suggestedAction && (
                        <button
                          type="button"
                          onClick={() => onNavigateArea(msg.suggestedAction!)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-800 hover:text-blue-700 min-h-[36px]"
                        >
                          <span>{strings.assistant.openSuggestedTool}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}

                      {msg.isDemo && (
                        <span className="text-xs text-slate-500">
                          {strings.common.demoBadgeText}
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <span className="mt-1 text-xs text-slate-400 tabular-nums px-1">
                  {msg.timestamp}
                </span>
              </div>
            ))
          )}

          {loading && (
            <div className="flex items-start">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm text-slate-600">
                {strings.common.loading}
              </div>
            </div>
          )}
          <div ref={listEndRef} />
        </div>

        {error && (
          <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendQuery(input);
          }}
          className="border-t border-slate-200 pt-5 space-y-3"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <MicButton
              isListening={isListening}
              label={strings.mic.tapToSpeak}
              listeningLabel={strings.mic.stopListening}
              onClick={() =>
                onStartMic((transcript) => {
                  setInput(transcript);
                  void sendQuery(transcript);
                })
              }
            />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={strings.assistant.placeholder}
              className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none min-h-[48px]"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50 min-h-[48px] whitespace-nowrap shrink-0"
            >
              <Send className="h-4 w-4" />
              <span>{strings.assistant.send}</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
