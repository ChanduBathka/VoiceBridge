import {
  ClipboardCheck,
  FileText,
  Home,
  Languages,
  MessageSquare,
  Mic,
} from "lucide-react";
import type { UIStrings } from "../i18n/translations";
import type { FeatureAreaId } from "../types/voicebridge";

interface HeaderNavProps {
  activeArea: FeatureAreaId;
  onSelectArea: (area: FeatureAreaId) => void;
  onQuickSpeak: () => void;
  strings: UIStrings;
}

export function HeaderNav({
  activeArea,
  onSelectArea,
  onQuickSpeak,
  strings,
}: HeaderNavProps) {
  const navItems: Array<{ id: FeatureAreaId; label: string; icon: typeof Home }> = [
    { id: "dashboard", label: strings.nav.dashboard, icon: Home },
    { id: "assistant", label: strings.nav.assistant, icon: MessageSquare },
    { id: "translate", label: strings.nav.translate, icon: Languages },
    { id: "documents", label: strings.nav.documents, icon: FileText },
    { id: "forms", label: strings.nav.forms, icon: ClipboardCheck },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 md:h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onSelectArea("dashboard")}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            {strings.brandName}
          </button>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = activeArea === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectArea(item.id)}
                  className={`py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    isActive
                      ? "border-blue-700 text-blue-700"
                      : "border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onQuickSpeak}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <Mic className="h-4 w-4 shrink-0" />
              <span>{strings.nav.speakNow}</span>
            </button>
          </div>
        </div>
      </header>

      <nav
        aria-label="Mobile Navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden"
      >
        <div className="grid grid-cols-5 h-14 items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeArea === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectArea(item.id)}
                className={`flex flex-col items-center justify-center h-full min-h-[44px] px-1 transition-colors ${
                  isActive ? "text-blue-700 font-semibold" : "text-slate-600"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className="mt-0.5 text-[11px] leading-none truncate max-w-full">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
