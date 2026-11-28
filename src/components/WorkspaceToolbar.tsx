import { ArrowLeft, Globe, Info, ShieldCheck } from "lucide-react";
import type { UIStrings } from "../i18n/translations";
import type { FeatureAreaId, HealthStatus, LanguageCode } from "../types/voicebridge";

interface WorkspaceToolbarProps {
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
  activeArea: FeatureAreaId;
  onBackToDashboard: () => void;
  health: HealthStatus | null;
  strings: UIStrings;
}

const LANGUAGES: LanguageCode[] = ["en", "te", "hi"];

export function WorkspaceToolbar({
  language,
  onChangeLanguage,
  activeArea,
  onBackToDashboard,
  health,
  strings,
}: WorkspaceToolbarProps) {
  const isDemo = health ? !health.aiConfigured : true;

  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          {activeArea !== "dashboard" ? (
            <button
              type="button"
              onClick={onBackToDashboard}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 min-h-[44px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span>{strings.common.backToDashboard}</span>
            </button>
          ) : (
            <p className="text-sm font-medium text-slate-600">
              {strings.tagline} <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>{" "}
              <span className="text-slate-800">{strings.themeLabel}</span>
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
            {isDemo ? (
              <span className="inline-flex items-center gap-1.5 text-amber-800">
                <Info className="h-4 w-4 text-amber-700 shrink-0" />
                <span>{strings.common.demoBadgeText}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-emerald-800">
                <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0" />
                <span>{strings.common.liveBadgeText}</span>
              </span>
            )}
          </div>

          <div
            role="group"
            aria-label="Language Selector"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1"
          >
            <Globe className="ml-2 mr-1 h-4 w-4 text-slate-500 shrink-0 hidden sm:block" />
            {LANGUAGES.map((code) => {
              const selected = language === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLanguage(code)}
                  aria-pressed={selected}
                  className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors min-h-[40px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    selected
                      ? "bg-white text-blue-700 shadow-sm"
                      : "text-slate-700 hover:text-slate-900"
                  }`}
                >
                  {strings.languages[code].native}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
