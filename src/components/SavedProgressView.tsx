import { ArrowRight, Bookmark, CheckCircle2, Trash2 } from "lucide-react";
import type { UIStrings } from "../i18n/translations";
import type {
  GuidedTask,
  SavedDocumentSession,
  SavedFormDraft,
  SavedTranslationItem,
} from "../types/voicebridge";

interface SavedProgressViewProps {
  strings: UIStrings;
  savedTasks: GuidedTask[];
  savedForms: SavedFormDraft[];
  savedTranslations: SavedTranslationItem[];
  savedDocuments: SavedDocumentSession[];
  onResumeTask: (taskId: string) => void;
  onRemoveTask: (taskId: string) => void;
  onResumeForm: (draft: SavedFormDraft) => void;
  onRemoveForm: (formId: string) => void;
  onRemoveTranslation: (id: string) => void;
  onRemoveDocument: (id: string) => void;
  onClearAll: () => void;
}

export function SavedProgressView({
  strings,
  savedTasks,
  savedForms,
  savedTranslations,
  savedDocuments,
  onResumeTask,
  onRemoveTask,
  onResumeForm,
  onRemoveForm,
  onRemoveTranslation,
  onRemoveDocument,
  onClearAll,
}: SavedProgressViewProps) {
  const isEmpty =
    !savedTasks.length &&
    !savedForms.length &&
    !savedTranslations.length &&
    !savedDocuments.length;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
      <div className="border-b border-slate-200 p-5 sm:p-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {strings.progress.title}
          </h1>
          <p className="text-sm text-slate-600 mt-1">{strings.progress.subtitle}</p>
        </div>

        {!isEmpty && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-sm font-semibold text-red-800 hover:bg-red-100 min-h-[44px] self-start sm:self-auto whitespace-nowrap"
          >
            <Trash2 className="h-4 w-4" />
            <span>{strings.progress.clearAllBtn}</span>
          </button>
        )}
      </div>

      <div className="p-5 sm:p-6">
        {isEmpty ? (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-10 text-center space-y-2">
            <Bookmark className="h-8 w-8 text-slate-400 mx-auto" />
            <h2 className="text-base font-bold text-slate-900">{strings.progress.emptyTitle}</h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              {strings.progress.emptyBody}
            </p>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {strings.progress.savedTasksTitle}
              </h2>
              {savedTasks.length === 0 ? (
                <p className="text-sm text-slate-500">No saved checklists yet.</p>
              ) : (
                <ul className="space-y-3">
                  {savedTasks.map((task) => {
                    const done = task.steps.filter((s) => s.completed).length;
                    return (
                      <li
                        key={task.id}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex items-center justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-900 truncate">{task.title}</p>
                          <p className="text-xs text-slate-600 tabular-nums mt-0.5">
                            {done} / {task.steps.length} {strings.tasks.stepsCompleted}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => onResumeTask(task.id)}
                            className="inline-flex items-center gap-1 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800 min-h-[40px]"
                          >
                            <span>{strings.progress.continueBtn}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveTask(task.id)}
                            aria-label={strings.progress.deleteBtn}
                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}

              <h2 className="font-display text-lg font-bold text-slate-900 pt-4">
                {strings.progress.savedFormsTitle}
              </h2>
              {savedForms.length === 0 ? (
                <p className="text-sm text-slate-500">No saved form drafts yet.</p>
              ) : (
                <ul className="space-y-3">
                  {savedForms.map((draft) => (
                    <li
                      key={draft.id}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">
                          {draft.templateTitle}
                        </p>
                        <p className="inline-flex items-center gap-1 text-xs text-slate-600 mt-0.5">
                          {draft.status === "confirmed" && (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                          )}
                          <span>
                            {draft.status === "confirmed"
                              ? strings.progress.statusConfirmed
                              : strings.progress.statusDraft}
                          </span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onResumeForm(draft)}
                          className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 min-h-[40px]"
                        >
                          <span>{strings.progress.continueBtn}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveForm(draft.id)}
                          aria-label={strings.progress.deleteBtn}
                          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {strings.progress.recentTranslationsTitle}
              </h2>
              {savedTranslations.length === 0 ? (
                <p className="text-sm text-slate-500">No translations saved yet.</p>
              ) : (
                <ul className="space-y-3">
                  {savedTranslations.slice(0, 5).map((item) => (
                    <li
                      key={item.id}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0 space-y-1">
                        <p className="text-xs font-medium text-slate-500">
                          {item.sourceLanguage.toUpperCase()} → {item.targetLanguage.toUpperCase()}
                        </p>
                        <p className="text-sm text-slate-700">{item.sourceText}</p>
                        <p className="text-sm font-semibold text-slate-900">{item.translatedText}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveTranslation(item.id)}
                        aria-label={strings.progress.deleteBtn}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <h2 className="font-display text-lg font-bold text-slate-900 pt-4">
                {strings.progress.recentDocsTitle}
              </h2>
              {savedDocuments.length === 0 ? (
                <p className="text-sm text-slate-500">No document explanations saved yet.</p>
              ) : (
                <ul className="space-y-3">
                  {savedDocuments.slice(0, 5).map((doc) => (
                    <li
                      key={doc.id}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0 space-y-1">
                        <p className="text-sm font-bold text-slate-900 truncate">{doc.fileName}</p>
                        <p className="text-xs text-slate-600">{doc.question}</p>
                        <p className="text-sm text-slate-800">{doc.answer}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveDocument(doc.id)}
                        aria-label={strings.progress.deleteBtn}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
