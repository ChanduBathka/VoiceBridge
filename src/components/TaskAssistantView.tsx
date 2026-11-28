import { CheckCircle2, Circle, Plus, RotateCcw, Volume2 } from "lucide-react";
import { useEffect, useState } from "react";
import { getPresetTasks } from "../data/presets";
import type { UIStrings } from "../i18n/translations";
import type { GuidedTask, LanguageCode } from "../types/voicebridge";
import { MicButton } from "./MicButton";

interface TaskAssistantViewProps {
  language: LanguageCode;
  strings: UIStrings;
  savedTasks: GuidedTask[];
  activeTaskId: string | null;
  onSelectActiveTaskId: (id: string) => void;
  onUpsertTask: (task: GuidedTask) => void;
  isListening: boolean;
  onStartMic: (onTranscript: (text: string) => void) => void;
  onSpeak: (text: string) => void;
}

export function TaskAssistantView({
  language,
  strings,
  savedTasks,
  activeTaskId,
  onSelectActiveTaskId,
  onUpsertTask,
  isListening,
  onStartMic,
  onSpeak,
}: TaskAssistantViewProps) {
  const [goalInput, setGoalInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const presets = getPresetTasks(language);

  const activeTask =
    savedTasks.find((t) => t.id === activeTaskId) ||
    savedTasks[0] ||
    presets[0];

  useEffect(() => {
    if (!savedTasks.length && presets[0]) {
      onUpsertTask(presets[0]);
      onSelectActiveTaskId(presets[0].id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChoosePreset = (preset: GuidedTask) => {
    const existing = savedTasks.find((t) => t.id === preset.id);
    if (existing) {
      onSelectActiveTaskId(existing.id);
    } else {
      onUpsertTask(preset);
      onSelectActiveTaskId(preset.id);
    }
  };

  const handleCreateCustomTask = async () => {
    const goal = goalInput.trim();
    if (!goal || loading) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/tasks/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal, language }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not create task steps.");
      }
      onUpsertTask(data);
      onSelectActiveTaskId(data.id);
      setGoalInput("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create task guide.");
    } finally {
      setLoading(false);
    }
  };

  const toggleStep = (stepId: string) => {
    if (!activeTask) return;
    const updated: GuidedTask = {
      ...activeTask,
      updatedAt: new Date().toISOString(),
      steps: activeTask.steps.map((s) =>
        s.id === stepId ? { ...s, completed: !s.completed } : s
      ),
    };
    onUpsertTask(updated);
  };

  const resetSteps = () => {
    if (!activeTask) return;
    onUpsertTask({
      ...activeTask,
      updatedAt: new Date().toISOString(),
      steps: activeTask.steps.map((s) => ({ ...s, completed: false })),
    });
  };

  const completedCount = activeTask ? activeTask.steps.filter((s) => s.completed).length : 0;
  const totalCount = activeTask ? activeTask.steps.length : 0;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
      <div className="border-b border-slate-200 p-5 sm:p-6">
        <h1 className="font-display text-2xl font-bold text-slate-900">
          {strings.tasks.title}
        </h1>
        <p className="text-sm text-slate-600 mt-1">{strings.tasks.subtitle}</p>
      </div>

      <div className="p-5 sm:p-6 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <label htmlFor="custom-task-goal" className="block text-sm font-semibold text-slate-800">
              {strings.tasks.createLabel}
            </label>
            <input
              id="custom-task-goal"
              type="text"
              value={goalInput}
              onChange={(e) => setGoalInput(e.target.value)}
              placeholder={strings.tasks.createPlaceholder}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none min-h-[48px]"
            />
            <div className="flex flex-wrap gap-2.5">
              <MicButton
                isListening={isListening}
                label={strings.mic.tapToSpeak}
                listeningLabel={strings.mic.stopListening}
                onClick={() => onStartMic((transcript) => setGoalInput(transcript))}
              />
              <button
                type="button"
                onClick={() => void handleCreateCustomTask()}
                disabled={!goalInput.trim() || loading}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50 min-h-[44px] whitespace-nowrap"
              >
                <Plus className="h-4 w-4" />
                <span>{loading ? strings.tasks.creating : strings.tasks.createBtn}</span>
              </button>
            </div>
            {error && (
              <p role="alert" className="text-sm text-red-700">
                {error}
              </p>
            )}
          </div>

          <div className="border-t border-slate-200 pt-5 space-y-3">
            <h2 className="text-sm font-semibold text-slate-700">{strings.tasks.presetsTitle}</h2>
            <div className="space-y-2">
              {presets.map((preset) => {
                const isSelected = activeTask?.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleChoosePreset(preset)}
                    className={`w-full rounded-xl border px-4 py-3.5 text-left transition-colors min-h-[52px] ${
                      isSelected
                        ? "border-blue-600 bg-blue-50/60 text-blue-900"
                        : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                    }`}
                  >
                    <span className="block text-sm font-bold">{preset.title}</span>
                    <span className="block text-xs text-slate-500 mt-0.5">{preset.category}</span>
                  </button>
                );
              })}

              {savedTasks
                .filter((t) => !presets.some((p) => p.id === t.id))
                .map((customTask) => {
                  const isSelected = activeTask?.id === customTask.id;
                  return (
                    <button
                      key={customTask.id}
                      type="button"
                      onClick={() => onSelectActiveTaskId(customTask.id)}
                      className={`w-full rounded-xl border px-4 py-3.5 text-left transition-colors min-h-[52px] ${
                        isSelected
                          ? "border-blue-600 bg-blue-50/60 text-blue-900"
                          : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                      }`}
                    >
                      <span className="block text-sm font-bold">{customTask.title}</span>
                      <span className="block text-xs text-slate-500 mt-0.5 tabular-nums">
                        {customTask.steps.filter((s) => s.completed).length} / {customTask.steps.length}
                      </span>
                    </button>
                  );
                })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {activeTask && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6 space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    {activeTask.title}
                  </h2>
                  <p className="text-sm text-slate-600 tabular-nums mt-0.5">
                    {completedCount} / {totalCount} {strings.tasks.stepsCompleted}{" "}
                    <span aria-hidden="true">·</span> {strings.tasks.savedNotice}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetSteps}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 min-h-[40px] self-start whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{strings.tasks.resetTask}</span>
                </button>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full bg-blue-700 transition-all duration-200"
                  style={{ width: `${totalCount ? Math.round((completedCount / totalCount) * 100) : 0}%` }}
                />
              </div>

              <ol className="space-y-3">
                {activeTask.steps.map((step, index) => (
                  <li
                    key={step.id}
                    className={`rounded-xl border p-4 transition-colors ${
                      step.completed
                        ? "border-emerald-200 bg-emerald-50/50"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <button
                        type="button"
                        onClick={() => toggleStep(step.id)}
                        aria-label={`Mark step ${index + 1} ${step.completed ? "incomplete" : "complete"}`}
                        className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-blue-700 hover:bg-slate-100"
                      >
                        {step.completed ? (
                          <CheckCircle2 className="h-6 w-6 text-emerald-700" />
                        ) : (
                          <Circle className="h-6 w-6 text-slate-400" />
                        )}
                      </button>

                      <div className="flex-1 space-y-1">
                        <p
                          className={`text-base font-bold ${
                            step.completed ? "text-emerald-900 line-through" : "text-slate-900"
                          }`}
                        >
                          {index + 1}. {step.title}
                        </p>
                        <p className="text-sm leading-relaxed text-slate-700">{step.instruction}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSpeak(`${step.title}. ${step.instruction}`)}
                        aria-label={strings.mic.readAloud}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:text-blue-700 hover:bg-white"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
