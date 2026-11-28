import { ArrowLeftRight, Check, Copy, Volume2, VolumeX } from "lucide-react";
import { useState } from "react";
import type { UIStrings } from "../i18n/translations";
import type { LanguageCode, SavedTranslationItem, TranslationResult } from "../types/voicebridge";
import { MicButton } from "./MicButton";

interface TranslateViewProps {
  language: LanguageCode;
  strings: UIStrings;
  isListening: boolean;
  isSpeaking: boolean;
  onStartMic: (onTranscript: (text: string) => void, overrideLang?: LanguageCode) => void;
  onSpeak: (text: string, overrideLang?: LanguageCode) => void;
  onStopSpeaking: () => void;
  onSaveTranslation: (item: SavedTranslationItem) => void;
}

const LANG_OPTIONS: LanguageCode[] = ["en", "te", "hi"];

export function TranslateView({
  language,
  strings,
  isListening,
  isSpeaking,
  onStartMic,
  onSpeak,
  onStopSpeaking,
  onSaveTranslation,
}: TranslateViewProps) {
  const [sourceLang, setSourceLang] = useState<LanguageCode>(language);
  const [targetLang, setTargetLang] = useState<LanguageCode>(language === "te" ? "en" : "te");
  const [sourceText, setSourceText] = useState("");
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSwap = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    if (result?.translatedText) {
      setSourceText(result.translatedText);
      setResult(null);
    }
  };

  const handleTranslate = async (textOverride?: string) => {
    const text = (textOverride ?? sourceText).trim();
    if (!text) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          sourceLanguage: sourceLang,
          targetLanguage: targetLang,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Translation failed.");
      }

      setResult(data);
      onSaveTranslation({
        id: `tr-${Date.now()}`,
        sourceLanguage: sourceLang,
        targetLanguage: targetLang,
        sourceText: text,
        translatedText: data.translatedText,
        createdAt: new Date().toISOString(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Translation failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!result?.translatedText) return;
    try {
      await navigator.clipboard.writeText(result.translatedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
      <div className="border-b border-slate-200 p-5 sm:p-6">
        <h1 className="font-display text-2xl font-bold text-slate-900">
          {strings.translate.title}
        </h1>
        <p className="text-sm text-slate-600 mt-1">{strings.translate.subtitle}</p>
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] items-end">
          <div className="space-y-1.5">
            <label htmlFor="source-lang" className="block text-sm font-semibold text-slate-700">
              {strings.translate.fromLabel}
            </label>
            <select
              id="source-lang"
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value as LanguageCode)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-medium text-slate-900 min-h-[48px] focus:border-blue-600 focus:outline-none"
            >
              {LANG_OPTIONS.map((code) => (
                <option key={code} value={code}>
                  {strings.languages[code].native} ({strings.languages[code].name})
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleSwap}
            aria-label={strings.translate.swap}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 min-h-[48px] whitespace-nowrap"
          >
            <ArrowLeftRight className="h-4 w-4" />
            <span className="sm:hidden">{strings.translate.swap}</span>
          </button>

          <div className="space-y-1.5">
            <label htmlFor="target-lang" className="block text-sm font-semibold text-slate-700">
              {strings.translate.toLabel}
            </label>
            <select
              id="target-lang"
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value as LanguageCode)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-medium text-slate-900 min-h-[48px] focus:border-blue-600 focus:outline-none"
            >
              {LANG_OPTIONS.map((code) => (
                <option key={code} value={code}>
                  {strings.languages[code].native} ({strings.languages[code].name})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            <textarea
              rows={5}
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder={strings.translate.inputPlaceholder}
              className="w-full rounded-xl border border-slate-300 bg-white p-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
            <div className="flex flex-wrap items-center gap-3">
              <MicButton
                isListening={isListening}
                label={strings.mic.tapToSpeak}
                listeningLabel={strings.mic.stopListening}
                onClick={() =>
                  onStartMic((transcript) => {
                    setSourceText(transcript);
                    void handleTranslate(transcript);
                  }, sourceLang)
                }
              />
              <button
                type="button"
                onClick={() => void handleTranslate()}
                disabled={!sourceText.trim() || loading}
                className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50 min-h-[44px] whitespace-nowrap"
              >
                {loading ? strings.translate.translating : strings.translate.translateBtn}
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 flex flex-col justify-between min-h-[210px]">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-slate-700">
                  {strings.translate.resultLabel}
                </span>
                {result?.isDemo && (
                  <span className="text-xs font-medium text-amber-800">
                    {strings.common.demoBadgeText}
                  </span>
                )}
              </div>

              {result ? (
                <div className="space-y-2">
                  <p className="text-xl font-medium leading-relaxed text-slate-900 whitespace-pre-wrap">
                    {result.translatedText}
                  </p>
                  {result.pronunciationHint && (
                    <p className="text-sm text-slate-500">{result.pronunciationHint}</p>
                  )}
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  {strings.mic.speakOrTypeHint}
                </p>
              )}
            </div>

            {result && (
              <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    isSpeaking ? onStopSpeaking() : onSpeak(result.translatedText, targetLang)
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 min-h-[44px]"
                >
                  {isSpeaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  <span>{isSpeaking ? strings.mic.stopReading : strings.mic.readAloud}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 min-h-[44px]"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-700" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? strings.translate.copied : strings.translate.copy}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {error && (
          <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </div>
        )}

        <div className="border-t border-slate-200 pt-5 space-y-2.5">
          <p className="text-sm font-semibold text-slate-700">Quick everyday phrases</p>
          <div className="flex flex-wrap gap-2">
            {strings.translate.quickPhrases.map((phrase) => (
              <button
                key={phrase}
                type="button"
                onClick={() => {
                  setSourceText(phrase);
                  void handleTranslate(phrase);
                }}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-800 hover:border-blue-400 hover:bg-white min-h-[44px]"
              >
                {phrase}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
