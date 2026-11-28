import type { FormTemplate, GuidedTask, LanguageCode } from "../types/voicebridge";

export function getPresetTasks(language: LanguageCode): GuidedTask[] {
  const now = new Date().toISOString();

  if (language === "te") {
    return [
      {
        id: "preset-electricity-bill",
        title: "కరెంట్ బిల్లు ఆన్‌లైన్‌లో చెల్లించడం",
        category: "బిల్లులు & చెల్లింపులు",
        language: "te",
        updatedAt: now,
        steps: [
          { id: "s1", title: "బిల్లు నంబర్ సిద్ధం చేయండి", instruction: "మీ పేపర్ బిల్లు పైభాగంలో ఉన్న 10 అంకెల కన్స్యూమర్ నంబర్‌ను చూడండి.", completed: false },
          { id: "s2", title: "అధికారిక బిల్లు పేజీ తెరవండి", instruction: "మీ విద్యుత్ సంస్థ అధికారిక యాప్ లేదా వెబ్‌సైట్ మాత్రమే తెరవండి.", completed: false },
          { id: "s3", title: "పేరు మరియు మొత్తం సరిచూడండి", instruction: "Fetch Bill నొక్కిన తర్వాత మీ పేరు మరియు మొత్తం సరిగ్గా ఉన్నాయో లేదో చూడండి.", completed: false },
          { id: "s4", title: "చెల్లింపు రశీదు సేవ్ చేయండి", instruction: "చెల్లించిన తర్వాత స్క్రీన్‌షాట్ లేదా రశీదును ఫోన్‌లో సేవ్ చేయండి.", completed: false },
        ],
      },
      {
        id: "preset-doctor-visit",
        title: "ఆసుపత్రి అపాయింట్‌మెంట్ బుక్ చేయడం",
        category: "ఆరోగ్యం",
        language: "te",
        updatedAt: now,
        steps: [
          { id: "d1", title: "రోగి వివరాలు సిద్ధం చేయండి", instruction: "పూర్తి పేరు, వయస్సు మరియు ఫోన్ నంబర్ సిద్ధంగా ఉంచుకోండి.", completed: false },
          { id: "d2", title: "తేదీ మరియు సమయం ఎంచుకోండి", instruction: "ఉదయం లేదా సాయంత్రం మీకు అనుకూలమైన సమయాన్ని ఎంచుకోండి.", completed: false },
          { id: "d3", title: "వివరాలు నిర్ధారించండి", instruction: "ఫోన్ నంబర్ తప్పులు లేకుండా ఉన్నదో సరిచూసి మాత్రమే నిర్ధారించండి.", completed: false },
        ],
      },
    ];
  }

  if (language === "hi") {
    return [
      {
        id: "preset-electricity-bill",
        title: "ऑनलाइन बिजली बिल भरना",
        category: "बिल और भुगतान",
        language: "hi",
        updatedAt: now,
        steps: [
          { id: "s1", title: "कंज्यूमर नंबर पास रखें", instruction: "अपने कागज़ के बिल के ऊपर लिखा 10-अंकों का कंज्यूमर नंबर देखें।", completed: false },
          { id: "s2", title: "आधिकारिक पोर्टल खोलें", instruction: "केवल अपने बिजली विभाग की आधिकारिक वेबसाइट या भरोसेमंद UPI ऐप खोलें।", completed: false },
          { id: "s3", title: "नाम और राशि जाँचें", instruction: "Fetch Bill दबाने के बाद अपना नाम और कुल बिल राशि मिलाएँ।", completed: false },
          { id: "s4", title: "रसीद सुरक्षित रखें", instruction: "भुगतान के बाद रसीद या स्क्रीनशॉट सेव कर लें।", completed: false },
        ],
      },
      {
        id: "preset-doctor-visit",
        title: "क्लीनिक अपॉइंटमेंट बुक करना",
        category: "स्वास्थ्य",
        language: "hi",
        updatedAt: now,
        steps: [
          { id: "d1", title: "मरीज़ की जानकारी तैयार रखें", instruction: "पूरा नाम, उम्र और चालू मोबाइल नंबर पास रखें।", completed: false },
          { id: "d2", title: "सुविधाजनक समय चुनें", instruction: "सुबह या शाम का सही समय चुनें।", completed: false },
          { id: "d3", title: "पुष्टि से पहले जाँचें", instruction: "मोबाइल नंबर और तारीख दोबारा पढ़कर ही कन्फर्म करें।", completed: false },
        ],
      },
    ];
  }

  return [
    {
      id: "preset-electricity-bill",
      title: "Pay Household Electricity Bill Online",
      category: "Bills & Utilities",
      language: "en",
      updatedAt: now,
      steps: [
        { id: "s1", title: "Find your Consumer Number", instruction: "Check the top section of your paper electricity bill for your 10-digit Consumer or Service Number.", completed: false },
        { id: "s2", title: "Open the official payment page", instruction: "Use your state electricity provider website or trusted payment app.", completed: false },
        { id: "s3", title: "Verify your name and bill amount", instruction: "Tap Fetch Bill and make sure your name and rupee amount match your bill.", completed: false },
        { id: "s4", title: "Save your payment receipt", instruction: "After payment completes, save a screenshot or receipt number for your records.", completed: false },
      ],
    },
    {
      id: "preset-doctor-visit",
      title: "Book a Local Clinic Appointment",
      category: "Healthcare",
      language: "en",
      updatedAt: now,
      steps: [
        { id: "d1", title: "Keep patient details handy", instruction: "Have the patient's full name, age, and working mobile number ready.", completed: false },
        { id: "d2", title: "Pick morning or evening slot", instruction: "Choose a visit date and time window that is easy to reach.", completed: false },
        { id: "d3", title: "Review before confirming", instruction: "Double-check your phone number so the clinic SMS reminder arrives properly.", completed: false },
      ],
    },
  ];
}

export const FORM_TEMPLATES: FormTemplate[] = [
  {
    id: "clinic-appointment",
    title: {
      en: "Clinic Appointment Request",
      te: "క్లినిక్ అపాయింట్‌మెంట్ ఫారమ్",
      hi: "क्लीनिक अपॉइंटमेंट फॉर्म",
    },
    description: {
      en: "Prepare a clear clinic booking request using your voice.",
      te: "మీ గొంతుతో క్లినిక్ అపాయింట్‌మెంట్ వివరాలను సిద్ధం చేయండి.",
      hi: "अपनी आवाज़ से क्लीनिक अपॉइंटमेंट की जानकारी तैयार करें।",
    },
    fields: [
      {
        id: "fullName",
        type: "text",
        required: true,
        label: { en: "Patient Full Name", te: "రోగి పూర్తి పేరు", hi: "मरीज़ का पूरा नाम" },
        prompt: {
          en: "Please say the patient's full name.",
          te: "దయచేసి రోగి పూర్తి పేరు చెప్పండి.",
          hi: "कृपया मरीज़ का पूरा नाम बोलें।",
        },
        placeholder: { en: "e.g., Lakshmi Narayana", te: "ఉదా: లక్ష్మీ నారాయణ", hi: "जैसे: रमेश कुमार" },
      },
      {
        id: "phone",
        type: "tel",
        required: true,
        label: { en: "Mobile Phone Number", te: "మొబైల్ నంబర్", hi: "मोबाइल नंबर" },
        prompt: {
          en: "Please say your 10-digit mobile number.",
          te: "దయచేసి మీ 10 అంకెల మొబైల్ నంబర్ చెప్పండి.",
          hi: "कृपया अपना 10-अंकों का मोबाइल नंबर बोलें।",
        },
        placeholder: { en: "e.g., 9876543210", te: "ఉదా: 9876543210", hi: "जैसे: 9876543210" },
      },
      {
        id: "preferredDate",
        type: "date",
        required: true,
        label: { en: "Preferred Visit Date", te: "రావాలనుకుంటున్న తేదీ", hi: "पसंदीदा तारीख" },
        prompt: {
          en: "What date would you like to visit?",
          te: "మీరు ఏ తేదీన రావాలనుకుంటున్నారు?",
          hi: "आप किस तारीख को दिखाना चाहते हैं?",
        },
        placeholder: { en: "YYYY-MM-DD", te: "YYYY-MM-DD", hi: "YYYY-MM-DD" },
      },
      {
        id: "timeSlot",
        type: "select",
        required: true,
        label: { en: "Preferred Time", te: "సమయం", hi: "पसंदीदा समय" },
        prompt: {
          en: "Do you prefer morning or evening?",
          te: "మీకు ఉదయం లేదా సాయంత్రం కావాలా?",
          hi: "क्या आप सुबह या शाम का समय चाहते हैं?",
        },
        placeholder: { en: "Select time", te: "సమయం ఎంచుకోండి", hi: "समय चुनें" },
        options: [
          { value: "Morning (9 AM - 12 PM)", label: { en: "Morning (9 AM – 12 PM)", te: "ఉదయం (9 – 12)", hi: "सुबह (9 – 12)" } },
          { value: "Afternoon (2 PM - 5 PM)", label: { en: "Afternoon (2 PM – 5 PM)", te: "మధ్యాహ్నం (2 – 5)", hi: "दोपहर (2 – 5)" } },
          { value: "Evening (5 PM - 8 PM)", label: { en: "Evening (5 PM – 8 PM)", te: "సాయంత్రం (5 – 8)", hi: "शाम (5 – 8)" } },
        ],
      },
      {
        id: "reason",
        type: "text",
        required: false,
        label: { en: "Reason for Visit", te: "సందర్శన కారణం", hi: "दिखाने का कारण" },
        prompt: {
          en: "Briefly describe the health concern or checkup.",
          te: "ఆరోగ్య సమస్య లేదా చెకప్ గురించి క్లుప్తంగా చెప్పండి.",
          hi: "संक्षेप में स्वास्थ्य समस्या या जाँच का कारण बताएँ।",
        },
        placeholder: { en: "e.g., Fever checkup", te: "ఉదా: జ్వరం పరీక్ష", hi: "जैसे: बुखार की जाँच" },
      },
    ],
  },
  {
    id: "utility-help",
    title: {
      en: "Utility & Service Support Request",
      te: "కరెంట్ / నీటి సేవా సహాయ ఫారమ్",
      hi: "बिजली / पानी सेवा सहायता फॉर्म",
    },
    description: {
      en: "Draft a complaint or billing question for electricity or water support.",
      te: "కరెంట్ లేదా నీటి బిల్లు సమస్య కోసం వివరాలు సిద్ధం చేయండి.",
      hi: "बिजली या पानी के बिल की समस्या के लिए अनुरोध तैयार करें।",
    },
    fields: [
      {
        id: "fullName",
        type: "text",
        required: true,
        label: { en: "Account Holder Name", te: "ఖాతాదారు పేరు", hi: "खाताधारक का नाम" },
        prompt: {
          en: "Please say the name printed on the bill.",
          te: "దయచేసి బిల్లులో ఉన్న పేరు చెప్పండి.",
          hi: "कृपया बिल पर लिखा नाम बोलें।",
        },
        placeholder: { en: "Name on bill", te: "బిల్లులోని పేరు", hi: "बिल पर नाम" },
      },
      {
        id: "consumerNumber",
        type: "text",
        required: true,
        label: { en: "Consumer / Meter Number", te: "కన్స్యూమర్ / మీటర్ నంబర్", hi: "कंज्यूमर / मीटर नंबर" },
        prompt: {
          en: "Say your consumer or meter number.",
          te: "మీ కన్స్యూమర్ లేదా మీటర్ నంబర్ చెప్పండి.",
          hi: "अपना कंज्यूमर या मीटर नंबर बोलें।",
        },
        placeholder: { en: "e.g., 1045289012", te: "ఉదా: 1045289012", hi: "जैसे: 1045289012" },
      },
      {
        id: "phone",
        type: "tel",
        required: true,
        label: { en: "Contact Phone", te: "ఫోన్ నంబర్", hi: "संपर्क नंबर" },
        prompt: {
          en: "Please say your contact mobile number.",
          te: "మీ ఫోన్ నంబర్ చెప్పండి.",
          hi: "अपना मोबाइल नंबर बोलें।",
        },
        placeholder: { en: "10-digit number", te: "10 అంకెల నంబర్", hi: "10-अंकों का नंबर" },
      },
      {
        id: "issueSummary",
        type: "text",
        required: true,
        label: { en: "Problem Description", te: "సమస్య వివరాలు", hi: "समस्या का विवरण" },
        prompt: {
          en: "Describe the issue in simple words.",
          te: "సమస్యను సులభమైన మాటల్లో చెప్పండి.",
          hi: "अपनी समस्या सरल शब्दों में बताएँ।",
        },
        placeholder: { en: "e.g., Meter reading mismatch", te: "ఉదా: మీటర్ రీడింగ్ తేడా", hi: "जैसे: मीटर रीडिंग में अंतर" },
      },
    ],
  },
];
