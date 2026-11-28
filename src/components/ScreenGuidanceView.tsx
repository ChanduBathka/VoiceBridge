import { MonitorSmartphone, ShieldAlert, Upload, Volume2, VolumeX } from "lucide-react";
import { useState } from "react";
import type { UIStrings } from "../i18n/translations";
import type { LanguageCode, ScreenGuidanceResult } from "../types/voicebridge";
import { MicButton } from "./MicButton";

interface ScreenGuidanceViewProps {
  language: LanguageCode;
  strings: UIStrings;
  isListening: boolean;
  isSpeaking: boolean;
  onStartMic: (onTranscript: (text: string) => void) => void;
  onSpeak: (text: string) => void;
  onStopSpeaking: () => void;
}

export function ScreenGuidanceView({
  language,
  strings,
  isListening,
  isSpeaking,
  onStartMic,
  onSpeak,
  onStopSpeaking,
}: ScreenGuidanceViewProps) {
  const [fileName, setFileName] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState("");
  const [base64Data, setBase64Data] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [sampleId, setSampleId] = useState<string | undefined>(undefined);
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState<ScreenGuidanceResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = (file: File | undefined) => {
    if (!file) return;
    setError(null);
    setSampleId(undefined);
    setFileName(file.name);
    setMimeType(file.type || "image/png");
    setResult(null);

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      const idx = dataUrl.indexOf(",");
      setBase64Data(idx >= 0 ? dataUrl.slice(idx + 1) : dataUrl);
      setPreviewUrl(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const loadSampleScreen = () => {
    setError(null);
    setSampleId("bill-portal");
    setFileName("Sample-Payment-Portal.png");
    setMimeType("image/png");
    setBase64Data("");
    setPreviewUrl(null);
    setResult(null);
  };

  const analyzeScreen = async () => {
    if (!sampleId && !base64Data) {
      setError("Please upload a screenshot or load the sample screen.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/screen-guidance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileName: fileName || "Screenshot",
          base64Data,
          mimeType,
          question,
          language,
          sampleId,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to inspect screen.");
      }
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Screen analysis failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
      <div className="border-b border-slate-200 p-5 sm:p-6">
        <h1 className="font-display text-2xl font-bold text-slate-900">
          {strings.screen.title}
        </h1>
        <p className="text-sm text-slate-600 mt-1">{strings.screen.subtitle}</p>
      </div>

      <div className="p-5 sm:p-6 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white border border-slate-200 text-sky-700">
              <Upload className="h-6 w-6" />
            </div>
            <div>
              <label
                htmlFor="screen-upload"
                className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 min-h-[44px]"
              >
                {strings.screen.uploadLabel}
              </label>
              <input
                id="screen-upload"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => handleUpload(e.target.files?.[0])}
              />
              <p className="text-xs text-slate-500 pt-1.5">{strings.screen.uploadHint}</p>
            </div>
            <div className="pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={loadSampleScreen}
                className="text-sm font-semibold text-blue-700 hover:underline min-h-[44px]"
              >
                {strings.screen.useSampleScreen}
              </button>
            </div>
          </div>

          {previewUrl && (
            <img
              src={previewUrl}
              alt={fileName || "Uploaded screen"}
              referrerPolicy="no-referrer"
              className="max-h-64 w-full rounded-xl border border-slate-200 object-contain bg-slate-50"
            />
          )}

          {sampleId && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
              <p className="text-xs font-semibold text-slate-500">Sample Screen Preview</p>
              <div className="rounded-lg border border-slate-300 bg-white p-4 space-y-3">
                <p className="text-sm font-bold text-slate-900">Electricity Bill Portal</p>
                <div className="space-y-1">
                  <span className="block text-xs text-slate-600">Consumer Number</span>
                  <div className="rounded border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-400">
                    Enter 10-digit Consumer Number
                  </div>
                </div>
                <div className="inline-block rounded bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white">
                  Fetch Bill
                </div>
              </div>
            </div>
          )}

          <div className="space-y-3">
            <label htmlFor="screen-question" className="block text-sm font-semibold text-slate-800">
              {strings.screen.questionLabel}
            </label>
            <input
              id="screen-question"
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={strings.screen.questionPlaceholder}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none min-h-[48px]"
            />
            <div className="flex flex-wrap gap-3">
              <MicButton
                isListening={isListening}
                label={strings.mic.tapToSpeak}
                listeningLabel={strings.mic.stopListening}
                onClick={() => onStartMic((transcript) => setQuestion(transcript))}
              />
              <button
                type="button"
                onClick={() => void analyzeScreen()}
                disabled={loading || (!sampleId && !base64Data)}
                className="flex-1 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50 min-h-[44px] whitespace-nowrap"
              >
                {loading ? strings.screen.analyzing : strings.screen.analyzeBtn}
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {error && (
            <div role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              {error}
            </div>
          )}

          {result ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    {strings.screen.summaryTitle}
                  </h2>
                  {result.isDemo && (
                    <p className="text-xs font-medium text-amber-800 mt-0.5">
                      {strings.common.demoBadgeText}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    isSpeaking
                      ? onStopSpeaking()
                      : onSpeak(
                          `${result.screenSummary}. ${result.steps
                            .map((s) => `Step ${s.stepNumber}: ${s.instruction}`)
                            .join(". ")}`
                        )
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 min-h-[44px]"
                >
                  {isSpeaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  <span>{isSpeaking ? strings.mic.stopReading : strings.mic.readAloud}</span>
                </button>
              </div>

              {result.notice && (
                <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
                  {result.notice}
                </div>
              )}

              <p className="text-base text-slate-900 leading-relaxed">{result.screenSummary}</p>

              <div className="space-y-3 border-t border-slate-200 pt-4">
                <h3 className="text-sm font-semibold text-slate-700">
                  {strings.screen.stepsTitle}
                </h3>
                <ol className="space-y-3">
                  {result.steps.map((step) => (
                    <li
                      key={step.stepNumber}
                      className="rounded-xl border border-slate-200 bg-white p-4 flex items-start gap-4"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-sm font-bold text-white tabular-nums">
                        {step.stepNumber}
                      </span>
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-slate-900">
                          {step.actionType.toUpperCase()} <span aria-hidden="true">·</span> {step.targetElement}
                        </p>
                        <p className="text-sm leading-relaxed text-slate-700">{step.instruction}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-3">
                <ShieldAlert className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-amber-950">{strings.screen.safetyTitle}</p>
                  <p className="text-sm text-amber-900 mt-0.5">{result.safetyNote}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[260px] rounded-xl border border-dashed border-slate-200 bg-slate-50/50 p-8 flex flex-col items-center justify-center text-center space-y-2">
              <MonitorSmartphone className="h-8 w-8 text-slate-400" />
              <p className="text-base font-semibold text-slate-800">
                {strings.screen.uploadLabel}
              </p>
              <p className="text-sm text-slate-500 max-w-md">{strings.screen.subtitle}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
