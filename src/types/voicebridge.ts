export type LanguageCode = "en" | "te" | "hi";

export type FeatureAreaId =
  | "dashboard"
  | "assistant"
  | "translate"
  | "documents"
  | "screen"
  | "tasks"
  | "forms"
  | "progress";

export interface HealthStatus {
  ok: boolean;
  aiConfigured: boolean;
  mode: "live" | "demo";
  model: string;
}

export interface AssistantMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  language: LanguageCode;
  timestamp: string;
  isDemo?: boolean;
  suggestedAction?: FeatureAreaId;
}

export interface TranslationResult {
  translatedText: string;
  pronunciationHint?: string;
  sourceLanguage: LanguageCode;
  targetLanguage: LanguageCode;
  isDemo: boolean;
  notice?: string;
}

export interface DocumentAnalysisResult {
  summary: string;
  answer: string;
  keyFacts: Array<{ label: string; value: string }>;
  nextAction: string;
  isDemo: boolean;
  notice?: string;
}

export interface ScreenStep {
  stepNumber: number;
  actionType: "tap" | "type" | "read" | "verify";
  targetElement: string;
  instruction: string;
}

export interface ScreenGuidanceResult {
  screenSummary: string;
  steps: ScreenStep[];
  safetyNote: string;
  isDemo: boolean;
  notice?: string;
}

export interface TaskStep {
  id: string;
  title: string;
  instruction: string;
  completed: boolean;
}

export interface GuidedTask {
  id: string;
  title: string;
  category: string;
  language: LanguageCode;
  steps: TaskStep[];
  updatedAt: string;
  isDemo?: boolean;
}

export interface FormFieldDef {
  id: string;
  label: Record<LanguageCode, string>;
  prompt: Record<LanguageCode, string>;
  placeholder: Record<LanguageCode, string>;
  type: "text" | "tel" | "date" | "select";
  options?: Array<{ value: string; label: Record<LanguageCode, string> }>;
  required: boolean;
}

export interface FormTemplate {
  id: string;
  title: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
  fields: FormFieldDef[];
}

export interface SavedFormDraft {
  id: string;
  templateId: string;
  templateTitle: string;
  language: LanguageCode;
  values: Record<string, string>;
  status: "draft" | "confirmed";
  updatedAt: string;
  confirmedAt?: string;
}

export interface SavedTranslationItem {
  id: string;
  sourceLanguage: LanguageCode;
  targetLanguage: LanguageCode;
  sourceText: string;
  translatedText: string;
  createdAt: string;
}

export interface SavedDocumentSession {
  id: string;
  fileName: string;
  question: string;
  answer: string;
  language: LanguageCode;
  createdAt: string;
}
