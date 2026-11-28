import type { FeatureAreaId, LanguageCode } from "../types/voicebridge";

export interface UIStrings {
  brandName: string;
  tagline: string;
  themeLabel: string;
  nav: {
    dashboard: string;
    assistant: string;
    translate: string;
    documents: string;
    forms: string;
    speakNow: string;
  };
  languages: Record<LanguageCode, { name: string; native: string; short: string }>;
  modeBanner: {
    demoTitle: string;
    demoBody: string;
    liveTitle: string;
    liveBody: string;
  };
  mic: {
    tapToSpeak: string;
    listening: string;
    stopListening: string;
    unsupported: string;
    permissionDenied: string;
    readAloud: string;
    stopReading: string;
    speakOrTypeHint: string;
  };
  dashboard: {
    heroTitle: string;
    heroSubtitle: string;
    quickVoiceLabel: string;
    sevenAreasHeading: string;
    sevenAreasSubheading: string;
    openArea: string;
    resumeBannerTitle: string;
    resumeBannerAction: string;
  };
  features: Record<
    FeatureAreaId,
    {
      title: string;
      shortTitle: string;
      description: string;
    }
  >;
  assistant: {
    title: string;
    subtitle: string;
    placeholder: string;
    send: string;
    clearChat: string;
    samplePromptsTitle: string;
    samples: string[];
    openSuggestedTool: string;
  };
  translate: {
    title: string;
    subtitle: string;
    fromLabel: string;
    toLabel: string;
    swap: string;
    inputPlaceholder: string;
    translateBtn: string;
    translating: string;
    resultLabel: string;
    copy: string;
    copied: string;
    quickPhrases: string[];
  };
  documents: {
    title: string;
    subtitle: string;
    uploadLabel: string;
    uploadHint: string;
    useSampleBill: string;
    sampleLoaded: string;
    questionLabel: string;
    questionPlaceholder: string;
    analyzeBtn: string;
    analyzing: string;
    summaryTitle: string;
    answerTitle: string;
    keyFactsTitle: string;
    nextActionTitle: string;
    groundingNote: string;
  };
  screen: {
    title: string;
    subtitle: string;
    uploadLabel: string;
    uploadHint: string;
    useSampleScreen: string;
    questionLabel: string;
    questionPlaceholder: string;
    analyzeBtn: string;
    analyzing: string;
    summaryTitle: string;
    stepsTitle: string;
    safetyTitle: string;
  };
  tasks: {
    title: string;
    subtitle: string;
    createLabel: string;
    createPlaceholder: string;
    createBtn: string;
    creating: string;
    presetsTitle: string;
    stepsCompleted: string;
    resetTask: string;
    savedNotice: string;
  };
  forms: {
    title: string;
    subtitle: string;
    chooseTemplate: string;
    voiceStepTitle: string;
    speakAnswerBtn: string;
    applyTextBtn: string;
    voiceInputPlaceholder: string;
    reviewTitle: string;
    reviewSubtitle: string;
    confirmCheckbox: string;
    confirmSubmitBtn: string;
    saveDraftBtn: string;
    draftSavedSuccess: string;
    confirmedSuccess: string;
    requiredWarning: string;
    neverAutoSubmitNote: string;
  };
  progress: {
    title: string;
    subtitle: string;
    savedTasksTitle: string;
    savedFormsTitle: string;
    recentTranslationsTitle: string;
    recentDocsTitle: string;
    emptyTitle: string;
    emptyBody: string;
    continueBtn: string;
    deleteBtn: string;
    clearAllBtn: string;
    statusDraft: string;
    statusConfirmed: string;
  };
  common: {
    backToDashboard: string;
    loading: string;
    errorTitle: string;
    demoBadgeText: string;
    liveBadgeText: string;
  };
}

export const UI_STRINGS: Record<LanguageCode, UIStrings> = {
  en: {
    brandName: "VoiceBridge",
    tagline: "Your Voice, Your Bridge to the Digital World",
    themeLabel: "Everyday Access",
    nav: {
      dashboard: "Dashboard",
      assistant: "Assistant",
      translate: "Translate",
      documents: "Documents",
      forms: "Forms",
      speakNow: "Speak Now",
    },
    languages: {
      en: { name: "English", native: "English", short: "EN" },
      te: { name: "Telugu", native: "తెలుగు", short: "తె" },
      hi: { name: "Hindi", native: "हिन्दी", short: "हि" },
    },
    modeBanner: {
      demoTitle: "Demo Mode Active",
      demoBody:
        "No GEMINI_API_KEY is configured on the server, so built-in sample responses are active. Voice dictation, language switching, task saving, and form review work locally. Set GEMINI_API_KEY in the server environment to enable live AI reading of custom files and screenshots.",
      liveTitle: "Live AI Connected",
      liveBody:
        "Full multilingual AI guidance is active for voice conversations, live translation, PDF/image document reading, and screen guidance.",
    },
    mic: {
      tapToSpeak: "Tap Microphone to Speak",
      listening: "Listening... Speak clearly now",
      stopListening: "Tap to Stop",
      unsupported: "Voice input is not supported in this browser. You can type your message below.",
      permissionDenied: "Microphone permission was blocked. Please allow mic access or type below.",
      readAloud: "Listen",
      stopReading: "Stop Audio",
      speakOrTypeHint: "Tap the large microphone button or type in Telugu, English, or Hindi.",
    },
    dashboard: {
      heroTitle: "Everyday Digital Help, Guided by Your Voice",
      heroSubtitle:
        "Speak in Telugu, English, or Hindi to understand documents, navigate confusing screens, translate messages, and fill out forms safely.",
      quickVoiceLabel: "Tap to ask VoiceBridge anything",
      sevenAreasHeading: "7 Ways VoiceBridge Helps You",
      sevenAreasSubheading: "Choose any everyday tool below. Everything saves automatically so you can continue anytime.",
      openArea: "Open Tool",
      resumeBannerTitle: "You have saved progress waiting",
      resumeBannerAction: "Continue Saved Work",
    },
    features: {
      dashboard: {
        title: "Home Dashboard",
        shortTitle: "Home",
        description: "Overview of all seven everyday digital access tools.",
      },
      assistant: {
        title: "1. Multilingual Voice Assistant",
        shortTitle: "Voice Assistant",
        description: "Ask questions by voice or text in Telugu, English, or Hindi and hear simple spoken replies.",
      },
      translate: {
        title: "2. Live Translation",
        shortTitle: "Translate",
        description: "Translate between Telugu, English, and Hindi instantly with one-tap voice playback.",
      },
      documents: {
        title: "3. Smart Document Reader",
        shortTitle: "Documents",
        description: "Upload a bill, letter, or PDF and ask questions for simple, accurate explanations.",
      },
      screen: {
        title: "4. Screen Guidance",
        shortTitle: "Screen Guide",
        description: "Upload a screenshot of any website or app to learn exactly what to click or type.",
      },
      tasks: {
        title: "5. Smart Task Assistant",
        shortTitle: "Tasks",
        description: "Follow calm, step-by-step checklists for everyday tasks like bills and bookings.",
      },
      forms: {
        title: "6. Smart Form Filling",
        shortTitle: "Forms",
        description: "Answer simple questions by voice to fill forms, then review carefully before confirming.",
      },
      progress: {
        title: "7. Saved Progress",
        shortTitle: "Saved Work",
        description: "Resume saved checklists, form drafts, translations, and document notes later.",
      },
    },
    assistant: {
      title: "Multilingual Voice Assistant",
      subtitle: "Speak or type in Telugu, English, or Hindi. VoiceBridge responds clearly in your selected language.",
      placeholder: "Type or speak your question...",
      send: "Ask VoiceBridge",
      clearChat: "New Conversation",
      samplePromptsTitle: "Try asking",
      samples: [
        "How do I pay my electricity bill safely?",
        "Help me book a doctor appointment",
        "I have a letter I cannot understand",
      ],
      openSuggestedTool: "Open Recommended Tool",
    },
    translate: {
      title: "Live Translation",
      subtitle: "Translate everyday speech or text cleanly between Telugu, English, and Hindi.",
      fromLabel: "From",
      toLabel: "To",
      swap: "Swap Languages",
      inputPlaceholder: "Speak using the mic or type text here...",
      translateBtn: "Translate Now",
      translating: "Translating...",
      resultLabel: "Translated Message",
      copy: "Copy Text",
      copied: "Copied",
      quickPhrases: [
        "Hello, how can I help you today?",
        "Please help me pay my electricity bill.",
        "I want to book a doctor appointment for tomorrow morning.",
        "Where should I click next on this screen?",
      ],
    },
    documents: {
      title: "Smart Document Reader",
      subtitle: "Upload a PDF or photo of any bill, prescription, or notice. VoiceBridge explains only what is on the page.",
      uploadLabel: "Upload PDF or Photo",
      uploadHint: "Supports PDF, PNG, JPG, or WEBP up to 15 MB",
      useSampleBill: "Load Sample Electricity Bill",
      sampleLoaded: "Sample Electricity Bill Loaded",
      questionLabel: "What would you like to know about this document?",
      questionPlaceholder: "e.g., How much do I need to pay and by what date?",
      analyzeBtn: "Explain Document",
      analyzing: "Reading document...",
      summaryTitle: "Simple Summary",
      answerTitle: "Answer to Your Question",
      keyFactsTitle: "Facts Found in Document",
      nextActionTitle: "Recommended Next Step",
      groundingNote: "Grounded check: VoiceBridge reports only visible details and never invents numbers or dates.",
    },
    screen: {
      title: "Screen Guidance",
      subtitle: "Stuck on a website or app? Upload a screenshot and get clear instructions on where to tap or type.",
      uploadLabel: "Upload Screen Photo or Screenshot",
      uploadHint: "Supports PNG, JPG, or WEBP screenshots",
      useSampleScreen: "Load Sample Bill Portal Screen",
      questionLabel: "What are you trying to do on this screen?",
      questionPlaceholder: "e.g., Where do I enter my bill number?",
      analyzeBtn: "Guide Me on This Screen",
      analyzing: "Inspecting screen...",
      summaryTitle: "What This Screen Shows",
      stepsTitle: "What To Do Step by Step",
      safetyTitle: "Safety Reminder",
    },
    tasks: {
      title: "Smart Task Assistant",
      subtitle: "Pick a common digital task or create your own step-by-step guide. Progress saves automatically.",
      createLabel: "Create a custom step-by-step guide",
      createPlaceholder: "e.g., Check train ticket PNR status",
      createBtn: "Create Guide",
      creating: "Building steps...",
      presetsTitle: "Everyday Guided Checklists",
      stepsCompleted: "steps completed",
      resetTask: "Reset Steps",
      savedNotice: "Saved automatically to your device",
    },
    forms: {
      title: "Smart Form Filling",
      subtitle: "Speak your answers one field at a time. You always review and confirm before anything is submitted.",
      chooseTemplate: "Choose a form",
      voiceStepTitle: "Speak or type for the highlighted field",
      speakAnswerBtn: "Speak Answer",
      applyTextBtn: "Fill Field",
      voiceInputPlaceholder: "Speak via mic or type value for this field...",
      reviewTitle: "Review Your Answers",
      reviewSubtitle: "Check every detail below. Edit any box directly if needed.",
      confirmCheckbox: "I have reviewed every field above and confirm the details are accurate.",
      confirmSubmitBtn: "Confirm & Complete Form",
      saveDraftBtn: "Save Draft for Later",
      draftSavedSuccess: "Form draft saved. You can finish it anytime from Saved Progress.",
      confirmedSuccess: "Form confirmed and saved to your completed records.",
      requiredWarning: "Please fill all required fields and check the confirmation box first.",
      neverAutoSubmitNote: "Safety guarantee: VoiceBridge never submits a form automatically without your explicit confirmation.",
    },
    progress: {
      title: "Saved Progress & History",
      subtitle: "Continue checklists, form drafts, translations, and document explanations right where you left off.",
      savedTasksTitle: "Saved Task Checklists",
      savedFormsTitle: "Form Drafts & Confirmed Forms",
      recentTranslationsTitle: "Recent Translations",
      recentDocsTitle: "Document Explanations",
      emptyTitle: "No saved items yet",
      emptyBody: "Start a task checklist, save a form draft, translate a phrase, or read a document to see it saved here.",
      continueBtn: "Continue",
      deleteBtn: "Remove",
      clearAllBtn: "Clear All Saved Data",
      statusDraft: "Draft — Needs Review",
      statusConfirmed: "Confirmed",
    },
    common: {
      backToDashboard: "All Tools",
      loading: "Working on it...",
      errorTitle: "Something went wrong",
      demoBadgeText: "Demo Mode",
      liveBadgeText: "Live AI",
    },
  },

  te: {
    brandName: "VoiceBridge",
    tagline: "మీ గొంతు, డిజిటల్ ప్రపంచానికి మీ వారధి",
    themeLabel: "రోజువారీ డిజిటల్ సహాయం",
    nav: {
      dashboard: "డ్యాష్‌బోర్డ్",
      assistant: "సహాయకుడు",
      translate: "అనువాదం",
      documents: "డాక్యుమెంట్లు",
      forms: "ఫారమ్‌లు",
      speakNow: "మాట్లాడండి",
    },
    languages: {
      en: { name: "English", native: "English", short: "EN" },
      te: { name: "Telugu", native: "తెలుగు", short: "తె" },
      hi: { name: "Hindi", native: "हिन्दी", short: "हि" },
    },
    modeBanner: {
      demoTitle: "డెమో మోడ్ యాక్టివ్",
      demoBody:
        "సర్వర్‌లో GEMINI_API_KEY సెట్ చేయబడలేదు, కాబట్టి నమూనా సమాధానాలు పనిచేస్తున్నాయి. వాయిస్ టైపింగ్, భాషా మార్పు, టాస్క్ సేవింగ్ మరియు ఫారమ్ సమీక్ష పూర్తిగా పనిచేస్తాయి. మీ స్వంత ఫైళ్లను చదవడానికి GEMINI_API_KEY ని సెట్ చేయండి.",
      liveTitle: "లైవ్ AI కనెక్ట్ అయింది",
      liveBody:
        "తెలుగు, ఇంగ్లీష్ మరియు హిందీలో వాయిస్ సహాయం, అనువాదం, డాక్యుమెంట్ రీడర్ మరియు స్క్రీన్ గైడెన్స్ పూర్తిగా అందుబాటులో ఉన్నాయి.",
    },
    mic: {
      tapToSpeak: "మాట్లాడటానికి మైక్ నొక్కండి",
      listening: "వింటున్నాను... స్పష్టంగా మాట్లాడండి",
      stopListening: "ఆపడానికి నొక్కండి",
      unsupported: "ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ లేదు. దయచేసి క్రింద టైప్ చేయండి.",
      permissionDenied: "మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. దయచేసి అనుమతి ఇవ్వండి లేదా టైప్ చేయండి.",
      readAloud: "వినండి",
      stopReading: "ఆపండి",
      speakOrTypeHint: "పెద్ద మైక్రోఫోన్ బటన్ నొక్కండి లేదా తెలుగు, ఇంగ్లీష్, హిందీలో టైప్ చేయండి.",
    },
    dashboard: {
      heroTitle: "మీ గొంతుతో సులభమైన డిజిటల్ సహాయం",
      heroSubtitle:
        "పత్రాలను అర్థం చేసుకోవడానికి, వెబ్‌సైట్ స్క్రీన్లపై మార్గదర్శనం పొందడానికి, అనువాదం చేయడానికి మరియు ఫారమ్‌లు నింపడానికి తెలుగు, ఇంగ్లీష్ లేదా హిందీలో మాట్లాడండి.",
      quickVoiceLabel: "వాయిస్‌బ్రిడ్జ్‌ను ఏదైనా అడగడానికి నొక్కండి",
      sevenAreasHeading: "వాయిస్‌బ్రిడ్జ్ సహాయం చేసే 7 మార్గాలు",
      sevenAreasSubheading: "క్రింది ఏదైనా సాధనాన్ని ఎంచుకోండి. మీ పురోగతి ఆటోమేటిక్‌గా సేవ్ అవుతుంది.",
      openArea: "తెరవండి",
      resumeBannerTitle: "మీరు సేవ్ చేసిన పని సిద్ధంగా ఉంది",
      resumeBannerAction: "సేవ్ చేసిన పనిని కొనసాగించండి",
    },
    features: {
      dashboard: {
        title: "హోమ్ డ్యాష్‌బోర్డ్",
        shortTitle: "హోమ్",
        description: "అన్ని ఏడు రోజువారీ డిజిటల్ సాధనాల వివరాలు.",
      },
      assistant: {
        title: "1. బహుభాషా వాయిస్ అసిస్టెంట్",
        shortTitle: "సహాయకుడు",
        description: "తెలుగు, ఇంగ్లీష్ లేదా హిందీలో మాట్లాడి లేదా టైప్ చేసి సులభమైన సమాధానాలు వినండి.",
      },
      translate: {
        title: "2. లైవ్ అనువాదం",
        shortTitle: "అనువాదం",
        description: "తెలుగు, ఇంగ్లీష్ మరియు హిందీ మధ్య తక్షణమే అనువదించి ఆడియోలో వినండి.",
      },
      documents: {
        title: "3. స్మార్ట్ డాక్యుమెంట్ రీడర్",
        shortTitle: "డాక్యుమెంట్లు",
        description: "బిల్లు, లేఖ లేదా PDF అప్‌లోడ్ చేసి సులభమైన తెలుగులో వివరణ పొందండి.",
      },
      screen: {
        title: "4. స్క్రీన్ గైడెన్స్",
        shortTitle: "స్క్రీన్ గైడ్",
        description: "వెబ్‌సైట్ స్క్రీన్‌షాట్ అప్‌లోడ్ చేసి ఎక్కడ క్లిక్ చేయాలో తెలుసుకోండి.",
      },
      tasks: {
        title: "5. స్మార్ట్ టాస్క్ అసిస్టెంట్",
        shortTitle: "టాస్క్‌లు",
        description: "బిల్లుల చెల్లింపు లేదా బుకింగ్ కోసం దశలవారీ జాబితాను అనుసరించండి.",
      },
      forms: {
        title: "6. స్మార్ట్ ఫారమ్ ఫిల్లింగ్",
        shortTitle: "ఫారమ్‌లు",
        description: "మాట్లాడుతూ ఫారమ్‌లు నింపండి. సమర్పించే ముందు మీరే సరిచూసి నిర్ధారించండి.",
      },
      progress: {
        title: "7. సేవ్ చేసిన పురోగతి",
        shortTitle: "సేవ్ చేసినవి",
        description: "మీరు ఆపిన దగ్గరి నుండి టాస్క్‌లు, ఫారమ్ డ్రాఫ్ట్‌లు మరియు అనువాదాలను కొనసాగించండి.",
      },
    },
    assistant: {
      title: "బహుభాషా వాయిస్ అసిస్టెంట్",
      subtitle: "తెలుగు, ఇంగ్లీష్ లేదా హిందీలో మాట్లాడండి లేదా టైప్ చేయండి.",
      placeholder: "మీ ప్రశ్నను టైప్ చేయండి లేదా మాట్లాడండి...",
      send: "అడగండి",
      clearChat: "కొత్త సంభాషణ",
      samplePromptsTitle: "ఇవి అడిగి చూడండి",
      samples: [
        "నా కరెంట్ బిల్లు సురక్షితంగా ఎలా చెల్లించాలి?",
        "డాక్టర్ అపాయింట్‌మెంట్ బుక్ చేయడానికి సహాయం చేయండి",
        "నా దగ్గర అర్థం కాని లేఖ ఉంది",
      ],
      openSuggestedTool: "సూచించిన సాధనాన్ని తెరవండి",
    },
    translate: {
      title: "లైవ్ అనువాదం",
      subtitle: "తెలుగు, ఇంగ్లీష్ మరియు హిందీ మధ్య సులభంగా అనువదించండి.",
      fromLabel: "నుండి",
      toLabel: "కు",
      swap: "భాషలు మార్చండి",
      inputPlaceholder: "మైక్‌తో మాట్లాడండి లేదా ఇక్కడ టైప్ చేయండి...",
      translateBtn: "అనువదించండి",
      translating: "అనువదిస్తోంది...",
      resultLabel: "అనువాద ఫలితం",
      copy: "కాపీ చేయండి",
      copied: "కాపీ అయింది",
      quickPhrases: [
        "నమస్కారం, ఈ రోజు నేను మీకు ఎలా సహాయం చేయగలను?",
        "దయచేసి నా కరెంట్ బిల్లు చెల్లించడానికి సహాయం చేయండి.",
        "నేను రేపు ఉదయం డాక్టర్ అపాయింట్‌మెంట్ బుక్ చేయాలనుకుంటున్నాను.",
        "ఈ స్క్రీన్‌పై నేను తర్వాత ఎక్కడ క్లిక్ చేయాలి?",
      ],
    },
    documents: {
      title: "స్మార్ట్ డాక్యుమెంట్ రీడర్",
      subtitle: "బిల్లు లేదా PDF ఫోటోను అప్‌లోడ్ చేయండి. పత్రంలో ఉన్న సమాచారాన్ని మాత్రమే సులభంగా వివరిస్తాము.",
      uploadLabel: "PDF లేదా ఫోటో అప్‌లోడ్ చేయండి",
      uploadHint: "PDF, PNG, JPG ఫైళ్లు (15 MB వరకు)",
      useSampleBill: "నమూనా కరెంట్ బిల్లు లోడ్ చేయండి",
      sampleLoaded: "నమూనా కరెంట్ బిల్లు లోడ్ అయింది",
      questionLabel: "ఈ పత్రం గురించి మీరు ఏమి తెలుసుకోవాలనుకుంటున్నారు?",
      questionPlaceholder: "ఉదా: నేను ఎంత డబ్బు చెల్లించాలి, చివరి తేదీ ఏది?",
      analyzeBtn: "పత్రాన్ని వివరించండి",
      analyzing: "పత్రాన్ని చదువుతోంది...",
      summaryTitle: "సరళమైన సారాంశం",
      answerTitle: "మీ ప్రశ్నకు సమాధానం",
      keyFactsTitle: "పత్రంలో ఉన్న ముఖ్య వివరాలు",
      nextActionTitle: "తదుపరి దశ",
      groundingNote: "భద్రత: పత్రంలో కనిపించే వివరాలను మాత్రమే చూపుతాము, ఏ సమాచారాన్ని ఊహించము.",
    },
    screen: {
      title: "స్క్రీన్ గైడెన్స్",
      subtitle: "వెబ్‌సైట్‌లో ఎక్కడ నొక్కాలో అర్థం కావడం లేదా? స్క్రీన్‌షాట్ అప్‌లోడ్ చేయండి.",
      uploadLabel: "స్క్రీన్‌షాట్ అప్‌లోడ్ చేయండి",
      uploadHint: "PNG లేదా JPG స్క్రీన్‌షాట్లు",
      useSampleScreen: "నమూనా బిల్లు స్క్రీన్ లోడ్ చేయండి",
      questionLabel: "ఈ స్క్రీన్‌పై మీరు ఏమి చేయాలనుకుంటున్నారు?",
      questionPlaceholder: "ఉదా: నా కన్స్యూమర్ నంబర్ ఎక్కడ టైప్ చేయాలి?",
      analyzeBtn: "స్క్రీన్ మార్గదర్శనం పొందండి",
      analyzing: "స్క్రీన్‌ను పరిశీలిస్తోంది...",
      summaryTitle: "ఈ స్క్రీన్ ఏమి చూపుతోంది",
      stepsTitle: "దశలవారీగా ఏమి చేయాలి",
      safetyTitle: "జాగ్రత్త సూచన",
    },
    tasks: {
      title: "స్మార్ట్ టాస్క్ అసిస్టెంట్",
      subtitle: "రోజువారీ పనుల కోసం సులభమైన చెక్‌లిస్ట్‌ను ఎంచుకోండి లేదా కొత్తది సృష్టించండి.",
      createLabel: "కొత్త దశలవారీ గైడ్ సృష్టించండి",
      createPlaceholder: "ఉదా: రైలు టికెట్ PNR స్టేటస్ చూడటం",
      createBtn: "గైడ్ తయారు చేయండి",
      creating: "దశలు తయారు చేస్తోంది...",
      presetsTitle: "రోజువారీ మార్గదర్శక జాబితాలు",
      stepsCompleted: "దశలు పూర్తయ్యాయి",
      resetTask: "మళ్ళీ ప్రారంభించండి",
      savedNotice: "మీ పరికరంలో ఆటోమేటిక్‌గా సేవ్ చేయబడింది",
    },
    forms: {
      title: "స్మార్ట్ ఫారమ్ ఫిల్లింగ్",
      subtitle: "మీ గొంతుతో సమాధానాలు చెప్పండి. మీరు నిర్ధారించే వరకు ఏ ఫారమ్ సమర్పించబడదు.",
      chooseTemplate: "ఫారమ్‌ను ఎంచుకోండి",
      voiceStepTitle: "ఎంచుకున్న బాక్స్ కోసం మాట్లాడండి లేదా టైప్ చేయండి",
      speakAnswerBtn: "సమాధానం చెప్పండి",
      applyTextBtn: "వివరం నింపండి",
      voiceInputPlaceholder: "మైక్‌తో మాట్లాడండి లేదా విలువను టైప్ చేయండి...",
      reviewTitle: "మీ వివరాలను సరిచూసుకోండి",
      reviewSubtitle: "క్రింది ప్రతి సమాచారాన్ని తనిఖీ చేయండి. అవసరమైతే మార్చుకోవచ్చు.",
      confirmCheckbox: "పై వివరాలన్నీ నేను చదివి సరిచూశాను మరియు ఇవి సరైనవని నిర్ధారిస్తున్నాను.",
      confirmSubmitBtn: "నిర్ధారించి పూర్తి చేయండి",
      saveDraftBtn: "డ్రాఫ్ట్‌గా సేవ్ చేయండి",
      draftSavedSuccess: "డ్రాఫ్ట్ సేవ్ చేయబడింది. తర్వాత ఎప్పుడైనా పూర్తి చేయవచ్చు.",
      confirmedSuccess: "ఫారమ్ నిర్ధారించబడింది మరియు సేవ్ చేయబడింది.",
      requiredWarning: "దయచేసి అవసరమైన వివరాలన్నీ నింపి, నిర్ధారణ బాక్స్‌ను టిక్ చేయండి.",
      neverAutoSubmitNote: "భద్రత: మీ అనుమతి లేకుండా ఏ ఫారమ్ ఆటోమేటిక్‌గా సమర్పించబడదు.",
    },
    progress: {
      title: "సేవ్ చేసిన పురోగతి",
      subtitle: "మీరు గతంలో ప్రారంభించిన టాస్క్‌లు, ఫారమ్ డ్రాఫ్ట్‌లు మరియు పత్రాలను ఇక్కడ నుండి కొనసాగించండి.",
      savedTasksTitle: "సేవ్ చేసిన టాస్క్ జాబితాలు",
      savedFormsTitle: "ఫారమ్ డ్రాఫ్ట్‌లు & పూర్తయినవి",
      recentTranslationsTitle: "ఇటీవలి అనువాదాలు",
      recentDocsTitle: "డాక్యుమెంట్ వివరణలు",
      emptyTitle: "ఇంకా సేవ్ చేసినవి ఏవీ లేవు",
      emptyBody: "టాస్క్ ప్రారంభించండి, ఫారమ్ సేవ్ చేయండి లేదా అనువాదం చేయండి — అవి ఇక్కడ కనిపిస్తాయి.",
      continueBtn: "కొనసాగించండి",
      deleteBtn: "తొలగించండి",
      clearAllBtn: "అన్నీ తొలగించండి",
      statusDraft: "డ్రాఫ్ట్ — సమీక్ష అవసరం",
      statusConfirmed: "నిర్ధారించబడింది",
    },
    common: {
      backToDashboard: "అన్ని సాధనాలు",
      loading: "ప్రాసెస్ చేస్తోంది...",
      errorTitle: "లోపం జరిగింది",
      demoBadgeText: "డెమో మోడ్",
      liveBadgeText: "లైవ్ AI",
    },
  },

  hi: {
    brandName: "VoiceBridge",
    tagline: "आपकी आवाज़, डिजिटल दुनिया से आपका पुल",
    themeLabel: "रोज़मर्रा की डिजिटल मदद",
    nav: {
      dashboard: "डैशबोर्ड",
      assistant: "सहायक",
      translate: "अनुवाद",
      documents: "दस्तावेज़",
      forms: "फॉर्म",
      speakNow: "अभी बोलें",
    },
    languages: {
      en: { name: "English", native: "English", short: "EN" },
      te: { name: "Telugu", native: "తెలుగు", short: "తె" },
      hi: { name: "Hindi", native: "हिन्दी", short: "हि" },
    },
    modeBanner: {
      demoTitle: "डेमो मोड सक्रिय",
      demoBody:
        "सर्वर पर GEMINI_API_KEY सेट नहीं है, इसलिए बिल्ट-इन नमूना उत्तर चल रहे हैं। आवाज़ से लिखना, भाषा बदलना, कार्य सहेजना और फॉर्म समीक्षा पूरी तरह काम करते हैं। कस्टम फ़ाइलों के लिए GEMINI_API_KEY सेट करें।",
      liveTitle: "लाइव AI जुड़ा हुआ है",
      liveBody:
        "तेलुगु, अंग्रेजी और हिंदी में आवाज़ सहायता, अनुवाद, PDF/फ़ोटो दस्तावेज़ रीडर और स्क्रीन मार्गदर्शन सक्रिय है।",
    },
    mic: {
      tapToSpeak: "बोलने के लिए माइक दबाएँ",
      listening: "सुन रहा हूँ... साफ़ बोलें",
      stopListening: "रोकने के लिए दबाएँ",
      unsupported: "इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है। कृपया नीचे टाइप करें।",
      permissionDenied: "माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया अनुमति दें या नीचे टाइप करें।",
      readAloud: "सुनें",
      stopReading: "आवाज़ रोकें",
      speakOrTypeHint: "बड़ा माइक बटन दबाएँ या तेलुगु, अंग्रेजी या हिंदी में टाइप करें।",
    },
    dashboard: {
      heroTitle: "आपकी आवाज़ से आसान डिजिटल सहायता",
      heroSubtitle:
        "दस्तावेज़ समझने, वेबसाइट स्क्रीन पर सही बटन खोजने, अनुवाद करने और सुरक्षित रूप से फॉर्म भरने के लिए तेलुगु, अंग्रेजी या हिंदी में बोलें।",
      quickVoiceLabel: "वॉइसब्रिज से कुछ भी पूछने के लिए दबाएँ",
      sevenAreasHeading: "वॉइसब्रिज के 7 उपयोगी उपकरण",
      sevenAreasSubheading: "नीचे से कोई भी टूल चुनें। आपका काम अपने आप सेव होता है ताकि आप बाद में जारी रख सकें।",
      openArea: "खोलें",
      resumeBannerTitle: "आपका सेव किया हुआ काम तैयार है",
      resumeBannerAction: "पिछला काम जारी रखें",
    },
    features: {
      dashboard: {
        title: "मुख्य डैशबोर्ड",
        shortTitle: "होम",
        description: "सभी सात डिजिटल सहायता उपकरणों का अवलोकन।",
      },
      assistant: {
        title: "1. बहुभाषी वॉइस सहायक",
        shortTitle: "सहायक",
        description: "तेलुगु, अंग्रेजी या हिंदी में बोलकर या लिखकर सरल उत्तर सुनें।",
      },
      translate: {
        title: "2. लाइव अनुवाद",
        shortTitle: "अनुवाद",
        description: "तेलुगु, अंग्रेजी और हिंदी के बीच तुरंत अनुवाद करें और सुनें।",
      },
      documents: {
        title: "3. स्मार्ट दस्तावेज़ रीडर",
        shortTitle: "दस्तावेज़",
        description: "बिल, पत्र या PDF अपलोड करें और सरल भाषा में सवाल पूछें।",
      },
      screen: {
        title: "4. स्क्रीन मार्गदर्शन",
        shortTitle: "स्क्रीन गाइड",
        description: "किसी वेबसाइट का स्क्रीनशॉट अपलोड करें और जानें कि कहाँ क्लिक या टाइप करना है।",
      },
      tasks: {
        title: "5. स्मार्ट कार्य सहायक",
        shortTitle: "कार्य",
        description: "बिल भरने या बुकिंग जैसे रोज़मर्रा के कामों के लिए आसान चेकलिस्ट का पालन करें।",
      },
      forms: {
        title: "6. स्मार्ट फॉर्म फिलिंग",
        shortTitle: "फॉर्म",
        description: "बोलकर फॉर्म भरें। पुष्टि करने से पहले हमेशा हर जानकारी जांचें।",
      },
      progress: {
        title: "7. सहेजी गई प्रगति",
        shortTitle: "सहेजा गया",
        description: "अधूरे कार्य, फॉर्म ड्राफ्ट, अनुवाद और दस्तावेज़ नोट्स बाद में जारी रखें।",
      },
    },
    assistant: {
      title: "बहुभाषी वॉइस सहायक",
      subtitle: "तेलुगु, अंग्रेजी या हिंदी में बोलें या लिखें।",
      placeholder: "अपना सवाल लिखें या बोलें...",
      send: "वॉइसब्रिज से पूछें",
      clearChat: "नई बातचीत",
      samplePromptsTitle: "इन्हें पूछकर देखें",
      samples: [
        "बिजली का बिल सुरक्षित रूप से कैसे भरें?",
        "डॉक्टर अपॉइंटमेंट बुक करने में मदद करें",
        "मेरे पास एक पत्र है जो समझ नहीं आ रहा",
      ],
      openSuggestedTool: "सुझाया गया टूल खोलें",
    },
    translate: {
      title: "लाइव अनुवाद",
      subtitle: "तेलुगु, अंग्रेजी और हिंदी के बीच बोलकर या लिखकर अनुवाद करें।",
      fromLabel: "से",
      toLabel: "में",
      swap: "भाषा बदलें",
      inputPlaceholder: "माइक से बोलें या यहाँ लिखें...",
      translateBtn: "अनुवाद करें",
      translating: "अनुवाद हो रहा है...",
      resultLabel: "अनुवादित संदेश",
      copy: "कॉपी करें",
      copied: "कॉपी हो गया",
      quickPhrases: [
        "नमस्ते, आज मैं आपकी क्या मदद कर सकता हूँ?",
        "कृपया मेरा बिजली का बिल भरने में मदद करें।",
        "मैं कल सुबह के लिए डॉक्टर का अपॉइंटमेंट बुक करना चाहता हूँ।",
        "मुझे इस स्क्रीन पर आगे कहाँ क्लिक करना चाहिए?",
      ],
    },
    documents: {
      title: "स्मार्ट दस्तावेज़ रीडर",
      subtitle: "बिल, पर्चे या PDF की फ़ोटो अपलोड करें। हम केवल कागज़ पर लिखी सही जानकारी सरल शब्दों में समझाते हैं।",
      uploadLabel: "PDF या फ़ोटो अपलोड करें",
      uploadHint: "PDF, PNG, JPG या WEBP (15 MB तक)",
      useSampleBill: "नमूना बिजली बिल लोड करें",
      sampleLoaded: "नमूना बिजली बिल लोड हो गया",
      questionLabel: "आप इस दस्तावेज़ के बारे में क्या जानना चाहते हैं?",
      questionPlaceholder: "जैसे: मुझे कितने पैसे और किस तारीख तक भरने हैं?",
      analyzeBtn: "दस्तावेज़ समझाएँ",
      analyzing: "दस्तावेज़ पढ़ा जा रहा है...",
      summaryTitle: "सरल सारांश",
      answerTitle: "आपके सवाल का जवाब",
      keyFactsTitle: "दस्तावेज़ में मिली जानकारी",
      nextActionTitle: "अगला कदम",
      groundingNote: "सुरक्षा जाँच: वॉइसब्रिज केवल दस्तावेज़ में दिख रही जानकारी बताता है, कुछ भी मन से नहीं जोड़ता।",
    },
    screen: {
      title: "स्क्रीन मार्गदर्शन",
      subtitle: "वेबसाइट या ऐप पर अटक गए हैं? स्क्रीनशॉट अपलोड करें और सही बटन या बॉक्स जानें।",
      uploadLabel: "स्क्रीनशॉट अपलोड करें",
      uploadHint: "PNG, JPG या WEBP स्क्रीनशॉट",
      useSampleScreen: "नमूना बिल पोर्टल स्क्रीन लोड करें",
      questionLabel: "आप इस स्क्रीन पर क्या करना चाहते हैं?",
      questionPlaceholder: "जैसे: कंज्यूमर नंबर कहाँ लिखना है?",
      analyzeBtn: "स्क्रीन पर मार्गदर्शन पाएँ",
      analyzing: "स्क्रीन जाँची जा रही है...",
      summaryTitle: "यह स्क्रीन क्या दिखाती है",
      stepsTitle: "क्रम से क्या करें",
      safetyTitle: "सुरक्षा सलाह",
    },
    tasks: {
      title: "स्मार्ट कार्य सहायक",
      subtitle: "रोज़मर्रा के काम की चेकलिस्ट चुनें या नया गाइड बनाएँ। प्रगति अपने आप सेव होती है।",
      createLabel: "नया चरण-दर-चरण गाइड बनाएँ",
      createPlaceholder: "जैसे: ट्रेन टिकट PNR स्टेटस जांचना",
      createBtn: "गाइड बनाएँ",
      creating: "चरण बनाए जा रहे हैं...",
      presetsTitle: "रोज़मर्रा के गाइड",
      stepsCompleted: "चरण पूरे हुए",
      resetTask: "रीसेट करें",
      savedNotice: "आपके डिवाइस पर अपने आप सेव हो गया",
    },
    forms: {
      title: "स्मार्ट फॉर्म फिलिंग",
      subtitle: "एक बार में एक सवाल का जवाब बोलें। आपकी पुष्टि के बिना कोई फॉर्म सबमिट नहीं होता।",
      chooseTemplate: "फॉर्म चुनें",
      voiceStepTitle: "चुने गए बॉक्स के लिए बोलें या लिखें",
      speakAnswerBtn: "जवाब बोलें",
      applyTextBtn: "बॉक्स भरें",
      voiceInputPlaceholder: "माइक से बोलें या यहाँ लिखें...",
      reviewTitle: "अपनी जानकारी जाँचें",
      reviewSubtitle: "नीचे हर बॉक्स को ध्यान से पढ़ें। आप किसी भी जानकारी को बदल सकते हैं।",
      confirmCheckbox: "मैंने ऊपर दी गई सभी जानकारी जाँच ली है और पुष्टि करता हूँ कि यह सही है।",
      confirmSubmitBtn: "पुष्टि करें और पूरा करें",
      saveDraftBtn: "बाद के लिए ड्राफ्ट सेव करें",
      draftSavedSuccess: "ड्राफ्ट सेव हो गया। आप सहेजी गई प्रगति से इसे कभी भी पूरा कर सकते हैं।",
      confirmedSuccess: "फॉर्म की पुष्टि हो गई और रिकॉर्ड में सेव हो गया।",
      requiredWarning: "कृपया सभी आवश्यक बॉक्स भरें और पुष्टि चेकबॉक्स चुनें।",
      neverAutoSubmitNote: "सुरक्षा गारंटी: वॉइसब्रिज आपकी स्पष्ट पुष्टि के बिना कभी भी फॉर्म सबमिट नहीं करता।",
    },
    progress: {
      title: "सहेजी गई प्रगति",
      subtitle: "अधूरे कार्य, फॉर्म ड्राफ्ट, अनुवाद और दस्तावेज़ व्याख्या जहाँ छोड़ी थी वहीं से जारी रखें।",
      savedTasksTitle: "सहेजी गई कार्य सूची",
      savedFormsTitle: "फॉर्म ड्राफ्ट और पूर्ण फॉर्म",
      recentTranslationsTitle: "हाल के अनुवाद",
      recentDocsTitle: "दस्तावेज़ व्याख्याएँ",
      emptyTitle: "अभी कोई सहेजा गया कार्य नहीं है",
      emptyBody: "कोई कार्य शुरू करें, फॉर्म ड्राफ्ट सेव करें, अनुवाद करें या दस्तावेज़ पढ़ें — वह यहाँ दिखाई देगा।",
      continueBtn: "जारी रखें",
      deleteBtn: "हटाएँ",
      clearAllBtn: "सभी सहेजा डेटा हटाएँ",
      statusDraft: "ड्राफ्ट — समीक्षा बाकी",
      statusConfirmed: "पुष्ट किया गया",
    },
    common: {
      backToDashboard: "सभी उपकरण",
      loading: "प्रक्रिया चल रही है...",
      errorTitle: "कुछ गलत हुआ",
      demoBadgeText: "डेमो मोड",
      liveBadgeText: "लाइव AI",
    },
  },
};
