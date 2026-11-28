import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  demoAssistantReply,
  demoDocumentAnalysis,
  demoExtractFormValues,
  demoGenerateTask,
  demoScreenGuidance,
  demoTranslate,
} from "./server/demoResponses.ts";
import {
  formatGeminiError,
  isGeminiConfigured,
  runAssistantTurn,
  runDocumentAnalysis,
  runFormFieldExtraction,
  runScreenGuidance,
  runTaskPlanGeneration,
  runTranslation,
} from "./server/geminiService.ts";
import type { LanguageCode } from "./src/types/voicebridge.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === "production";

function normalizeLanguage(lang: unknown): LanguageCode {
  if (lang === "te" || lang === "hi" || lang === "en") {
    return lang;
  }
  return "en";
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "25mb" }));

  app.get("/api/health", (_req, res) => {
    const aiConfigured = isGeminiConfigured();
    res.json({
      ok: true,
      aiConfigured,
      mode: aiConfigured ? "live" : "demo",
      model: "gemini-4-hydrogen",
    });
  });

  app.post("/api/assistant", async (req, res) => {
    const query = typeof req.body?.query === "string" ? req.body.query.trim() : "";
    const language = normalizeLanguage(req.body?.language);
    const history = Array.isArray(req.body?.history) ? req.body.history : [];

    if (!query) {
      res.status(400).json({ error: "Please speak or type a message first." });
      return;
    }

    if (!isGeminiConfigured()) {
      res.json(demoAssistantReply(query, language));
      return;
    }

    try {
      const result = await runAssistantTurn(query, language, history);
      res.json(result);
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post("/api/translate", async (req, res) => {
    const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";
    const sourceLanguage = normalizeLanguage(req.body?.sourceLanguage);
    const targetLanguage = normalizeLanguage(req.body?.targetLanguage);

    if (!text) {
      res.status(400).json({ error: "Please enter or speak text to translate." });
      return;
    }

    if (!isGeminiConfigured()) {
      res.json(demoTranslate(text, sourceLanguage, targetLanguage));
      return;
    }

    try {
      const result = await runTranslation(text, sourceLanguage, targetLanguage);
      res.json(result);
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post("/api/document-reader", async (req, res) => {
    const fileName = typeof req.body?.fileName === "string" ? req.body.fileName : "Document";
    const base64Data = typeof req.body?.base64Data === "string" ? req.body.base64Data : "";
    const mimeType = typeof req.body?.mimeType === "string" ? req.body.mimeType : "";
    const question = typeof req.body?.question === "string" ? req.body.question.trim() : "";
    const language = normalizeLanguage(req.body?.language);
    const sampleId = typeof req.body?.sampleId === "string" ? req.body.sampleId : undefined;

    if (!sampleId && (!base64Data || !mimeType)) {
      res.status(400).json({ error: "Please upload a PDF or image document, or load the sample bill." });
      return;
    }

    if (!isGeminiConfigured() || sampleId) {
      if (!isGeminiConfigured()) {
        res.json(demoDocumentAnalysis(fileName, question, language, sampleId));
        return;
      }
      // If Live AI is configured and user clicked Sample Bill without base64Data, return sample SVG/text or demo sample
      if (sampleId && !base64Data) {
        res.json(demoDocumentAnalysis(fileName, question, language, sampleId));
        return;
      }
    }

    try {
      const result = await runDocumentAnalysis({
        base64Data,
        mimeType,
        question,
        language,
      });
      res.json(result);
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post("/api/screen-guidance", async (req, res) => {
    const fileName = typeof req.body?.fileName === "string" ? req.body.fileName : "Screenshot";
    const base64Data = typeof req.body?.base64Data === "string" ? req.body.base64Data : "";
    const mimeType = typeof req.body?.mimeType === "string" ? req.body.mimeType : "";
    const question = typeof req.body?.question === "string" ? req.body.question.trim() : "";
    const language = normalizeLanguage(req.body?.language);
    const sampleId = typeof req.body?.sampleId === "string" ? req.body.sampleId : undefined;

    if (!sampleId && (!base64Data || !mimeType)) {
      res.status(400).json({ error: "Please upload a screenshot or select the sample screen." });
      return;
    }

    if (!isGeminiConfigured() || (sampleId && !base64Data)) {
      res.json(demoScreenGuidance(fileName, language, sampleId));
      return;
    }

    try {
      const result = await runScreenGuidance({
        base64Data,
        mimeType,
        question,
        language,
      });
      res.json(result);
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post("/api/tasks/generate", async (req, res) => {
    const goal = typeof req.body?.goal === "string" ? req.body.goal.trim() : "";
    const language = normalizeLanguage(req.body?.language);

    if (!goal) {
      res.status(400).json({ error: "Please describe the task you want step-by-step help with." });
      return;
    }

    if (!isGeminiConfigured()) {
      res.json(demoGenerateTask(goal, language));
      return;
    }

    try {
      const task = await runTaskPlanGeneration(goal, language);
      res.json(task);
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post("/api/forms/extract", async (req, res) => {
    const spokenText = typeof req.body?.spokenText === "string" ? req.body.spokenText.trim() : "";
    const language = normalizeLanguage(req.body?.language);
    const fields = Array.isArray(req.body?.fields) ? req.body.fields : [];
    const activeFieldId = typeof req.body?.activeFieldId === "string" ? req.body.activeFieldId : undefined;

    if (!spokenText) {
      res.status(400).json({ error: "Please speak or type your answer first." });
      return;
    }

    if (!isGeminiConfigured()) {
      res.json(
        demoExtractFormValues(
          spokenText,
          fields.map((f: { id: string }) => f.id),
          activeFieldId
        )
      );
      return;
    }

    try {
      const result = await runFormFieldExtraction({
        spokenText,
        language,
        fields,
        activeFieldId,
      });
      res.json(result);
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get("/{*splat}", (_req, res) => {
        res.sendFile(path.join(distDir, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    const modeLabel = isGeminiConfigured() ? "Live Gemini AI" : "Demo Mode (GEMINI_API_KEY not set)";
    console.log(`VoiceBridge server listening on http://localhost:${PORT} [${modeLabel}]`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start VoiceBridge server:", err);
  process.exit(1);
});
