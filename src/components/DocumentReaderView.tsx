import { FileText, ShieldCheck, Upload, Volume2, VolumeX } from "lucide-react";
import { useState } from "react";
import type { UIStrings } from "../i18n/translations";
import type {
  DocumentAnalysisResult,
  LanguageCode,
  SavedDocumentSession,
} from "../types/voicebridge";
import { MicButton } from "./MicButton";

interface DocumentReaderViewProps {
  language: LanguageCode;
  strings: UIStrings;
  isListening: boolean;
  isSpeaking: boolean;
  onStartMic: (onTranscript: (text: string) => void) => void;
  onSpeak: (text: string) => void;
  onStopSpeaking: () => void;
  onSaveDocumentSession: (session: SavedDocumentSession) => void;
}

export function DocumentReaderView({
  language,
  strings,
  isListening,
  isSpeaking,
  onStartMic,
  onSpeak,
  onStopSpeaking,
  onSaveDocumentSession,
}: DocumentReaderViewProps) {
  const [fileName, setFileName] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>("");
  const [base64Data, setBase64Data] = useState<string>("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [sampleId, setSampleId] = useState<string | undefined>(undefined);
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState<DocumentAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (file: File | undefined) => {
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      setError("File size must be under 15 MB.");
      return;
    }

    setError(null);
    setSampleId(undefined);
    setFileName(file.name);
    setMimeType(file.type || "application/octet-stream");
    setResult(null);

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      const commaIdx = dataUrl.indexOf(",");
      setBase64Data(commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl);
      if (file.type.startsWith("image/")) {
        setPreviewUrl(dataUrl);
      } else {
        setPreviewUrl(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const loadSampleBill = () => {
    setError(null);
    setSampleId("electricity-bill");
    setFileName("Sample-Electricity-Bill.pdf");
    setMimeType("application/pdf");
    setBase64Data("");
    setPreviewUrl(null);
    setResult(null);
    if (!question.trim()) {
      setQuestion(
        language === "te"
          ? "నేను ఎంత బిల్లు కట్టాలి మరియు చివరి తేదీ ఏది?"
          : language === "hi"
          ? "मुझे कितना बिल भरना है और अंतिम तारीख क्या है?"
          : "How much do I need to pay and by what date?"
      );
    }
  };

  const analyzeDocument = async () => {
    if (!sampleId && !base64Data) {
      setError("Please upload a PDF or image, or load the Sample Electricity Bill.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/document-reader", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileName: fileName || "Document",
          base64Data,
          mimeType,
          question,
          language,
          sampleId,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to read document.");
      }
      setResult(data);
      onSaveDocumentSession({
        id: `doc-${Date.now()}`,
        fileName: fileName || "Sample Document",
        question: question || "Document Summary",
        answer: data.answer || data.summary,
        language,
        createdAt: new Date().toISOString(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not analyze document.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
      <div className="border-b border-slate-200 p-5 sm:p-6">
        <h1 className="font-display text-2xl font-bold text-slate-900">
          {strings.documents.title}
        </h1>
        <p className="text-sm text-slate-600 mt-1">{strings.documents.subtitle}</p>
      </div>

      <div className="p-5 sm:p-6 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white border border-slate-200 text-blue-700">
              <Upload className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <label
                htmlFor="doc-upload"
                className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 min-h-[44px]"
              >
                {strings.documents.uploadLabel}
              </label>
              <input
                id="doc-upload"
                type="file"
                accept="application/pdf,image/*"
                className="sr-only"
                onChange={(e) => handleFileChange(e.target.files?.[0])}
              />
              <p className="text-xs text-slate-500 pt-1">{strings.documents.uploadHint}</p>
            </div>

            <div className="pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={loadSampleBill}
                className="text-sm font-semibold text-blue-700 hover:underline min-h-[44px]"
              >
                {strings.documents.useSampleBill}
              </button>
            </div>
          </div>

          {fileName && (
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-blue-700 shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">{fileName}</p>
                  <p className="text-xs text-slate-500">
                    {sampleId ? strings.documents.sampleLoaded : mimeType}
                  </p>
                </div>
              </div>

              {previewUrl && (
                <img
                  src={previewUrl}
                  alt={fileName}
                  referrerPolicy="no-referrer"
                  className="max-h-52 w-full rounded-lg border border-slate-200 object-contain bg-slate-50"
                />
              )}

              {sampleId && (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700 space-y-1.5 font-mono">
                  <p className="font-bold text-slate-900">STATE ELECTRICITY BOARD · BILL</p>
                  <p>Consumer No: 1045289012</p>
                  <p>Amount Due: ₹1,240</p>
                  <p>Due Date: 15th Next Month</p>
                  <p>Late Fee After Due Date: ₹50</p>
                </div>
              )}
            </div>
          )}

          <div className="space-y-3">
            <label htmlFor="doc-question" className="block text-sm font-semibold text-slate-800">
              {strings.documents.questionLabel}
            </label>
            <textarea
              id="doc-question"
              rows={3}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={strings.documents.questionPlaceholder}
              className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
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
                onClick={() => void analyzeDocument()}
                disabled={loading || (!sampleId && !base64Data)}
                className="flex-1 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50 min-h-[44px] whitespace-nowrap"
              >
                {loading ? strings.documents.analyzing : strings.documents.analyzeBtn}
              </button>
            </div>
          </div>

          <p className="flex items-start gap-2 text-xs text-slate-500 leading-relaxed">
            <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
            <span>{strings.documents.groundingNote}</span>
          </p>
        </div>

        <div className="lg:col-span-7 space-y-5">
          {error && (
            <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              {error}
            </div>
          )}

          {result ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    {strings.documents.answerTitle}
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
                      : onSpeak(`${result.summary}. ${result.answer}. ${result.nextAction}`)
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

              <p className="text-base leading-relaxed text-slate-900">{result.answer}</p>

              <div className="border-t border-slate-200 pt-4 space-y-1.5">
                <h3 className="text-sm font-semibold text-slate-700">
                  {strings.documents.summaryTitle}
                </h3>
                <p className="text-sm leading-relaxed text-slate-700">{result.summary}</p>
              </div>

              {result.keyFacts.length > 0 && (
                <div className="border-t border-slate-200 pt-4 space-y-2.5">
                  <h3 className="text-sm font-semibold text-slate-700">
                    {strings.documents.keyFactsTitle}
                  </h3>
                  <dl className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
                    {result.keyFacts.map((fact, idx) => (
                      <div key={idx} className="grid grid-cols-2 gap-4 px-4 py-2.5 text-sm">
                        <dt className="font-medium text-slate-600">{fact.label}</dt>
                        <dd className="text-right font-semibold text-slate-900 tabular-nums">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              <div className="border-t border-slate-200 pt-4 space-y-1">
                <h3 className="text-sm font-semibold text-slate-700">
                  {strings.documents.nextActionTitle}
                </h3>
                <p className="text-sm text-slate-800">{result.nextAction}</p>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[260px] rounded-xl border border-dashed border-slate-200 bg-slate-50/50 p-8 flex flex-col items-center justify-center text-center space-y-2">
              <FileText className="h-8 w-8 text-slate-400" />
              <p className="text-base font-semibold text-slate-800">
                {strings.documents.uploadLabel}
              </p>
              <p className="text-sm text-slate-500 max-w-md">
                {strings.documents.subtitle}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
