import { useCallback, useEffect, useState } from "react";
import type {
  GuidedTask,
  SavedDocumentSession,
  SavedFormDraft,
  SavedTranslationItem,
} from "../types/voicebridge";

const STORAGE_KEYS = {
  tasks: "voicebridge.tasks.v1",
  forms: "voicebridge.forms.v1",
  translations: "voicebridge.translations.v1",
  documents: "voicebridge.documents.v1",
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

export function useSavedProgress() {
  const [savedTasks, setSavedTasks] = useState<GuidedTask[]>(() =>
    readStorage<GuidedTask[]>(STORAGE_KEYS.tasks, [])
  );
  const [savedForms, setSavedForms] = useState<SavedFormDraft[]>(() =>
    readStorage<SavedFormDraft[]>(STORAGE_KEYS.forms, [])
  );
  const [savedTranslations, setSavedTranslations] = useState<SavedTranslationItem[]>(() =>
    readStorage<SavedTranslationItem[]>(STORAGE_KEYS.translations, [])
  );
  const [savedDocuments, setSavedDocuments] = useState<SavedDocumentSession[]>(() =>
    readStorage<SavedDocumentSession[]>(STORAGE_KEYS.documents, [])
  );

  useEffect(() => {
    writeStorage(STORAGE_KEYS.tasks, savedTasks);
  }, [savedTasks]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.forms, savedForms);
  }, [savedForms]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.translations, savedTranslations);
  }, [savedTranslations]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.documents, savedDocuments);
  }, [savedDocuments]);

  const upsertTask = useCallback((task: GuidedTask) => {
    setSavedTasks((prev) => {
      const updated = { ...task, updatedAt: new Date().toISOString() };
      const idx = prev.findIndex((t) => t.id === task.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = updated;
        return next;
      }
      return [updated, ...prev];
    });
  }, []);

  const removeTask = useCallback((taskId: string) => {
    setSavedTasks((prev) => prev.filter((t) => t.id !== taskId));
  }, []);

  const upsertFormDraft = useCallback((draft: SavedFormDraft) => {
    setSavedForms((prev) => {
      const idx = prev.findIndex((f) => f.id === draft.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = draft;
        return next;
      }
      return [draft, ...prev];
    });
  }, []);

  const removeFormDraft = useCallback((formId: string) => {
    setSavedForms((prev) => prev.filter((f) => f.id !== formId));
  }, []);

  const addTranslation = useCallback((item: SavedTranslationItem) => {
    setSavedTranslations((prev) => [item, ...prev].slice(0, 20));
  }, []);

  const removeTranslation = useCallback((id: string) => {
    setSavedTranslations((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addDocumentSession = useCallback((item: SavedDocumentSession) => {
    setSavedDocuments((prev) => [item, ...prev].slice(0, 15));
  }, []);

  const removeDocumentSession = useCallback((id: string) => {
    setSavedDocuments((prev) => prev.filter((d) => d.id !== id));
  }, []);

  const clearAllProgress = useCallback(() => {
    setSavedTasks([]);
    setSavedForms([]);
    setSavedTranslations([]);
    setSavedDocuments([]);
  }, []);

  const totalSavedCount =
    savedTasks.length + savedForms.length + savedTranslations.length + savedDocuments.length;

  return {
    savedTasks,
    savedForms,
    savedTranslations,
    savedDocuments,
    totalSavedCount,
    upsertTask,
    removeTask,
    upsertFormDraft,
    removeFormDraft,
    addTranslation,
    removeTranslation,
    addDocumentSession,
    removeDocumentSession,
    clearAllProgress,
  };
}
