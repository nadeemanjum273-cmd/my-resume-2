export type ProjectAccent = "cyan" | "emerald" | "purple" | "sky";
export type ProjectKind = "Client Build" | "Personal Project" | "Demo";
export type ProjectIconName =
  | "MessageSquareCode"
  | "Video"
  | "GraduationCap"
  | "ShieldCheck"
  | "Bot"
  | "FileSearch"
  | "BarChart3"
  | "Workflow";

export interface ProjectDemoLink {
  label: string;
  labelUr?: string;
  url: string;
  variant?: "primary" | "secondary";
}

export interface ProjectLocalizedContent {
  title: string;
  problem: string;
  solution: string;
  features: string[];
}

export type ProjectCalculatorConfig =
  | {
      type: "branches";
      min: number;
      max: number;
      defaultValue: number;
      cameraSteps: number[];
      defaultCamerasPerBranch: number;
      aiDefaultCameras: number;
      aiMaxCap: number;
      aiToggleLabelEn: string;
      aiToggleLabelUr: string;
      aiHelperNoteEn: string;
      aiHelperNoteUr: string;
      customTrainingLabelEn: string;
      customTrainingLabelUr: string;
      customTrainingPricePkr: number;
    }
  | {
      type: "cameras";
      min: number;
      max: number;
      defaultValue: number;
      addOnLabelEn: string;
      addOnLabelUr: string;
      addOnPricePkr: number;
    }
  | {
      type: "tiers";
      tiers: {
        id: string;
        nameEn: string;
        nameUr: string;
        subtitleEn: string;
        subtitleUr: string;
        pricePkr: number;
        recommended?: boolean;
        badgeEn?: string;
        badgeUr?: string;
      }[];
      addOns: {
        id: string;
        labelEn: string;
        labelUr: string;
        priceLabelEn: string;
        priceLabelUr: string;
        pricePkr: number;
        recurringLabel?: string;
      }[];
    }
  | {
      type: "scope";
      scopes: {
        id: string;
        nameEn: string;
        nameUr: string;
        subtitleEn: string;
        subtitleUr: string;
        pricePkr: number;
        isPlus?: boolean;
      }[];
    };

export interface ProjectItem {
  id: string;
  compactTitle: string;
  compactSubtitle: string;
  iconName: ProjectIconName;
  accent: ProjectAccent;
  categories: string[];
  projectType?: ProjectKind;
  statusBadge: string;
  statusBadgeUr?: string;
  liveDemoUrl?: string;
  demoPath?: string;
  demoLinks?: ProjectDemoLink[];
  githubUrl: string;
  githubLabel?: string;
  ctaLabel?: string;
  videoUrl: string;
  demoVideoUrl?: string;
  demoVideoEmbedUrl?: string;
  keyResult?: string;
  keyResultUr?: string;
  en: ProjectLocalizedContent;
  ur: ProjectLocalizedContent;
  techStack: string[];
  calculatorConfig: ProjectCalculatorConfig;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "applymaster-automation",
    compactTitle: "ApplyMaster — 24/7 AI Digital Assistant",
    compactSubtitle: "Urdu/English RAG • Voice & Ad Image AI • Sheets CRM",
    iconName: "MessageSquareCode",
    accent: "cyan",
    categories: ["agent", "chatbot", "automation"],
    statusBadge: "Live Working MVP",
    statusBadgeUr: "لائیو ورکنگ MVP",
    liveDemoUrl: "https://applymaster-web.onrender.com/chat",
    demoLinks: [
      {
        label: "Live Customer Portal",
        labelUr: "لائیو کسٹمر پورٹل",
        url: "https://applymaster-web.onrender.com/chat",
        variant: "primary",
      },
      {
        label: "Live Admin & CRM Demo",
        labelUr: "لائیو ایڈمن اور CRM ڈیمو",
        url: "https://applymaster-web.onrender.com/demo",
        variant: "secondary",
      },
    ],
    // TODO: replace with specific repo URL
    githubUrl: "https://github.com/nadeemanjum273-cmd",
    githubLabel: "View Source Code",
    ctaLabel: "Request Custom Setup",
    // TODO: paste unlisted YouTube URL
    videoUrl: "",
    en: {
      title: "ApplyMaster — 24/7 AI Digital Assistant for Job & Admission Centers",
      problem:
        "Local online job-apply centers, composing shops, and educational facilitation centers receive hundreds of repetitive daily student inquiries about job eligibility, deadlines, fees, and required documents—draining staff time and lowering business efficiency.",
      solution:
        "Built a multimodal, RAG-powered AI assistant that replies instantly in Urdu, Roman Urdu, and English, reads student voice notes and job advertisement images, calculates government and service fees, and saves serious applicants' details and documents directly into a Google Sheets CRM.",
      features: [
        "Real-time Google Sheets knowledge base and lead-capture sync.",
        "Multimodal AI supporting voice note audio and job-ad image reading.",
        "Customer self-service web chat and document upload portal.",
        "Central Ads Feed and automated 9:00 PM daily business summary report.",
      ],
    },
    ur: {
      title: "اپلائی ماسٹر (ApplyMaster) — جاب اور ایڈمیشن سینٹرز کے لیے 24/7 AI اسسٹنٹ",
      problem:
        "آن لائن جاب اپلائی سینٹرز، کمپوزنگ شاپس اور تعلیمی سہولت مراکز کو روزانہ طلبہ کی جانب سے اہلیت، آخری تاریخ، فیس اور درکار کاغذات کے بارے میں سینکڑوں ایک جیسے سوالات موصول ہوتے ہیں، جس سے عملے کا قیمتی وقت ضائع ہوتا ہے۔",
      solution:
        "ایسا ملٹی موڈل RAG AI اسسٹنٹ تیار کیا گیا ہے جو اردو، رومن اردو اور انگریزی میں فوری جواب دیتا ہے، طلبہ کے وائس نوٹس اور اشتہارات کی تصاویر پڑھتا ہے، سرکاری و سروس فیس کا حساب لگاتا ہے اور سنجیدہ امیدواروں کا ڈیٹا براہِ راست Google Sheets CRM میں محفوظ کرتا ہے۔",
      features: [
        "ریئل ٹائم Google Sheets نالج بیس اور آٹو لیڈ کیپچر سنک۔",
        "وائس نوٹ آڈیو اور جاب اشتہار کی تصویر پڑھنے والا ملٹی موڈل AI۔",
        "کسٹمر سیلف سروس ویب چیٹ اور دستاویزات اپلوڈ پورٹل۔",
        "سینٹرل ایڈز فیڈ اور روزانہ رات 9 بجے خودکار بزنس سمری رپورٹ۔",
      ],
    },
    techStack: [
      "Python",
      "FastAPI",
      "Google Gemini Flash API",
      "Google Sheets & Drive API",
      "HTML/Tailwind CSS",
      "Render Cloud Hosting",
    ],
    calculatorConfig: {
      type: "tiers",
      tiers: [
        {
          id: "starter-set",
          nameEn: "Starter Set",
          nameUr: "اسٹارٹر سیٹ",
          subtitleEn: "Rate card & FAQs automation",
          subtitleUr: "ریٹ کارڈ اور عام سوالات (FAQs) آٹومیشن",
          pricePkr: 7500,
        },
        {
          id: "smart-rag-pro",
          nameEn: "Smart RAG Pro",
          nameUr: "اسمارٹ RAG پرو",
          subtitleEn: "Jobs/Admissions + Google Sheets CRM",
          subtitleUr: "جابز/ایڈمیشن گائیڈ + Google Sheets CRM",
          pricePkr: 15000,
          recommended: true,
          badgeEn: "Recommended",
          badgeUr: "تجویز کردہ",
        },
        {
          id: "ultimate-elite",
          nameEn: "Ultimate Elite",
          nameUr: "الٹیمیٹ ایلیٹ",
          subtitleEn: "Voice/Image AI + Fee Calc + 9 PM Report",
          subtitleUr: "وائس/امیج AI + فیس کیلکولیٹر + رات 9 بجے رپورٹ",
          pricePkr: 25000,
          badgeEn: "Launch Price",
          badgeUr: "لانچ آفر",
        },
      ],
      addOns: [
        {
          id: "central-ads-feed",
          labelEn: "Central Ads Feed",
          labelUr: "سینٹرل ایڈز فیڈ",
          priceLabelEn: "+ PKR 1,000/mo",
          priceLabelUr: "+ 1,000 روپے/ماہ",
          pricePkr: 1000,
          recurringLabel: "/mo",
        },
        {
          id: "quarterly-update-pass",
          labelEn: "Quarterly Update Pass",
          labelUr: "سہ ماہی اپڈیٹ پاس",
          priceLabelEn: "+ PKR 3,000 / 3 mos",
          priceLabelUr: "+ 3,000 روپے / 3 ماہ",
          pricePkr: 3000,
          recurringLabel: "/3 mos",
        },
      ],
    },
  },
  {
    id: "multi-branch-cctv",
    compactTitle: "Multi-Branch CCTV Dashboard Centre",
    compactSubtitle: "5-Branch 4×4 Grid • Substream RTSP/WebRTC • 4K LCD Mode",
    iconName: "Video",
    accent: "sky",
    categories: ["cctv", "automation"],
    statusBadge: "",
    statusBadgeUr: "",
    liveDemoUrl: "https://multi-branch-camera-dashboard.vercel.app/",
    demoLinks: [
      {
        label: "Launch Live Demo",
        labelUr: "لائیو ڈیمو کھولیں",
        url: "https://multi-branch-camera-dashboard.vercel.app/",
        variant: "primary",
      },
    ],
    githubUrl: "https://github.com/nadeemanjum273-cmd/Multi-Branch-camera-Dashboard",
    githubLabel: "View Source Code",
    ctaLabel: "Request Custom Setup",
    videoUrl: "https://youtu.be/X059PEPG5gQ?si=fMpSKZXZmP5Flpw1",
    demoVideoUrl: "https://youtu.be/X059PEPG5gQ?si=fMpSKZXZmP5Flpw1",
    demoVideoEmbedUrl: "https://www.youtube-nocookie.com/embed/X059PEPG5gQ?rel=0&modestbranding=1",
    en: {
      title: "Multi-Branch CCTV Dashboard Centre",
      problem:
        "Multi-branch retail businesses face major operational friction when monitoring separate DVRs per shop, streaming dozens of live cameras simultaneously over limited store internet bandwidth, and quickly spotting offline or disconnected cameras.",
      solution:
        "Built a lightweight Next.js dashboard powered by an Edge-to-Dashboard architecture (MediaMTX + FFmpeg + RTSP Substreams + Tailscale VPN) that delivers a low-bandwidth 4×4 16-camera grid, instant branch switching, and a click-to-zoom focus view. This live Vercel deployment operates as an interactive prototype on simulated RTSP feeds.",
      features: [
        "5-Branch Navigation: 16-camera live demo grids on the first two branches, with DVR/RTSP connection setup ready for remaining branches.",
        "Responsive Grid Switcher (4×4, 3×3, 2×2) and 1-click 4K LCD Fullscreen mode.",
        "Click-to-Zoom Focus Modal with 1080p Main Stream preview and instant PNG Snapshot download.",
        "Real-Time Camera Health Monitoring featuring a simulated Offline Alert & Reconnect workflow.",
        "Phase 2 Ready architecture prepared for future YOLOv8 counter analytics and AI chatbot integration.",
      ],
    },
    ur: {
      title: "ملٹی برانچ ریٹیل CCTV کمانڈ سینٹر — سمولیٹڈ RTSP پروٹوٹائپ (NADEEM AI)",
      problem:
        "متعدد شاخوں والے ریٹیل کاروباروں کے لیے ہر دکان کے الگ DVR کی نگرانی، محدود انٹرنیٹ پر ایک ساتھ درجنوں کیمروں کی لائیو اسٹریمنگ، اور بند کیمروں کی فوری نشاندہی ایک بڑا آپریشنل مسئلہ ہے۔",
      solution:
        "Next.js اور Edge-to-Dashboard آرکیٹیکچر (MediaMTX + FFmpeg + RTSP Substreams + Tailscale VPN) پر مبنی ہلکا پھلکا ڈیش بورڈ تیار کیا گیا ہے جو کم بینڈوڈتھ پر 16 کیمروں کا 4×4 گرڈ، برانچ سوئچنگ، اور کلک ٹو زوم فوکس ویو فراہم کرتا ہے۔ یہ لائیو ڈیمو سمولیٹڈ RTSP فیڈز پر چلنے والا انٹرایکٹو پروٹوٹائپ ہے۔",
      features: [
        "5-برانچ نیویگیشن: پہلی دو شاخوں پر 16-16 کیمرے لائیو ڈیمو گرڈ میں، جبکہ بقیہ شاخوں کے لیے DVR/RTSP سیٹ اپ تیار ہے۔",
        "ریسپانسیو گرڈ سوئچر (4×4، 3×3، 2×2) اور 1-کلک 4K LCD فل اسکرین موڈ۔",
        "کلک ٹو زوم فوکس موڈل: 1080p مین اسٹریم پری ویو اور فوری PNG اسنیپ شاٹ ڈاؤن لوڈ۔",
        "ریئل ٹائم کیمرہ ہیلتھ مانیٹرنگ: سمولیٹڈ آف لائن الرٹ اور ری کنیکٹ ورک فلو۔",
        "فیز 2 کے لیے تیار ڈھانچہ: مستقبل میں YOLOv8 کاؤنٹر اینالیٹکس اور AI چیٹ بوٹ انٹیگریشن کی سہولت۔",
      ],
    },
    techStack: [
      "Next.js (App Router)",
      "TypeScript",
      "Tailwind CSS",
      "MediaMTX",
      "FFmpeg",
      "Hikvision RTSP / WebRTC",
      "Tailscale VPN",
      "Vercel",
    ],
    calculatorConfig: {
      type: "branches",
      min: 1,
      max: 6,
      defaultValue: 2,
      cameraSteps: [4, 8, 12, 16],
      defaultCamerasPerBranch: 16,
      aiDefaultCameras: 2,
      aiMaxCap: 20,
      aiToggleLabelEn: "Enable AI Analytics & Per-Camera Training (Phase 2)",
      aiToggleLabelUr: "AI اینالیٹکس اور فی کیمرہ ٹریننگ شامل کریں (فیز 2)",
      aiHelperNoteEn:
        "Only pay for the key cameras (e.g., Cash Counter & Main Gate) where AI detection is needed.",
      aiHelperNoteUr:
        "صرف ان اہم کیمروں (مثلاً کیش کاؤنٹر اور مین گیٹ) کا چارج ہوگا جن پر AI لگوانا ہے۔",
      customTrainingLabelEn: "Custom Object / Angle Model Training",
      customTrainingLabelUr: "کسٹم آبجیکٹ / اینگل ماڈل ٹریننگ",
      customTrainingPricePkr: 7500,
    },
  },
  {
    id: "doc-rag",
    compactTitle: "Document Intelligence RAG Engine",
    compactSubtitle: "PDF/Docx Q&A • ChromaDB • Grounded AI",
    iconName: "FileSearch",
    accent: "purple",
    categories: ["agent", "ml"],
    projectType: "Personal Project",
    statusBadge: "Personal Project",
    statusBadgeUr: "ذاتی پروجیکٹ",
    // TODO: replace with specific repo URL
    githubUrl: "https://github.com/nadeemanjum273-cmd",
    githubLabel: "View Source Code",
    ctaLabel: "Request Custom Setup",
    // TODO: paste unlisted YouTube URL
    videoUrl: "",
    keyResult: "ChromaDB retrieval across policy & catalog docs",
    keyResultUr: "پالیسی اور کیٹلاگ فائلوں میں ChromaDB کے ذریعے درست تلاش",
    en: {
      title: "Document Intelligence RAG Engine",
      problem:
        "Teams and store operators waste time manually searching through scattered policy files, product spreadsheets, and Word documents whenever they need accurate answers.",
      solution:
        "Built a Retrieval-Augmented Generation (RAG) portal with Streamlit, ChromaDB, LangChain Core, and Google Gemini that indexes .txt, .xlsx, and .docx files into a persistent vector store for grounded Q&A.",
      features: [
        "Persistent ChromaDB store managed via langchain-chroma and langchain-core.",
        "Multi-format catalog and policy ingestion with Pandas, openpyxl, and docx2txt.",
        "Google Gemini inference with automatic fallback models and retry handling.",
        "Streamlit chat interface grounded in catalog and store policy context.",
      ],
    },
    ur: {
      title: "ڈاکیومنٹ انٹیلیجنس RAG انجن",
      problem:
        "کاروباری ٹیموں کو درست معلومات حاصل کرنے کے لیے بار بار مختلف پالیسی فائلوں، ایکسل شیٹس اور ورڈ دستاویزات میں خود جا کر تلاش کرنا پڑتا ہے جس سے وقت ضائع ہوتا ہے۔",
      solution:
        "Streamlit، ChromaDB، LangChain Core اور Google Gemini پر مشتمل RAG سسٹم تیار کیا گیا جو .txt، .xlsx اور .docx فائلوں کو انڈیکس کر کے دستاویزات کے اندر سے درست اور مستند جوابات فراہم کرتا ہے۔",
      features: [
        "langchain-chroma اور langchain-core کے ذریعے مستقل ChromaDB ویکٹر اسٹور۔",
        "Pandas، openpyxl اور docx2txt کی مدد سے ملٹی فارمیٹ فائلوں کی پراسیسنگ۔",
        "آٹو میٹک فال بیک ماڈلز اور ری ٹرائی ہینڈلنگ کے ساتھ Google Gemini انفرنس۔",
        "کیٹلاگ اور پالیسی سیاق و سباق پر مبنی Streamlit چیٹ انٹرفیس۔",
      ],
    },
    techStack: [
      "Streamlit",
      "Google Gemini",
      "ChromaDB",
      "LangChain Core",
      "Pandas",
      "openpyxl",
      "docx2txt",
    ],
    calculatorConfig: {
      type: "scope",
      scopes: [
        {
          id: "mvp",
          nameEn: "MVP Prototype",
          nameUr: "MVP پروٹوٹائپ",
          subtitleEn: "Single-folder doc ingestion + Q&A UI",
          subtitleUr: "بنیادی ڈاکیومنٹ انڈیکسنگ + سوال و جواب UI",
          pricePkr: 25000,
        },
        {
          id: "production",
          nameEn: "Production Deployment",
          nameUr: "پروڈکشن ڈپلائمنٹ",
          subtitleEn: "Role-based retrieval + cloud vector DB",
          subtitleUr: "کلاؤڈ ویکٹر DB + محفوظ پروڈکشن سیٹ اپ",
          pricePkr: 55000,
        },
        {
          id: "enterprise",
          nameEn: "Enterprise Custom",
          nameUr: "انٹرپرائز کسٹم",
          subtitleEn: "Multi-department knowledge sync + APIs",
          subtitleUr: "ملٹی ڈپارٹمنٹ نالج سنک + کسٹم APIs",
          pricePkr: 95000,
          isPlus: true,
        },
      ],
    },
  },
  {
    id: "churn-scoring",
    compactTitle: "Customer Churn & Lead Scoring Portal",
    compactSubtitle: "ML Churn Prediction • 89.4% Precision",
    iconName: "BarChart3",
    accent: "emerald",
    categories: ["ml"],
    projectType: "Personal Project",
    statusBadge: "Personal Project",
    statusBadgeUr: "ذاتی پروجیکٹ",
    // TODO: replace with specific repo URL
    githubUrl: "https://github.com/nadeemanjum273-cmd",
    githubLabel: "View Source Code",
    ctaLabel: "Request Custom Setup",
    // TODO: paste unlisted YouTube URL
    videoUrl: "",
    keyResult: "Measured on test data: 89.4% precision",
    keyResultUr: "ٹیسٹ ڈیٹا پر ناپا گیا رزلٹ: 89.4% پریسیژن",
    en: {
      title: "Customer Churn & Lead Scoring Portal",
      problem:
        "Subscription and service businesses often notice disengaged accounts too late—after customers have already cancelled—because usage decay signals are buried across raw telemetry logs.",
      solution:
        "Trained supervised Decision Tree and KNN classification models on customer telemetry (login frequency, seat utilization, ticket escalations, and billing cycles) and surfaced risk scores in an interactive Streamlit analytics portal.",
      features: [
        "Trained supervised Decision Tree and KNN Classification models (measured on test data: 89.4% precision).",
        "Automated data preprocessing, outlier clipping, and missing telemetry imputation pipelines.",
        "Interactive feature importance charts highlighting leading indicators of account churn.",
        "Automated export workflow pushing prioritized accounts to customer success sheets.",
      ],
    },
    ur: {
      title: "کسٹمر چرن اور لیڈ اسکورنگ پورٹل (ML)",
      problem:
        "سروس اور سبسکرپشن کاروباروں کو صارف کے چھوڑ کر جانے کا علم اکثر بہت دیر سے ہوتا ہے کیونکہ استعمال میں کمی کے اشارے خام ڈیٹا میں چھپے رہتے ہیں۔",
      solution:
        "صارف کے لاگ ان، استعمال اور سپورٹ ٹکٹس کے ڈیٹا پر Decision Tree اور KNN مشین لرننگ ماڈلز ٹرین کر کے ایک انٹرایکٹو Streamlit ڈیش بورڈ بنایا گیا جو خطرے والے اکاؤنٹس کی پہلے ہی نشاندہی کر دیتا ہے۔",
      features: [
        "Decision Tree اور KNN کلاسیفیکیشن ماڈلز (ٹیسٹ ڈیٹا پر 89.4% پریسیژن)۔",
        "خودکار ڈیٹا کلیننگ، آؤٹ لائر کلپنگ اور مسنگ ویلیو پائپ لائن۔",
        "فیچر امپورٹنس چارٹس جو صارف کے چھوڑنے کی بنیادی وجوہات دکھاتے ہیں۔",
        "ترجیحی اکاؤنٹس کو کسٹمر سکسس شیٹس میں ایکسپورٹ کرنے کی سہولت۔",
      ],
    },
    techStack: [
      "Python",
      "Scikit-Learn",
      "Pandas",
      "NumPy",
      "Streamlit",
      "Matplotlib",
      "ROC-AUC Validation",
    ],
    calculatorConfig: {
      type: "scope",
      scopes: [
        {
          id: "mvp",
          nameEn: "MVP Prototype",
          nameUr: "MVP پروٹوٹائپ",
          subtitleEn: "Trained ML model + CSV scoring dashboard",
          subtitleUr: "ٹرینڈ ML ماڈل + CSV اسکورنگ ڈیش بورڈ",
          pricePkr: 25000,
        },
        {
          id: "production",
          nameEn: "Production Deployment",
          nameUr: "پروڈکشن ڈپلائمنٹ",
          subtitleEn: "Automated pipeline + CRM export sync",
          subtitleUr: "خودکار پائپ لائن + CRM ایکسپورٹ سنک",
          pricePkr: 55000,
        },
        {
          id: "enterprise",
          nameEn: "Enterprise Custom",
          nameUr: "انٹرپرائز کسٹم",
          subtitleEn: "Live database scoring + scheduled retraining",
          subtitleUr: "لائیو ڈیٹابیس اسکورنگ + خودکار ری ٹریننگ",
          pricePkr: 95000,
          isPlus: true,
        },
      ],
    },
  },
];

// 2 Interactive Sample Demos + 4 Featured Case Studies = 6 Projects Built
export const VISIBLE_PROJECT_COUNT = PROJECTS_DATA.length + 2;
