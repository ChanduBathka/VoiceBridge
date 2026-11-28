import { CheckCircle2, Save, ShieldCheck, Volume2 } from "lucide-react";
import { useEffect, useState } from "react";
import { FORM_TEMPLATES } from "../data/presets";
import type { UIStrings } from "../i18n/translations";
import type { LanguageCode, SavedFormDraft } from "../types/voicebridge";
import { MicButton } from "./MicButton";

interface SmartFormViewProps {
  language: LanguageCode;
  strings: UIStrings;
  activeDraft: SavedFormDraft | null;
  onSaveDraft: (draft: SavedFormDraft) => void;
  isListening: boolean;
  onStartMic: (onTranscript: (text: string) => void) => void;
  onSpeak: (text: string) => void;
}

export function SmartFormView({
  language,
  strings,
  activeDraft,
  onSaveDraft,
  isListening,
  onStartMic,
  onSpeak,
}: SmartFormViewProps) {
  const [templateId, setTemplateId] = useState<string>(
    activeDraft?.templateId || FORM_TEMPLATES[0].id
  );
  const [draftId, setDraftId] = useState<string>(
    activeDraft?.id || `form-${Date.now()}`
  );
  const [values, setValues] = useState<Record<string, string>>(
    activeDraft?.values || {}
  );
  const [activeFieldIdx, setActiveFieldIdx] = useState(0);
  const [voiceInput, setVoiceInput] = useState("");
  const [extracting, setExtracting] = useState(false);
  const [confirmedChecked, setConfirmedChecked] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    if (activeDraft) {
      setTemplateId(activeDraft.templateId);
      setDraftId(activeDraft.id);
      setValues(activeDraft.values);
      setConfirmedChecked(activeDraft.status === "confirmed");
      setFeedback(null);
    }
  }, [activeDraft]);

  const template = FORM_TEMPLATES.find((t) => t.id === templateId) || FORM_TEMPLATES[0];
  const currentField = template.fields[activeFieldIdx] || template.fields[0];

  const handleSelectTemplate = (newId: string) => {
    setTemplateId(newId);
    setDraftId(`form-${Date.now()}`);
    setValues({});
    setActiveFieldIdx(0);
    setConfirmedChecked(false);
    setFeedback(null);
  };

  const applyVoiceText = async (textOverride?: string) => {
    const spokenText = (textOverride ?? voiceInput).trim();
    if (!spokenText || extracting) return;

    setExtracting(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/forms/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          spokenText,
          language,
          activeFieldId: currentField.id,
          fields: template.fields.map((f) => ({
            id: f.id,
            label: f.label[language],
            options: f.options?.map((o) => o.value),
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not process form input.");
      }

      const nextValues = { ...values, ...(data.extracted || {}) };
      if (!Object.keys(data.extracted || {}).length) {
        nextValues[currentField.id] = spokenText;
      }
      setValues(nextValues);
      setVoiceInput("");

      if (activeFieldIdx < template.fields.length - 1) {
        setActiveFieldIdx((i) => i + 1);
      }
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to apply voice answer.",
      });
    } finally {
      setExtracting(false);
    }
  };

  const handleSaveDraft = () => {
    const draft: SavedFormDraft = {
      id: draftId,
      templateId: template.id,
      templateTitle: template.title[language],
      language,
      values,
      status: "draft",
      updatedAt: new Date().toISOString(),
    };
    onSaveDraft(draft);
    setFeedback({ type: "success", text: strings.forms.draftSavedSuccess });
  };

  const handleConfirmForm = () => {
    const missingRequired = template.fields.some(
      (f) => f.required && !(values[f.id] || "").trim()
    );
    if (missingRequired || !confirmedChecked) {
      setFeedback({ type: "error", text: strings.forms.requiredWarning });
      return;
    }

    const confirmedRecord: SavedFormDraft = {
      id: draftId,
      templateId: template.id,
      templateTitle: template.title[language],
      language,
      values,
      status: "confirmed",
      updatedAt: new Date().toISOString(),
      confirmedAt: new Date().toISOString(),
    };
    onSaveDraft(confirmedRecord);
    setFeedback({ type: "success", text: strings.forms.confirmedSuccess });
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
      <div className="border-b border-slate-200 p-5 sm:p-6">
        <h1 className="font-display text-2xl font-bold text-slate-900">
          {strings.forms.title}
        </h1>
        <p className="text-sm text-slate-600 mt-1">{strings.forms.subtitle}</p>
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold text-slate-700">
            {strings.forms.chooseTemplate}:
          </span>
          <div className="flex flex-wrap gap-2">
            {FORM_TEMPLATES.map((tpl) => {
              const selected = tpl.id === template.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => handleSelectTemplate(tpl.id)}
                  className={`rounded-xl border px-4 py-2.5 text-sm font-semibold min-h-[44px] transition-colors ${
                    selected
                      ? "border-blue-600 bg-blue-50 text-blue-800"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-white"
                  }`}
                >
                  {tpl.title[language]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-blue-700 tabular-nums">
                    Field {activeFieldIdx + 1} / {template.fields.length}
                  </p>
                  <h2 className="font-display text-lg font-bold text-slate-900 mt-0.5">
                    {currentField.label[language]}
                  </h2>
                  <p className="text-sm text-slate-700 mt-1">
                    {currentField.prompt[language]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSpeak(currentField.prompt[language])}
                  aria-label={strings.mic.readAloud}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-blue-700"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>

              <input
                type="text"
                value={voiceInput}
                onChange={(e) => setVoiceInput(e.target.value)}
                placeholder={strings.forms.voiceInputPlaceholder}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none min-h-[48px]"
              />

              <div className="flex flex-wrap gap-2.5">
                <MicButton
                  isListening={isListening}
                  label={strings.forms.speakAnswerBtn}
                  listeningLabel={strings.mic.stopListening}
                  onClick={() =>
                    onStartMic((transcript) => {
                      setVoiceInput(transcript);
                      void applyVoiceText(transcript);
                    })
                  }
                />
                <button
                  type="button"
                  onClick={() => void applyVoiceText()}
                  disabled={!voiceInput.trim() || extracting}
                  className="flex-1 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50 min-h-[44px] whitespace-nowrap"
                >
                  {extracting ? strings.common.loading : strings.forms.applyTextBtn}
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 flex items-start gap-3 text-sm text-emerald-950">
              <ShieldCheck className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
              <p>{strings.forms.neverAutoSubmitNote}</p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {strings.forms.reviewTitle}
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  {strings.forms.reviewSubtitle}
                </p>
              </div>

              <div className="space-y-4">
                {template.fields.map((field, idx) => {
                  const isCurrent = idx === activeFieldIdx;
                  return (
                    <div
                      key={field.id}
                      onClick={() => setActiveFieldIdx(idx)}
                      className={`rounded-xl border p-3.5 transition-colors ${
                        isCurrent ? "border-blue-500 bg-blue-50/30" : "border-slate-200 bg-white"
                      }`}
                    >
                      <label
                        htmlFor={`field-${field.id}`}
                        className="flex items-center justify-between text-sm font-semibold text-slate-800 mb-1.5"
                      >
                        <span>
                          {field.label[language]}
                          {field.required && <span className="text-red-600 ml-1">*</span>}
                        </span>
                      </label>

                      {field.type === "select" && field.options ? (
                        <select
                          id={`field-${field.id}`}
                          value={values[field.id] || ""}
                          onChange={(e) =>
                            setValues((prev) => ({ ...prev, [field.id]: e.target.value }))
                          }
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 min-h-[44px]"
                        >
                          <option value="">{field.placeholder[language]}</option>
                          {field.options.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label[language]}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          id={`field-${field.id}`}
                          type={field.type}
                          value={values[field.id] || ""}
                          onChange={(e) =>
                            setValues((prev) => ({ ...prev, [field.id]: e.target.value }))
                          }
                          placeholder={field.placeholder[language]}
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 min-h-[44px]"
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={confirmedChecked}
                  onChange={(e) => setConfirmedChecked(e.target.checked)}
                  className="mt-1 h-5 w-5 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                />
                <span className="text-sm font-medium text-slate-800 leading-relaxed">
                  {strings.forms.confirmCheckbox}
                </span>
              </label>

              {feedback && (
                <div
                  role={feedback.type === "error" ? "alert" : "status"}
                  className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                    feedback.type === "error"
                      ? "border-red-200 bg-red-50 text-red-800"
                      : "border-emerald-200 bg-emerald-50 text-emerald-900"
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 min-h-[48px]"
                >
                  <Save className="h-4 w-4" />
                  <span>{strings.forms.saveDraftBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleConfirmForm}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 min-h-[48px]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{strings.forms.confirmSubmitBtn}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
