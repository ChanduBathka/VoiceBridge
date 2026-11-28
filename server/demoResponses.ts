import type {
  DocumentAnalysisResult,
  GuidedTask,
  LanguageCode,
  ScreenGuidanceResult,
  TranslationResult,
} from "../src/types/voicebridge.ts";

const DEMO_NOTICE: Record<LanguageCode, string> = {
  en: "Demo Mode active (GEMINI_API_KEY is not set on the server). Showing built-in sample guidance. Set GEMINI_API_KEY in your environment for live AI answers on any custom input.",
  te: "డెమో మోడ్ యాక్టివ్‌గా ఉంది (సర్వర్‌లో GEMINI_API_KEY సెట్ చేయబడలేదు). నమూనా మార్గదర్శనం చూపబడుతోంది. కస్టమ్ ప్రశ్నలకు లైవ్ AI కోసం GEMINI_API_KEY ని సెట్ చేయండి.",
  hi: "डेमो मोड सक्रिय है (सर्वर पर GEMINI_API_KEY सेट नहीं है)। नमूना मार्गदर्शन दिखाया जा रहा है। किसी भी कस्टम प्रश्न के लिए लाइव AI हेतु GEMINI_API_KEY सेट करें।",
};

export function demoAssistantReply(
  query: string,
  language: LanguageCode
): { reply: string; suggestedAction?: "translate" | "documents" | "screen" | "tasks" | "forms"; isDemo: true; notice: string } {
  const q = query.toLowerCase();

  let topic: "bill" | "doctor" | "translate" | "form" | "general" = "general";
  if (q.includes("bill") || q.includes("electricity") || q.includes("బిల్లు") || q.includes("బిజలీ") || q.includes("बिल") || q.includes("document")) {
    topic = "bill";
  } else if (q.includes("doctor") || q.includes("hospital") || q.includes("appointment") || q.includes("డాక్టర్") || q.includes("डॉक्टर")) {
    topic = "doctor";
  } else if (q.includes("translate") || q.includes("meaning") || q.includes("అనువాదం") || q.includes("अनुवाद")) {
    topic = "translate";
  } else if (q.includes("form") || q.includes("apply") || q.includes("ఫారమ్") || q.includes("फॉर्म")) {
    topic = "form";
  }

  const replies: Record<typeof topic, Record<LanguageCode, string>> = {
    bill: {
      en: "I can help you check a bill or notice. Open Smart Document Reader to upload a photo or PDF of your bill, or use Task Assistant for step-by-step bill payment instructions.",
      te: "నేను మీ బిల్లు లేదా నోటీసును అర్థం చేసుకోవడానికి సహాయం చేయగలను. మీ బిల్లు ఫోటో లేదా PDF అప్‌లోడ్ చేయడానికి 'డాక్యుమెంట్ రీడర్' తెరవండి, లేదా దశలవారీ చెల్లింపు కోసం 'టాస్క్ అసిస్టెంట్' ఉపయోగించండి.",
      hi: "मैं आपके बिल या नोटिस को समझने में मदद कर सकता हूँ। अपने बिल की फोटो या PDF अपलोड करने के लिए 'दस्तावेज़ रीडर' खोलें, या चरण-दर-चरण भुगतान के लिए 'कार्य सहायक' का उपयोग करें।",
    },
    doctor: {
      en: "To book a clinic or hospital visit, you can use Smart Form Filling to speak your name, phone number, and preferred date, then review everything before confirming.",
      te: "డాక్టర్ అపాయింట్‌మెంట్ కోసం, మీరు 'స్మార్ట్ ఫారమ్ ఫిల్లింగ్' లో మీ పేరు, ఫోన్ నంబర్ మరియు తేదీని మాట్లాడి నమోదు చేయవచ్చు. నిర్ధారించే ముందు అన్నీ సరిచూసుకోవచ్చు.",
      hi: "डॉक्टर अपॉइंटमेंट बुक करने के लिए, आप 'स्मार्ट फॉर्म फिलिंग' में बोलकर अपना नाम, फोन नंबर और तारीख भर सकते हैं, और पुष्टि करने से पहले सब कुछ जांच सकते हैं।",
    },
    translate: {
      en: "Open Live Translation to speak or type in Telugu, English, or Hindi and immediately hear the translated phrase aloud.",
      te: "తెలుగు, ఇంగ్లీష్ లేదా హిందీలో మాట్లాడి లేదా టైప్ చేసి వెంటనే అనువాదం వినడానికి 'లైవ్ అనువాదం' తెరవండి.",
      hi: "तेलुगु, अंग्रेजी या हिंदी में बोलने या टाइप करने और तुरंत अनुवाद सुनने के लिए 'लाइव अनुवाद' खोलें।",
    },
    form: {
      en: "Smart Form Filling asks you one simple question at a time by voice. Nothing is ever submitted until you review every field and tap Confirm.",
      te: "స్మార్ట్ ఫారమ్ ఫిల్లింగ్ ఒక్కో ప్రశ్నను సులభంగా అడుగుతుంది. మీరు ప్రతి వివరాన్ని సరిచూసి నిర్ధారించే వరకు ఏ ఫారమ్ సమర్పించబడదు.",
      hi: "स्मार्ट फॉर्म फिलिंग आपसे एक बार में एक आसान सवाल पूछता है। जब तक आप सभी जानकारी जांचकर पुष्टि नहीं करते, तब तक कोई फॉर्म सबमिट नहीं होता।",
    },
    general: {
      en: "Hello! I am VoiceBridge. You can ask me to translate between Telugu, English, and Hindi, explain a document photo, guide you on a website screenshot, or fill a form using your voice.",
      te: "నమస్కారం! నేను వాయిస్‌బ్రిడ్జ్. తెలుగు, ఇంగ్లీష్ మరియు హిందీ మధ్య అనువాదం చేయడానికి, డాక్యుమెంట్లను వివరించడానికి, స్క్రీన్ మార్గదర్శనం ఇవ్వడానికి మరియు మీ గొంతుతో ఫారమ్‌లు నింపడానికి నేను సహాయం చేస్తాను.",
      hi: "नमस्ते! मैं वॉइसब्रिज हूँ। मैं तेलुगु, अंग्रेजी और हिंदी के बीच अनुवाद करने, दस्तावेज़ समझाने, स्क्रीनशॉट पर मार्गदर्शन देने और आपकी आवाज़ से फॉर्म भरने में मदद कर सकता हूँ।",
    },
  };

  const actionMap: Record<typeof topic, "documents" | "forms" | "translate" | undefined> = {
    bill: "documents",
    doctor: "forms",
    translate: "translate",
    form: "forms",
    general: undefined,
  };

  return {
    reply: replies[topic][language],
    suggestedAction: actionMap[topic],
    isDemo: true,
    notice: DEMO_NOTICE[language],
  };
}

const PHRASE_DICTIONARY: Array<{
  keys: string[];
  en: string;
  te: string;
  hi: string;
}> = [
  {
    keys: ["hello", "hi", "namaste", "namaskaram", "నమస్కారం", "नमस्ते"],
    en: "Hello, how can I help you today?",
    te: "నమస్కారం, ఈ రోజు నేను మీకు ఎలా సహాయం చేయగలను?",
    hi: "नमस्ते, आज मैं आपकी क्या मदद कर सकता हूँ?",
  },
  {
    keys: ["pay", "bill", "electricity", "బిల్లు", "కరెంట్", "बिल", "बिजली"],
    en: "Please help me pay my electricity bill.",
    te: "దయచేసి నా కరెంట్ బిల్లు చెల్లించడానికి సహాయం చేయండి.",
    hi: "कृपया मेरा बिजली का बिल भरने में मदद करें।",
  },
  {
    keys: ["doctor", "appointment", "clinic", "hospital", "డాక్టర్", "ఆసుపత్రి", "डॉक्टर", "अस्पताल"],
    en: "I want to book a doctor appointment for tomorrow morning.",
    te: "నేను రేపు ఉదయం డాక్టర్ అపాయింట్‌మెంట్ బుక్ చేయాలనుకుంటున్నాను.",
    hi: "मैं कल सुबह के लिए डॉक्टर का अपॉइंटमेंट बुक करना चाहता हूँ।",
  },
  {
    keys: ["bank", "account", "passbook", "బ్యాంక్", "बैंक", "खाता"],
    en: "Can you explain what this bank message means?",
    te: "ఈ బ్యాంక్ సందేశం యొక్క అర్థం ఏమిటో మీరు వివరించగలరా?",
    hi: "क्या आप समझा सकते हैं कि इस बैंक संदेश का क्या मतलब है?",
  },
  {
    keys: ["thank", "thanks", "ధన్యవాదాలు", "धन्यवाद"],
    en: "Thank you very much for your help.",
    te: "మీ సహాయానికి చాలా ధన్యవాదాలు.",
    hi: "आपकी मदद के लिए बहुत-बहुत धन्यवाद।",
  },
  {
    keys: ["where", "click", "next", "ఎక్కడ", "క్లిక్", "कहाँ", "क्लिक"],
    en: "Where should I click next on this screen?",
    te: "ఈ స్క్రీన్‌పై నేను తర్వాత ఎక్కడ క్లిక్ చేయాలి?",
    hi: "मुझे इस स्क्रीन पर आगे कहाँ क्लिक करना चाहिए?",
  },
];

export function demoTranslate(
  text: string,
  sourceLanguage: LanguageCode,
  targetLanguage: LanguageCode
): TranslationResult {
  const trimmed = text.trim();
  const lower = trimmed.toLowerCase();

  if (sourceLanguage === targetLanguage) {
    return {
      translatedText: trimmed,
      sourceLanguage,
      targetLanguage,
      isDemo: true,
      notice: DEMO_NOTICE[targetLanguage],
    };
  }

  const matched = PHRASE_DICTIONARY.find((entry) =>
    entry.keys.some((k) => lower.includes(k))
  );

  if (matched) {
    return {
      translatedText: matched[targetLanguage],
      sourceLanguage,
      targetLanguage,
      isDemo: true,
      notice: DEMO_NOTICE[targetLanguage],
    };
  }

  const fallbackPrefix: Record<LanguageCode, string> = {
    en: "[Demo Mode sample translation] Connect GEMINI_API_KEY for full translation of: ",
    te: "[డెమో మోడ్] పూర్తి అనువాదం కోసం GEMINI_API_KEY అవసరం. మీ వాక్యం: ",
    hi: "[डेमो मोड] पूरे अनुवाद के लिए GEMINI_API_KEY आवश्यक है। आपका वाक्य: ",
  };

  return {
    translatedText: `${fallbackPrefix[targetLanguage]}"${trimmed}"`,
    sourceLanguage,
    targetLanguage,
    isDemo: true,
    notice: DEMO_NOTICE[targetLanguage],
  };
}

export function demoDocumentAnalysis(
  fileName: string,
  question: string,
  language: LanguageCode,
  sampleId?: string
): DocumentAnalysisResult {
  if (sampleId === "electricity-bill" || fileName.toLowerCase().includes("electricity")) {
    const content: Record<LanguageCode, DocumentAnalysisResult> = {
      en: {
        summary: "This is a monthly household electricity bill showing the amount due and the final payment date.",
        answer: question
          ? `Based on the uploaded sample bill: The total amount due is ₹1,240, and the due date is the 15th of next month. Pay before the due date to avoid a ₹50 late fee.`
          : "Total due is ₹1,240 before the 15th of next month.",
        keyFacts: [
          { label: "Document Type", value: "Electricity Bill (Sample)" },
          { label: "Amount Due", value: "₹1,240" },
          { label: "Due Date", value: "15th of Next Month" },
          { label: "Late Fee", value: "₹50 after due date" },
        ],
        nextAction: "You can pay ₹1,240 using the Utility Bill Payment checklist in Task Assistant.",
        isDemo: true,
        notice: DEMO_NOTICE.en,
      },
      te: {
        summary: "ఇది నెలవారీ ఇంటి కరెంట్ బిల్లు. ఇందులో చెల్లించాల్సిన మొత్తం మరియు చివరి తేదీ చూపబడింది.",
        answer: "నమూనా బిల్లు ప్రకారం: మీరు చెల్లించాల్సిన మొత్తం ₹1,240 మరియు చివరి తేదీ వచ్చే నెల 15. ఆలస్య రుసుము ₹50 నివారించడానికి తేదీ లోపు చెల్లించండి.",
        keyFacts: [
          { label: "డాక్యుమెంట్ రకం", value: "కరెంట్ బిల్లు (నమూనా)" },
          { label: "చెల్లించాల్సిన మొత్తం", value: "₹1,240" },
          { label: "చివరి తేదీ", value: "వచ్చే నెల 15" },
          { label: "ఆలస్య రుసుము", value: "₹50 (గడువు తర్వాత)" },
        ],
        nextAction: "టాస్క్ అసిస్టెంట్‌లోని బిల్లు చెల్లింపు దశలను అనుసరించి ₹1,240 చెల్లించండి.",
        isDemo: true,
        notice: DEMO_NOTICE.te,
      },
      hi: {
        summary: "यह मासिक घरेलू बिजली का बिल है जिसमें देय राशि और अंतिम भुगतान तिथि दिखाई गई है।",
        answer: "नमूना बिल के अनुसार: कुल देय राशि ₹1,240 है और अंतिम तिथि अगले महीने की 15 तारीख है। ₹50 विलंब शुल्क से बचने के लिए समय से पहले भुगतान करें।",
        keyFacts: [
          { label: "दस्तावेज़ का प्रकार", value: "बिजली बिल (नमूना)" },
          { label: "देय राशि", value: "₹1,240" },
          { label: "अंतिम तिथि", value: "अगले महीने की 15 तारीख" },
          { label: "विलंब शुल्क", value: "₹50 (अंतिम तिथि के बाद)" },
        ],
        nextAction: "कार्य सहायक में बिजली बिल भुगतान गाइड का उपयोग करके ₹1,240 का भुगतान करें।",
        isDemo: true,
        notice: DEMO_NOTICE.hi,
      },
    };
    return content[language];
  }

  const generic: Record<LanguageCode, DocumentAnalysisResult> = {
    en: {
      summary: `Demo Mode received "${fileName}". Live document reading of arbitrary PDFs and photos requires GEMINI_API_KEY on the server.`,
      answer: "No details were invented from your uploaded file because Demo Mode cannot read custom uploaded files without GEMINI_API_KEY. Try the built-in Sample Electricity Bill or configure GEMINI_API_KEY for full multimodal document reading.",
      keyFacts: [
        { label: "Uploaded File", value: fileName },
        { label: "Mode", value: "Demo Mode (key not configured)" },
      ],
      nextAction: "Load the built-in Sample Bill to preview full document Q&A, or set GEMINI_API_KEY to analyze your own documents.",
      isDemo: true,
      notice: DEMO_NOTICE.en,
    },
    te: {
      summary: `డెమో మోడ్ "${fileName}" ను స్వీకరించింది. మీ స్వంత PDF లేదా ఫోటోలను చదవడానికి సర్వర్‌లో GEMINI_API_KEY అవసరం.`,
      answer: "డెమో మోడ్ మీ అప్‌లోడ్ చేసిన ఫైల్ వివరాలను ఊహించి చెప్పదు. పూర్తి వివరణ కోసం GEMINI_API_KEY సెట్ చేయండి లేదా నమూనా బిల్లును ప్రయత్నించండి.",
      keyFacts: [
        { label: "అప్‌లోడ్ చేసిన ఫైల్", value: fileName },
        { label: "మోడ్", value: "డెమో మోడ్" },
      ],
      nextAction: "నమూనా కరెంట్ బిల్లును లోడ్ చేసి పరీక్షించండి లేదా లైవ్ AI కోసం GEMINI_API_KEY సెట్ చేయండి.",
      isDemo: true,
      notice: DEMO_NOTICE.te,
    },
    hi: {
      summary: `डेमो मोड ने "${fileName}" प्राप्त किया। कस्टम PDF या फोटो पढ़ने के लिए सर्वर पर GEMINI_API_KEY आवश्यक है।`,
      answer: "डेमो मोड आपकी अपलोड की गई फ़ाइल की जानकारी मन से नहीं बनाता। कस्टम दस्तावेज़ पढ़ने के लिए GEMINI_API_KEY सेट करें या बिल्ट-इन नमूना बिल आज़माएँ।",
      keyFacts: [
        { label: "अपलोड की गई फ़ाइल", value: fileName },
        { label: "मोड", value: "डेमो मोड" },
      ],
      nextAction: "पूर्ण पूर्वावलोकन के लिए नमूना बिजली बिल आज़माएँ या लाइव AI के लिए GEMINI_API_KEY सेट करें।",
      isDemo: true,
      notice: DEMO_NOTICE.hi,
    },
  };
  return generic[language];
}

export function demoScreenGuidance(
  fileName: string,
  language: LanguageCode,
  sampleId?: string
): ScreenGuidanceResult {
  if (sampleId === "bill-portal" || fileName.toLowerCase().includes("portal")) {
    const guides: Record<LanguageCode, ScreenGuidanceResult> = {
      en: {
        screenSummary: "This sample screen shows an online Electricity Bill Payment portal with a Consumer Number box and a blue Fetch Bill button.",
        steps: [
          {
            stepNumber: 1,
            actionType: "type",
            targetElement: "Consumer Number input box",
            instruction: "Tap the box labeled 'Consumer Number' and enter your 10-digit account number from your paper bill.",
          },
          {
            stepNumber: 2,
            actionType: "tap",
            targetElement: "Fetch Bill button",
            instruction: "Tap the blue 'Fetch Bill' button to check the exact amount due.",
          },
          {
            stepNumber: 3,
            actionType: "verify",
            targetElement: "Customer Name & Amount",
            instruction: "Check that your name and amount match your paper bill before tapping Pay Now.",
          },
        ],
        safetyNote: "Never enter your bank PIN on an unverified page. Always check your name and bill amount first.",
        isDemo: true,
        notice: DEMO_NOTICE.en,
      },
      te: {
        screenSummary: "ఈ నమూనా స్క్రీన్ ఆన్‌లైన్ కరెంట్ బిల్లు చెల్లింపు పేజీని చూపుతుంది. ఇందులో కన్స్యూమర్ నంబర్ బాక్స్ మరియు నీలం రంగు 'Fetch Bill' బటన్ ఉన్నాయి.",
        steps: [
          {
            stepNumber: 1,
            actionType: "type",
            targetElement: "Consumer Number బాక్స్",
            instruction: "'Consumer Number' అని ఉన్న బాక్స్‌పై నొక్కి, మీ బిల్లులో ఉన్న 10 అంకెల నంబర్‌ను నమోదు చేయండి.",
          },
          {
            stepNumber: 2,
            actionType: "tap",
            targetElement: "Fetch Bill బటన్",
            instruction: "మీరు చెల్లించాల్సిన ఖచ్చితమైన మొత్తాన్ని చూడటానికి నీలం రంగు 'Fetch Bill' బటన్‌ను నొక్కండి.",
          },
          {
            stepNumber: 3,
            actionType: "verify",
            targetElement: "పేరు మరియు మొత్తం",
            instruction: "చెల్లించే ముందు మీ పేరు మరియు మొత్తం సరిగ్గా ఉన్నాయో లేదో తప్పకుండా సరిచూసుకోండి.",
          },
        ],
        safetyNote: "చెల్లించే ముందు ఎల్లప్పుడూ మీ పేరు మరియు బిల్లు మొత్తాన్ని సరిచూసుకోండి.",
        isDemo: true,
        notice: DEMO_NOTICE.te,
      },
      hi: {
        screenSummary: "यह नमूना स्क्रीन ऑनलाइन बिजली बिल भुगतान पेज दिखाती है, जिसमें कंज्यूमर नंबर बॉक्स और नीला 'Fetch Bill' बटन है।",
        steps: [
          {
            stepNumber: 1,
            actionType: "type",
            targetElement: "Consumer Number बॉक्स",
            instruction: "'Consumer Number' लिखे बॉक्स पर टैप करें और अपने बिल का 10-अंकों का नंबर डालें।",
          },
          {
            stepNumber: 2,
            actionType: "tap",
            targetElement: "Fetch Bill बटन",
            instruction: "सही देय राशि देखने के लिए नीले 'Fetch Bill' बटन पर टैप करें।",
          },
          {
            stepNumber: 3,
            actionType: "verify",
            targetElement: "नाम और बिल राशि",
            instruction: "भुगतान करने से पहले जाँच लें कि आपका नाम और बिल राशि सही हैं।",
          },
        ],
        safetyNote: "भुगतान करने से पहले हमेशा अपना नाम और बिल की राशि अवश्य जाँचें।",
        isDemo: true,
        notice: DEMO_NOTICE.hi,
      },
    };
    return guides[language];
  }

  const generic: Record<LanguageCode, ScreenGuidanceResult> = {
    en: {
      screenSummary: `Demo Mode received screenshot "${fileName}". Live visual inspection of custom screenshots requires GEMINI_API_KEY.`,
      steps: [
        {
          stepNumber: 1,
          actionType: "read",
          targetElement: "Sample Screen Preview",
          instruction: "Use the built-in Sample Payment Screen to see step-by-step screen guidance, or set GEMINI_API_KEY for live analysis of your own screenshot.",
        },
      ],
      safetyNote: "VoiceBridge never guesses buttons that are not visible on your screen.",
      isDemo: true,
      notice: DEMO_NOTICE.en,
    },
    te: {
      screenSummary: `డెమో మోడ్ "${fileName}" స్క్రీన్‌షాట్‌ను స్వీకరించింది. మీ స్వంత స్క్రీన్‌షాట్లను చదవడానికి GEMINI_API_KEY అవసరం.`,
      steps: [
        {
          stepNumber: 1,
          actionType: "read",
          targetElement: "నమూనా స్క్రీన్",
          instruction: "నమూనా బిల్లు పేమెంట్ స్క్రీన్‌ను ఎంచుకుని మార్గదర్శనం చూడండి లేదా లైవ్ AI కోసం GEMINI_API_KEY సెట్ చేయండి.",
        },
      ],
      safetyNote: "స్క్రీన్‌పై కనిపించని బటన్లను వాయిస్‌బ్రిడ్జ్ ఎప్పుడూ ఊహించదు.",
      isDemo: true,
      notice: DEMO_NOTICE.te,
    },
    hi: {
      screenSummary: `डेमो मोड ने स्क्रीनशॉट "${fileName}" प्राप्त किया। कस्टम स्क्रीनशॉट समझने के लिए GEMINI_API_KEY आवश्यक है।`,
      steps: [
        {
          stepNumber: 1,
          actionType: "read",
          targetElement: "नमूना स्क्रीन",
          instruction: "चरण-दर-चरण मार्गदर्शन देखने के लिए बिल्ट-इन नमूना स्क्रीन आज़माएँ, या लाइव AI के लिए GEMINI_API_KEY सेट करें।",
        },
      ],
      safetyNote: "वॉइसब्रिज कभी भी स्क्रीन पर न दिखने वाले बटन का अनुमान नहीं लगाता।",
      isDemo: true,
      notice: DEMO_NOTICE.hi,
    },
  };
  return generic[language];
}

export function demoGenerateTask(goal: string, language: LanguageCode): GuidedTask {
  const titles: Record<LanguageCode, string> = {
    en: `Guided Plan: ${goal}`,
    te: `మార్గదర్శక ప్రణాళిక: ${goal}`,
    hi: `चरणबद्ध योजना: ${goal}`,
  };

  const stepsByLang: Record<LanguageCode, Array<{ title: string; instruction: string }>> = {
    en: [
      { title: "Keep details ready", instruction: "Keep your ID card, phone number, or bill paper next to you before starting." },
      { title: "Open the official page or app", instruction: "Open only the official website or trusted government/service app." },
      { title: "Fill details carefully", instruction: "Enter your details slowly or use VoiceBridge Smart Form Filling to prepare them." },
      { title: "Review before confirming", instruction: "Read every field once more before tapping Submit or Pay." },
    ],
    te: [
      { title: "వివరాలు సిద్ధంగా ఉంచండి", instruction: "ప్రారంభించే ముందు మీ ఫోన్ నంబర్, గుర్తింపు కార్డు లేదా బిల్లు పత్రాన్ని దగ్గర ఉంచుకోండి." },
      { title: "అధికారిక వెబ్‌సైట్ తెరవండి", instruction: "నమ్మకమైన లేదా అధికారిక వెబ్‌సైట్ / యాప్ మాత్రమే తెరవండి." },
      { title: "వివరాలు జాగ్రత్తగా నమోదు చేయండి", instruction: "ప్రతి వివరాన్ని నెమ్మదిగా నమోదు చేయండి లేదా స్మార్ట్ ఫారమ్ ఫిల్లింగ్ ఉపయోగించండి." },
      { title: "సమర్పించే ముందు సరిచూసుకోండి", instruction: "సమర్పించు నొక్కే ముందు అన్ని వివరాలు సరైనవో కాదో మళ్ళీ చదవండి." },
    ],
    hi: [
      { title: "जरूरी कागजात पास रखें", instruction: "शुरू करने से पहले अपना फोन नंबर, पहचान पत्र या बिल पास रखें।" },
      { title: "आधिकारिक वेबसाइट या ऐप खोलें", instruction: "केवल आधिकारिक और भरोसेमंद वेबसाइट या ऐप ही खोलें।" },
      { title: "जानकारी ध्यान से भरें", instruction: "सभी विवरण धीरे-धीरे भरें या वॉइसब्रिज स्मार्ट फॉर्म का उपयोग करें।" },
      { title: "पुष्टि करने से पहले जांचें", instruction: "सबमिट या भुगतान दबाने से पहले हर जानकारी दोबारा पढ़ लें।" },
    ],
  };

  return {
    id: `task-${Date.now()}`,
    title: titles[language],
    category: "Everyday Task",
    language,
    updatedAt: new Date().toISOString(),
    isDemo: true,
    steps: stepsByLang[language].map((s, idx) => ({
      id: `step-${idx + 1}`,
      title: s.title,
      instruction: s.instruction,
      completed: false,
    })),
  };
}

export function demoExtractFormValues(
  spokenText: string,
  fieldIds: string[],
  activeFieldId?: string
): { extracted: Record<string, string>; reply: string; isDemo: true } {
  const cleaned = spokenText.trim();
  const extracted: Record<string, string> = {};

  if (activeFieldId && cleaned) {
    extracted[activeFieldId] = cleaned;
  } else {
    const phoneMatch = cleaned.match(/\b\d{10}\b/);
    if (phoneMatch && fieldIds.includes("phone")) {
      extracted.phone = phoneMatch[0];
    }
    if (fieldIds.includes("fullName") && !phoneMatch && cleaned.length > 1) {
      extracted.fullName = cleaned;
    }
  }

  return {
    extracted,
    reply: cleaned
      ? `Captured "${cleaned}". Please review the field before confirming.`
      : "No speech detected. Please try speaking or typing again.",
    isDemo: true,
  };
}
