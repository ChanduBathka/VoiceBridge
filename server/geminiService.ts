import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import type {
  DocumentAnalysisResult,
  GuidedTask,
  LanguageCode,
  ScreenGuidanceResult,
  TranslationResult,
} from "../src/types/voicebridge.ts";

const MODEL_NAME = "gemini-4-hydrogen";

const LANGUAGE_LABELS: Record<LanguageCode, string> = {
  en: "English",
  te: "Telugu (తెలుగు)",
  hi: "Hindi (हिन्दी)",
};

export function isGeminiConfigured(): boolean {
  const key = process.env.GEMINI_API_KEY?.trim();
  return Boolean(key && key !== "MY_GEMINI_API_KEY");
}

function getClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error("GEMINI_API_KEY_MISSING");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

export function formatGeminiError(error: unknown): { status: number; message: string } {
  const msg = error instanceof Error ? error.message : String(error);
  if (msg.includes("403") || msg.includes("PERMISSION_DENIED")) {
    return {
      status: 403,
      message: "Gemini API permission denied. Please check your GEMINI_API_KEY in the Secrets settings.",
    };
  }
  if (msg.includes("400") || msg.includes("API_KEY_INVALID")) {
    return {
      status: 400,
      message: "Gemini API key appears invalid. Please verify GEMINI_API_KEY in your environment.",
    };
  }
  if (msg.includes("429") || msg.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      message: "AI request limit reached temporarily. Please wait a moment and try again.",
    };
  }
  if (msg.includes("404") || msg.includes("NOT_FOUND")) {
    return {
      status: 404,
      message: "Configured Gemini model could not be found. Please check model availability.",
    };
  }
  return {
    status: 502,
    message: "Unable to reach the AI service right now. Please try again shortly.",
  };
}

export async function runAssistantTurn(
  query: string,
  language: LanguageCode,
  history: Array<{ role: "user" | "assistant"; text: string }>
): Promise<{ reply: string; suggestedAction?: string; isDemo: false }> {
  const ai = getClient();
  const targetLang = LANGUAGE_LABELS[language];

  const transcript = history
    .slice(-6)
    .map((m) => `${m.role === "user" ? "User" : "VoiceBridge"}: ${m.text}`)
    .join("\n");

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: `${transcript ? `Recent conversation:\n${transcript}\n\n` : ""}Current user message: ${query}`,
    config: {
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      systemInstruction: [
        `You are VoiceBridge, a calm, patient, voice-first everyday digital assistant for first-time smartphone users.`,
        `Always respond in ${targetLang} using simple, warm, everyday words with short sentences suitable for reading aloud.`,
        `Never invent personal details, account balances, or document facts the user did not share.`,
        `Also suggest at most one matching VoiceBridge tool if clearly helpful ("translate", "documents", "screen", "tasks", "forms", or "none").`,
      ].join(" "),
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          reply: { type: Type.STRING, description: "Clear helpful spoken-friendly answer in the requested language." },
          suggestedAction: {
            type: Type.STRING,
            description: 'One of: "none", "translate", "documents", "screen", "tasks", "forms".',
          },
        },
        required: ["reply", "suggestedAction"],
      },
    },
  });

  const parsed = JSON.parse((response.text ?? "{}").trim()) as {
    reply?: string;
    suggestedAction?: string;
  };

  return {
    reply: parsed.reply ?? "I am here to help. Could you please say that again?",
    suggestedAction: parsed.suggestedAction === "none" ? undefined : parsed.suggestedAction,
    isDemo: false,
  };
}

export async function runTranslation(
  text: string,
  sourceLanguage: LanguageCode,
  targetLanguage: LanguageCode
): Promise<TranslationResult> {
  const ai = getClient();
  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: `Translate the following text from ${LANGUAGE_LABELS[sourceLanguage]} to ${LANGUAGE_LABELS[targetLanguage]}:\n\n${text}`,
    config: {
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      systemInstruction:
        "You are an accurate everyday translator for Telugu, English, and Hindi. Preserve the exact meaning in natural, polite, everyday language. Do not add extra commentary.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          translatedText: { type: Type.STRING },
          pronunciationHint: {
            type: Type.STRING,
            description: "Optional simple Latin phonetic pronunciation hint if helpful, else empty string.",
          },
        },
        required: ["translatedText"],
      },
    },
  });

  const parsed = JSON.parse((response.text ?? "{}").trim()) as {
    translatedText?: string;
    pronunciationHint?: string;
  };

  return {
    translatedText: parsed.translatedText ?? text,
    pronunciationHint: parsed.pronunciationHint || undefined,
    sourceLanguage,
    targetLanguage,
    isDemo: false,
  };
}

export async function runDocumentAnalysis(params: {
  base64Data: string;
  mimeType: string;
  question: string;
  language: LanguageCode;
}): Promise<DocumentAnalysisResult> {
  const ai = getClient();
  const targetLang = LANGUAGE_LABELS[params.language];

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: params.mimeType,
            data: params.base64Data,
          },
        },
        {
          text: params.question
            ? `User question: ${params.question}\nExplain this document clearly in ${targetLang}.`
            : `Summarize what this document is, list only the clearly visible facts (such as dates, amounts, names, or deadlines), and explain the next step in ${targetLang}.`,
        },
      ],
    },
    config: {
      systemInstruction: [
        `You are VoiceBridge Smart Document Reader. Explain documents in simple ${targetLang} for someone who may find official paperwork confusing.`,
        "CRITICAL GROUNDING RULE: Only report text, numbers, names, dates, and instructions that are explicitly visible in the provided document.",
        "NEVER invent or guess missing document contents. If something asked by the user is not visible or unreadable, state clearly that it is not shown in the document.",
      ].join(" "),
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          answer: { type: Type.STRING },
          keyFacts: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                value: { type: Type.STRING },
              },
              required: ["label", "value"],
            },
          },
          nextAction: { type: Type.STRING },
        },
        required: ["summary", "answer", "keyFacts", "nextAction"],
      },
    },
  });

  const parsed = JSON.parse((response.text ?? "{}").trim()) as Omit<DocumentAnalysisResult, "isDemo">;

  return {
    summary: parsed.summary || "",
    answer: parsed.answer || "",
    keyFacts: Array.isArray(parsed.keyFacts) ? parsed.keyFacts : [],
    nextAction: parsed.nextAction || "",
    isDemo: false,
  };
}

export async function runScreenGuidance(params: {
  base64Data: string;
  mimeType: string;
  question: string;
  language: LanguageCode;
}): Promise<ScreenGuidanceResult> {
  const ai = getClient();
  const targetLang = LANGUAGE_LABELS[params.language];

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: params.mimeType,
            data: params.base64Data,
          },
        },
        {
          text: params.question
            ? `User asks about this screen: ${params.question}\nGive clear step-by-step guidance in ${targetLang}.`
            : `Look at this screen and tell the user in ${targetLang} what this screen is for and exactly what to click or enter step by step.`,
        },
      ],
    },
    config: {
      systemInstruction: [
        `You are VoiceBridge Screen Guidance. Help first-time smartphone users understand websites and app screens in simple ${targetLang}.`,
        "CRITICAL GROUNDING RULE: Describe ONLY buttons, inputs, links, and labels clearly visible in the screenshot. Do not invent hidden buttons or unshown fields.",
      ].join(" "),
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          screenSummary: { type: Type.STRING },
          steps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                stepNumber: { type: Type.INTEGER },
                actionType: { type: Type.STRING, description: 'One of "tap", "type", "read", "verify".' },
                targetElement: { type: Type.STRING },
                instruction: { type: Type.STRING },
              },
              required: ["stepNumber", "actionType", "targetElement", "instruction"],
            },
          },
          safetyNote: { type: Type.STRING },
        },
        required: ["screenSummary", "steps", "safetyNote"],
      },
    },
  });

  const parsed = JSON.parse((response.text ?? "{}").trim()) as Omit<ScreenGuidanceResult, "isDemo">;
  return {
    screenSummary: parsed.screenSummary || "",
    steps: Array.isArray(parsed.steps) ? parsed.steps : [],
    safetyNote: parsed.safetyNote || "",
    isDemo: false,
  };
}

export async function runTaskPlanGeneration(
  goal: string,
  language: LanguageCode
): Promise<GuidedTask> {
  const ai = getClient();
  const targetLang = LANGUAGE_LABELS[language];

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: `Create a simple 4 to 6 step everyday guide in ${targetLang} for this digital task: ${goal}`,
    config: {
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      systemInstruction: `Write short, reassuring, jargon-free steps in ${targetLang} for someone using a smartphone for the first time. Never include fake website URLs or invent user data.`,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          category: { type: Type.STRING },
          steps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                instruction: { type: Type.STRING },
              },
              required: ["title", "instruction"],
            },
          },
        },
        required: ["title", "category", "steps"],
      },
    },
  });

  const parsed = JSON.parse((response.text ?? "{}").trim()) as {
    title?: string;
    category?: string;
    steps?: Array<{ title: string; instruction: string }>;
  };

  return {
    id: `task-${Date.now()}`,
    title: parsed.title || goal,
    category: parsed.category || "Guided Task",
    language,
    updatedAt: new Date().toISOString(),
    isDemo: false,
    steps: (parsed.steps ?? []).map((s, idx) => ({
      id: `step-${idx + 1}`,
      title: s.title,
      instruction: s.instruction,
      completed: false,
    })),
  };
}

export async function runFormFieldExtraction(params: {
  spokenText: string;
  language: LanguageCode;
  fields: Array<{ id: string; label: string; options?: string[] }>;
  activeFieldId?: string;
}): Promise<{ extracted: Record<string, string>; reply: string; isDemo: false }> {
  const ai = getClient();
  const targetLang = LANGUAGE_LABELS[params.language];
  const fieldList = params.fields
    .map((f) => `- ${f.id} (${f.label})${f.options?.length ? ` [valid options: ${f.options.join(", ")}]` : ""}`)
    .join("\n");

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: [
      `Active focused field: ${params.activeFieldId || "auto-detect from speech"}`,
      `Form fields:\n${fieldList}`,
      `User spoke/typed: "${params.spokenText}"`,
    ].join("\n\n"),
    config: {
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      systemInstruction: [
        "Extract ONLY field values explicitly provided in the user input.",
        "CRITICAL GROUNDING RULE: Never invent or guess names, phone numbers, dates, or addresses not clearly stated by the user.",
        `Write a short polite confirmation prompt in ${targetLang} asking the user to review the filled field(s).`,
      ].join(" "),
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          pairs: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                fieldId: { type: Type.STRING },
                value: { type: Type.STRING },
              },
              required: ["fieldId", "value"],
            },
          },
          reply: { type: Type.STRING },
        },
        required: ["pairs", "reply"],
      },
    },
  });

  const parsed = JSON.parse((response.text ?? "{}").trim()) as {
    pairs?: Array<{ fieldId: string; value: string }>;
    reply?: string;
  };

  const allowedIds = new Set(params.fields.map((f) => f.id));
  const extracted: Record<string, string> = {};
  for (const item of parsed.pairs ?? []) {
    if (allowedIds.has(item.fieldId) && item.value?.trim()) {
      extracted[item.fieldId] = item.value.trim();
    }
  }

  return {
    extracted,
    reply: parsed.reply || "Updated. Please review before confirming.",
    isDemo: false,
  };
}
