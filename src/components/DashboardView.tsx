import {
  ArrowRight,
  BookmarkCheck,
  CheckSquare,
  ClipboardCheck,
  FileSearch,
  Info,
  Languages,
  MessageSquare,
  MonitorSmartphone,
  ShieldCheck,
} from "lucide-react";
import type { UIStrings } from "../i18n/translations";
import type { FeatureAreaId, HealthStatus } from "../types/voicebridge";
import { MicButton } from "./MicButton";

interface DashboardViewProps {
  strings: UIStrings;
  health: HealthStatus | null;
  totalSavedCount: number;
  isListening: boolean;
  onStartQuickVoice: () => void;
  onSelectArea: (area: FeatureAreaId) => void;
}

const FEATURE_CARDS: Array<{
  id: Exclude<FeatureAreaId, "dashboard">;
  icon: typeof MessageSquare;
  accentBg: string;
  accentText: string;
}> = [
  { id: "assistant", icon: MessageSquare, accentBg: "bg-blue-50", accentText: "text-blue-700" },
  { id: "translate", icon: Languages, accentBg: "bg-indigo-50", accentText: "text-indigo-700" },
  { id: "documents", icon: FileSearch, accentBg: "bg-emerald-50", accentText: "text-emerald-700" },
  { id: "screen", icon: MonitorSmartphone, accentBg: "bg-sky-50", accentText: "text-sky-700" },
  { id: "tasks", icon: CheckSquare, accentBg: "bg-amber-50", accentText: "text-amber-700" },
  { id: "forms", icon: ClipboardCheck, accentBg: "bg-violet-50", accentText: "text-violet-700" },
  { id: "progress", icon: BookmarkCheck, accentBg: "bg-teal-50", accentText: "text-teal-700" },
];

export function DashboardView({
  strings,
  health,
  totalSavedCount,
  isListening,
  onStartQuickVoice,
  onSelectArea,
}: DashboardViewProps) {
  const isDemo = health ? !health.aiConfigured : true;

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-medium text-slate-500">
              {strings.themeLabel} <span aria-hidden="true" className="mx-1.5">·</span> Telugu, English &amp; Hindi
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance leading-tight">
              {strings.dashboard.heroTitle}
            </h1>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600">
              {strings.dashboard.heroSubtitle}
            </p>
            <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-4">
              <MicButton
                size="lg"
                isListening={isListening}
                label={strings.mic.tapToSpeak}
                listeningLabel={strings.mic.listening}
                onClick={onStartQuickVoice}
              />
              <p className="text-sm text-slate-500 max-w-xs">
                {strings.mic.speakOrTypeHint}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div
              className={`rounded-xl border p-5 ${
                isDemo
                  ? "border-amber-200 bg-amber-50/60 text-amber-950"
                  : "border-emerald-200 bg-emerald-50/60 text-emerald-950"
              }`}
            >
              <div className="flex items-start gap-3">
                {isDemo ? (
                  <Info className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
                ) : (
                  <ShieldCheck className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1.5">
                  <h2 className="text-sm font-bold">
                    {isDemo ? strings.modeBanner.demoTitle : strings.modeBanner.liveTitle}
                  </h2>
                  <p className="text-sm leading-relaxed opacity-90">
                    {isDemo ? strings.modeBanner.demoBody : strings.modeBanner.liveBody}
                  </p>
                </div>
              </div>
            </div>

            {totalSavedCount > 0 && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {strings.dashboard.resumeBannerTitle}
                  </p>
                  <p className="text-xs text-slate-600 tabular-nums mt-0.5">
                    {totalSavedCount} saved items
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectArea("progress")}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 min-h-[44px] whitespace-nowrap shrink-0"
                >
                  <span>{strings.dashboard.resumeBannerAction}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="seven-areas-heading" className="space-y-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="seven-areas-heading" className="font-display text-2xl font-bold text-slate-900">
              {strings.dashboard.sevenAreasHeading}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">
              {strings.dashboard.sevenAreasSubheading}
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {FEATURE_CARDS.map((card) => {
            const Icon = card.icon;
            const copy = strings.features[card.id];
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectArea(card.id)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-left transition-all duration-150 hover:border-blue-300 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 min-h-[180px]"
              >
                <div className="space-y-4">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${card.accentBg} ${card.accentText}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {copy.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {copy.description}
                    </p>
                  </div>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700">
                  <span>{strings.dashboard.openArea}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
