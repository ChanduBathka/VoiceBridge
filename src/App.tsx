import { useEffect, useState } from "react";
import { AssistantView } from "./components/AssistantView";
import { DashboardView } from "./components/DashboardView";
import { DocumentReaderView } from "./components/DocumentReaderView";
import { HeaderNav } from "./components/HeaderNav";
import { SavedProgressView } from "./components/SavedProgressView";
import { ScreenGuidanceView } from "./components/ScreenGuidanceView";
import { SmartFormView } from "./components/SmartFormView";
import { TaskAssistantView } from "./components/TaskAssistantView";
import { TranslateView } from "./components/TranslateView";
import { WorkspaceToolbar } from "./components/WorkspaceToolbar";
import { useSavedProgress } from "./hooks/useSavedProgress";
import { useSpeech } from "./hooks/useSpeech";
import { UI_STRINGS } from "./i18n/translations";
import type {
  AssistantMessage,
  FeatureAreaId,
  HealthStatus,
  LanguageCode,
  SavedFormDraft,
} from "./types/voicebridge";

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem("voicebridge.language");
    if (saved === "te" || saved === "hi" || saved === "en") return saved;
    return "en";
  });

  const [activeArea, setActiveArea] = useState<FeatureAreaId>("dashboard");
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [pendingVoiceQuery, setPendingVoiceQuery] = useState<string | null>(null);
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);
  const [resumedDraft, setResumedDraft] = useState<SavedFormDraft | null>(null);

  const strings = UI_STRINGS[language];
  const speech = useSpeech(language);
  const saved = useSavedProgress();

  useEffect(() => {
    localStorage.setItem("voicebridge.language", language);
  }, [language]);

  useEffect(() => {
    let active = true;
    fetch("/api/health")
      .then((res) => res.json())
      .then((data: HealthStatus) => {
        if (active) setHealth(data);
      })
      .catch(() => {
        if (active) {
          setHealth({
            ok: false,
            aiConfigured: false,
            mode: "demo",
            model: "gemini-4-hydrogen",
          });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const handleQuickVoiceFromHeroOrHeader = () => {
    speech.clearSpeechError();
    if (!speech.isRecognitionSupported) {
      setActiveArea("assistant");
      return;
    }

    speech.startListening((transcript) => {
      setPendingVoiceQuery(transcript);
      setActiveArea("assistant");
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 pb-16 md:pb-0">
      <HeaderNav
        activeArea={activeArea}
        onSelectArea={setActiveArea}
        onQuickSpeak={handleQuickVoiceFromHeroOrHeader}
        strings={strings}
      />

      <WorkspaceToolbar
        language={language}
        onChangeLanguage={setLanguage}
        activeArea={activeArea}
        onBackToDashboard={() => setActiveArea("dashboard")}
        health={health}
        strings={strings}
      />

      {speech.speechError && (
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
          <div
            role="alert"
            className="flex items-center justify-between gap-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950"
          >
            <span>
              {speech.speechError === "permissionDenied"
                ? strings.mic.permissionDenied
                : strings.mic.unsupported}
            </span>
            <button
              type="button"
              onClick={speech.clearSpeechError}
              className="text-xs font-semibold underline shrink-0"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {activeArea === "dashboard" && (
          <DashboardView
            strings={strings}
            health={health}
            totalSavedCount={saved.totalSavedCount}
            isListening={speech.isListening}
            onStartQuickVoice={handleQuickVoiceFromHeroOrHeader}
            onSelectArea={setActiveArea}
          />
        )}

        {activeArea === "assistant" && (
          <AssistantView
            language={language}
            strings={strings}
            messages={messages}
            onAddMessages={(u, a) => setMessages((prev) => [...prev, u, a])}
            onClearMessages={() => setMessages([])}
            onNavigateArea={setActiveArea}
            isListening={speech.isListening}
            isSpeaking={speech.isSpeaking}
            onStartMic={(cb) => speech.startListening(cb)}
            onSpeak={(txt) => speech.speak(txt)}
            onStopSpeaking={speech.stopSpeaking}
            pendingVoiceQuery={pendingVoiceQuery}
            onConsumePendingVoiceQuery={() => setPendingVoiceQuery(null)}
          />
        )}

        {activeArea === "translate" && (
          <TranslateView
            language={language}
            strings={strings}
            isListening={speech.isListening}
            isSpeaking={speech.isSpeaking}
            onStartMic={(cb, overrideLang) => speech.startListening(cb, overrideLang)}
            onSpeak={(txt, overrideLang) => speech.speak(txt, overrideLang)}
            onStopSpeaking={speech.stopSpeaking}
            onSaveTranslation={saved.addTranslation}
          />
        )}

        {activeArea === "documents" && (
          <DocumentReaderView
            language={language}
            strings={strings}
            isListening={speech.isListening}
            isSpeaking={speech.isSpeaking}
            onStartMic={(cb) => speech.startListening(cb)}
            onSpeak={(txt) => speech.speak(txt)}
            onStopSpeaking={speech.stopSpeaking}
            onSaveDocumentSession={saved.addDocumentSession}
          />
        )}

        {activeArea === "screen" && (
          <ScreenGuidanceView
            language={language}
            strings={strings}
            isListening={speech.isListening}
            isSpeaking={speech.isSpeaking}
            onStartMic={(cb) => speech.startListening(cb)}
            onSpeak={(txt) => speech.speak(txt)}
            onStopSpeaking={speech.stopSpeaking}
          />
        )}

        {activeArea === "tasks" && (
          <TaskAssistantView
            language={language}
            strings={strings}
            savedTasks={saved.savedTasks}
            activeTaskId={activeTaskId}
            onSelectActiveTaskId={setActiveTaskId}
            onUpsertTask={saved.upsertTask}
            isListening={speech.isListening}
            onStartMic={(cb) => speech.startListening(cb)}
            onSpeak={(txt) => speech.speak(txt)}
          />
        )}

        {activeArea === "forms" && (
          <SmartFormView
            language={language}
            strings={strings}
            activeDraft={resumedDraft}
            onSaveDraft={saved.upsertFormDraft}
            isListening={speech.isListening}
            onStartMic={(cb) => speech.startListening(cb)}
            onSpeak={(txt) => speech.speak(txt)}
          />
        )}

        {activeArea === "progress" && (
          <SavedProgressView
            strings={strings}
            savedTasks={saved.savedTasks}
            savedForms={saved.savedForms}
            savedTranslations={saved.savedTranslations}
            savedDocuments={saved.savedDocuments}
            onResumeTask={(id) => {
              setActiveTaskId(id);
              setActiveArea("tasks");
            }}
            onRemoveTask={saved.removeTask}
            onResumeForm={(draft) => {
              setResumedDraft(draft);
              setActiveArea("forms");
            }}
            onRemoveForm={saved.removeFormDraft}
            onRemoveTranslation={saved.removeTranslation}
            onRemoveDocument={saved.removeDocumentSession}
            onClearAll={saved.clearAllProgress}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            {strings.brandName} · {strings.tagline}
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveArea("tasks")}
              className="hover:text-slate-900"
            >
              {strings.features.tasks.shortTitle}
            </button>
            <button
              type="button"
              onClick={() => setActiveArea("screen")}
              className="hover:text-slate-900"
            >
              {strings.features.screen.shortTitle}
            </button>
            <button
              type="button"
              onClick={() => setActiveArea("progress")}
              className="hover:text-slate-900"
            >
              {strings.features.progress.shortTitle}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
