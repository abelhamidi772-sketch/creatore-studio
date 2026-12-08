/* =========================================================
   Creator Studio — استوديو صانع المحتوى
   Vanilla JS · local-first · offline generation · PWA
   ========================================================= */
"use strict";

const APP_VERSION = "2.0.2";
const STORAGE_KEY = "creatorStudio.state.v2";
const SCHEMA_VERSION = 2;
const FREE_ACTIVE_LIMIT = 15;
const TRIAL_DAYS = 30;
const TRIAL_MS = TRIAL_DAYS * 24 * 60 * 60 * 1000;
const TRIAL_CYCLE_MS = 48 * 60 * 60 * 1000;
const POST_TRIAL_LIMIT = 5;
const POST_TRIAL_CYCLE_MS = 72 * 60 * 60 * 1000;
const AD_SECONDS = 5;
const PREMIUM_PRICE = "1.14";
const DAY_MS = 24 * 60 * 60 * 1000;
const AR_LOCALE = "ar-u-nu-latn";

const PLATFORM_ORDER = ["tiktok", "instagram", "facebook"];

const PLATFORMS = {
  tiktok: {
    id: "tiktok",
    name: "تيك توك",
    latin: "TikTok",
    handle: "@creator.studio",
    avatar: "CS",
    best: {
      days: [2, 4, 6],
      hour: 20,
      minute: 0,
      label: "الثلاثاء والخميس والسبت",
      timeLabel: "8:00 م",
      note: "ذروة المشاهدة مساءً بعد الدوام. جرّب أيضاً 12:30 ظهراً في عطلة نهاية الأسبوع.",
    },
  },
  instagram: {
    id: "instagram",
    name: "إنستغرام",
    latin: "Instagram",
    handle: "@creator.studio",
    avatar: "CS",
    best: {
      days: [1, 3, 5],
      hour: 12,
      minute: 30,
      label: "الاثنين والأربعاء والجمعة",
      timeLabel: "12:30 م",
      note: "استراحة الغداء وبداية المساء ترفع فرص الحفظ والمشاركة. جرّب 7:30 م أيضاً.",
    },
  },
  facebook: {
    id: "facebook",
    name: "فيسبوك",
    latin: "Facebook",
    handle: "Creator Studio",
    avatar: "CS",
    best: {
      days: [0, 2, 4],
      hour: 10,
      minute: 0,
      label: "الأحد والثلاثاء والخميس",
      timeLabel: "10:00 ص",
      note: "صباح أيام العمل والاستراحة القصيرة مناسبان للمنشورات النصية والسرد الطويل.",
    },
  },
};

const STATUSES = {
  idea: { id: "idea", label: "فكرة", className: "idea" },
  ready: { id: "ready", label: "جاهز", className: "ready" },
  scheduled: { id: "scheduled", label: "مجدول", className: "scheduled" },
  published: { id: "published", label: "منشور", className: "published" },
};

const CONTENT_TYPES = {
  tip: { label: "نصيحة سريعة", tag: "tip" },
  tutorial: { label: "شرح تعليمي", tag: "tutorial" },
  story: { label: "قصة أو تجربة", tag: "story" },
  product: { label: "منتج أو خدمة", tag: "product" },
  list: { label: "قائمة نقاط", tag: "list" },
  opinion: { label: "رأي أو نقاش", tag: "opinion" },
  bts: { label: "كواليس", tag: "bts" },
};

const TEMPLATES = {
  quick: {
    id: "quick",
    name: "نصيحة سريعة",
    desc: "خطاف + فكرة + دعوة",
    icon: "⚡",
    premium: false,
  },
  story: {
    id: "story",
    name: "حكاية قصيرة",
    desc: "سرد شخصي يبني الفضول",
    icon: "💬",
    premium: false,
  },
  list: {
    id: "list",
    name: "قائمة نقاط",
    desc: "3–4 نقاط سهلة الحفظ",
    icon: "📋",
    premium: true,
  },
  tutorial: {
    id: "tutorial",
    name: "شرح خطوة بخطوة",
    desc: "تعليمي مرتب للمبتدئين",
    icon: "🎓",
    premium: true,
  },
  product: {
    id: "product",
    name: "عرض منتج",
    desc: "مشكلة + حل + دليل",
    icon: "🚀",
    premium: true,
  },
};

const TONES = {
  friendly: "ودّية وقريبة",
  educational: "تعليمية ومرتّبة",
  bold: "جريئة ومباشرة",
};

const LANGUAGES = {
  ar: { name: "العربية", dir: "rtl", code: "ar" },
  fr: { name: "الفرنسية", dir: "ltr", code: "fr" },
  en: { name: "الإنجليزية", dir: "ltr", code: "en" },
  es: { name: "الإسبانية", dir: "ltr", code: "es" },
  custom: { name: "لغة مخصصة", dir: "auto", code: "custom" },
};

const ICONS = {
  studio:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M18.5 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" fill="currentColor"/></svg>',
  platforms:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.7"/><rect x="13.5" y="3.5" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.7"/><rect x="3.5" y="13.5" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.7"/><rect x="13.5" y="13.5" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.7"/></svg>',
  queue:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  premium:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m12 3 2.3 5.2 5.7.6-4.3 3.8 1.2 5.6-4.9-2.9-4.9 2.9 1.2-5.6L4 8.8l5.7-.6L12 3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
  privacy:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 5 6v5c0 4.6 2.9 8.4 7 10 4.1-1.6 7-5.4 7-10V6l-7-3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m9 12 2 2 4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  copy:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="11" rx="2.5" stroke="currentColor" stroke-width="1.7"/><path d="M15.5 8.5V6a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  share:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="18" cy="5.5" r="2.5" stroke="currentColor" stroke-width="1.7"/><circle cx="6" cy="12" r="2.5" stroke="currentColor" stroke-width="1.7"/><circle cx="18" cy="18.5" r="2.5" stroke="currentColor" stroke-width="1.7"/><path d="m8.2 10.8 7.6-4M8.2 13.2l7.6 4" stroke="currentColor" stroke-width="1.7"/></svg>',
  edit:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20h4.5L19 9.5a2.1 2.1 0 0 0-3-3L5.5 17 4 20Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m14.5 8 2.5 2.5" stroke="currentColor" stroke-width="1.7"/></svg>',
  trash:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M9 7V4.5h6V7m-8 0 1 13h8l1-13" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  clock:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.7"/><path d="M12 7.5V12l3 1.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  check:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  lock:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2.5" stroke="currentColor" stroke-width="1.7"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  download:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v12m0 0 4-4m-4 4-4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 17v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  upload:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21V9m0 0 4 4m-4-4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 7V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  install:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v12m0 0 4-4m-4 4-4-4M5 19h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  refresh:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  spark:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M18.5 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z" fill="currentColor"/></svg>',
  plus:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
  arrow:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 12H5m0 0 6 6m-6-6 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  calendar:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="5.5" width="16" height="15" rx="2.5" stroke="currentColor" stroke-width="1.7"/><path d="M4 10h16M8 3.5v4M16 3.5v4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  search:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  gift:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="9" width="16" height="11" rx="2" stroke="currentColor" stroke-width="1.7"/><path d="M3 9h18v4H3zM12 9v11M7.5 9C6 9 5 8 5 6.8 5 5.7 5.8 5 6.8 5 8.7 5 10.7 6.8 12 9c1.3-2.2 3.3-4 5.2-4 1 0 1.8.7 1.8 1.8C19 8 18 9 16.5 9" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
  eye:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.5 12S7 6.5 12 6.5 20.5 12 20.5 12 17 17.5 12 17.5 3.5 12 3.5 12Z" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="2.8" stroke="currentColor" stroke-width="1.7"/></svg>',
  play:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.7"/><path d="M10 8.7 15 12l-5 3.3V8.7Z" fill="currentColor"/></svg>',
  wifiOff:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9a12 12 0 0 1 16 0M7 12.5a7.5 7.5 0 0 1 10 0M10 16a3 3 0 0 1 4 0" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="m4 4 16 16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  external:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
};

const PLATFORM_ICONS = {
  tiktok:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 4v9.4a4.4 4.4 0 1 1-3.2-4.25" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M14 4c.45 2.5 1.9 3.95 4.4 4.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  instagram:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8"/><circle cx="17.2" cy="6.8" r="1.15" fill="currentColor"/></svg>',
  facebook:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14.5 8.5H17V5h-2.5C11.9 5 10 6.9 10 9.5V12H7.5v3.5H10V21h3.5v-5.5H16l.8-3.5h-3.3V9.8c0-.8.4-1.3 1-1.3Z" fill="currentColor"/></svg>',
};

const NAV_ITEMS = [
  { id: "studio", label: "الاستوديو", icon: ICONS.studio },
  { id: "platforms", label: "المنصات", icon: ICONS.platforms },
  { id: "queue", label: "المتابعة", icon: ICONS.queue },
  { id: "premium", label: "Premium", icon: ICONS.premium },
  { id: "privacy", label: "الخصوصية", icon: ICONS.privacy },
];

const QUICK_IDEAS = [
  { emoji: "☕", text: "روتين صباحي بسيط لزيادة التركيز بدون قهوة" },
  { emoji: "📸", text: "3 حيل لتصوير المنتجات بالهاتف بميزانية صفر" },
  { emoji: "📚", text: "كيف تخطط أسبوعاً كاملاً من المحتوى في 30 دقيقة" },
  { emoji: "🥗", text: "وجبة سريعة صحية للطلاب بمكونات متوفرة" },
  { emoji: "🌿", text: "أخطاء شائعة تجعل نباتات المنزل تذبل" },
];

const TIPS = [
  "أول 3 ثوانٍ تصنع القرار: ابدأ بسؤال أو معلومة مفاجئة، ثم اشرح الفائدة، واختم بدعوة واضحة.",
  "اجعل كل منصة مختلفة فعلاً: لا تنسخ نفس النص — تيك توك يحتاج خطافاً، وإنستغرام يحتاج تعليقاً قابلاً للحفظ.",
  "الوقت المقترح نقطة بداية لا قاعدة: راقب تحليلات حسابك أسبوعين ثم ثبّت الأوقات التي تعمل مع جمهورك.",
  "اكتب سكربتاً بصوت عالٍ قبل التصوير؛ الجمل التي تتعثر فيها هي التي تحتاج تبسيطاً.",
  "الهاشتاغات القوية تصف الموضوع، لا تلاحق الترند فقط. ابدأ بكلمات جمهورك الفعلية.",
  "احفظ نسخة احتياطية JSON كل أسبوع؛ بياناتك محلية، والنسخة الاحتياطية هي شبكة الأمان.",
];

/* =========================================================
   Language content packs
   ========================================================= */
const PACKS = {
  ar: {
    dir: "rtl",
    fallback: "خطوة عملية واحدة يمكنك تطبيقها اليوم",
    labels: {
      hook: "الخطاف",
      script: "السكربت",
      caption: "التعليق",
      hashtags: "الهاشتاغات",
      time: "أفضل وقت",
      scene: "المشهد",
      onScreen: "على الشاشة",
      voiceover: "التعليق الصوتي",
      visual: "لقطة مقترحة",
      close: "الخاتمة",
      sec: "ث",
    },
    hooks: {
      quick: [
        "إذا كنت تبحث عن طريقة أبسط لـ{title}، توقف 3 ثوانٍ 👇",
        "هذه أسرع نصيحة عن {title} لن تجدها في مكان آخر ✨",
        "لا تبدأ في {title} قبل أن تعرف هذه النقطة ⚡",
      ],
      story: [
        "قبل سنة كنت أتمنى فقط أن أفهم {title}… واليوم صار الأمر مختلفاً تماماً 👀",
        "جرّبت كل الطرق في {title}، وهذه هي الخلاصة التي كنت أتمنى معرفتها من البداية 💭",
        "أكثر شيء ندمت عليه في {title}؟ أنني انتظرت كثيراً قبل أن أبدأ.",
      ],
      list: [
        "3 أمور عن {title} ستوفر عليك وقتاً وجهداً — الثالثة مهمة 👇",
        "احفظ هذه القائمة: أفضل ما تعلمته عن {title} ✨",
        "لو عدت للبداية في {title}، سأركّز على هذه النقاط فقط:",
      ],
      tutorial: [
        "دقيقة واحدة تكفي لتتعلم {title} — خطوة بخطوة 👇",
        "شرح مبسّط لـ{title} بدون تعقيد ✨",
        "إذا كنت مبتدئاً في {title}، هذا الفيديو لك:",
      ],
      product: [
        "إذا كانت {title} تأخذ منك وقتاً كل يوم، هذا الحل سيغيّر الروتين ⚡",
        "المشكلة ليست في {title}… المشكلة في الطريقة التي نبدأ بها 👇",
        "جرّب هذا الحل لـ{title} لمدة أسبوع فقط، ثم احكم بنفسك.",
      ],
    },
    beats: {
      quick: [
        "المشكلة الشائعة: نتعامل مع {title} كأنها مهمة كبيرة، فنؤجلها بدل أن نبدأ بخطوة صغيرة.",
        "الحل العملي: افصل {title} إلى خطوة واحدة قابلة للتنفيذ اليوم، وحدّد لها 10 دقائق فقط.",
        "النتيجة: التكرار الصغير يبني الزخم، وبعد أسبوع ستلاحظ فرقاً واضحاً في {title}.",
      ],
      story: [
        "البداية: كنت أحاول إتقان {title} وأقارن نفسي بالآخرين، فكان كل شيء يبدو أصعب مما هو.",
        "التحول: قررت أن أتوقف عن البحث عن الطريقة المثالية وأبدأ بأبسط نسخة ممكنة.",
        "ما تغيّر: صار التقدم واضحاً كل يوم، واكتشفت أن الاستمرار أهم من البداية المثالية.",
        "الدرس: {title} ليست سباقاً، بل خطوة صغيرة تتكرر حتى تصبح عادة.",
      ],
      list: [
        "أولاً: ابدأ بهدف واحد واضح لـ{title}، واكتبه في جملة واحدة لا أكثر.",
        "ثانياً: جهّز أدواتك مسبقاً حتى لا يوقفك أي عائق صغير عند التنفيذ.",
        "ثالثاً: خصّص وقتاً ثابتاً في اليوم، ولو 10 دقائق فقط.",
        "رابعاً: راجع النتيجة كل أسبوع وعدّل بدل أن تتوقف.",
      ],
      tutorial: [
        "الخطوة 1: افهم الهدف من {title} وحدّد النتيجة التي تريدها بنهاية اليوم.",
        "الخطوة 2: نفّذ النسخة الأولى بسرعة، حتى لو كانت بسيطة — الكمال لاحقاً.",
        "الخطوة 3: اختبر النتيجة، واكتب ملاحظة واحدة عمّا نجح وما يحتاج تحسيناً.",
        "الخطوة 4: كرّر الخطوات الثلاث لمدة أسبوع، وستلاحظ أن {title} أصبحت أسهل.",
      ],
      product: [
        "المشكلة: {title} تستهلك وقتك في التفاصيل الصغيرة بدل النتيجة الكبيرة.",
        "الحل: طريقة أبسط تركّز على ما يهم فعلاً وتقلّل الخطوات غير الضرورية.",
        "الدليل: جرّبها مرة واحدة وقارن الوقت والجهد قبل وبعد.",
        "الخطوة التالية: ابدأ اليوم، ولا تنتظر أن تصبح الظروف مثالية.",
      ],
    },
    ctas: {
      tiktok: [
        "احفظ الفيديو قبل أن يضيع 📌",
        "شارك هذا مع من يحتاجه 🔁",
        "اكتب «تم» في التعليقات وسأرسل لك الباقي 👇",
      ],
      instagram: [
        "احفظ المنشور للرجوع إليه لاحقاً 📌",
        "شاركه مع صديق يحتاج هذه الفكرة ↗️",
        "اكتب رأيك في التعليقات — أقرأ كل تعليق 👇",
      ],
      facebook: [
        "ما أكبر تحدٍّ يواجهك في هذا الموضوع؟ شاركنا في التعليقات.",
        "إذا أفادك المنشور، شاركه مع من يهمه الأمر.",
        "احفظ المنشور وارجع له عند التنفيذ.",
      ],
    },
    questions: [
      "ما أكبر عقبة تواجهك في هذا الموضوع؟",
      "هل جرّبت هذه الطريقة من قبل؟",
      "أي نقطة ستنفذها أولاً؟",
    ],
    visuals: [
      "لقطة قريبة للوجه",
      "لقطة B-roll للموضوع",
      "نص كبير على الشاشة",
      "مقارنة قبل وبعد",
      "لقطة يدين أثناء التنفيذ",
    ],
    toneLines: {
      friendly: "خذها ببساطة، وابدأ بما تستطيع اليوم.",
      educational: "طبّق الخطوات بالترتيب، وسترى الفرق.",
      bold: "توقف عن التأجيل، وابدأ الآن.",
    },
    baseTags: {
      tiktok: ["#تيك_توك", "#fyp", "#foryou", "#محتوى_عربي"],
      instagram: ["#انستغرام", "#reels", "#explore", "#محتوى_هادف"],
      facebook: ["#فيسبوك", "#محتوى_مفيد", "#نصائح"],
    },
    typeTags: {
      tip: ["#نصائح", "#حيل"],
      tutorial: ["#شرح", "#تعلم"],
      story: ["#قصة", "#تجربة"],
      product: ["#منتج", "#مراجعة"],
      list: ["#قائمة", "#أفكار"],
      opinion: ["#رأي", "#نقاش"],
      bts: ["#كواليس", "#خلف_الكواليس"],
    },
  },

  fr: {
    dir: "ltr",
    fallback: "une action concrète que tu peux appliquer aujourd'hui",
    labels: {
      hook: "Accroche",
      script: "Script",
      caption: "Légende",
      hashtags: "Hashtags",
      time: "Meilleur moment",
      scene: "Scène",
      onScreen: "À l'écran",
      voiceover: "Voix off",
      visual: "Plan suggéré",
      close: "Conclusion",
      sec: "s",
    },
    hooks: {
      quick: [
        "Si tu cherches une méthode plus simple pour {title}, reste 3 secondes 👇",
        "Voici le conseil sur {title} que j'aurais aimé connaître plus tôt ✨",
        "Ne commence pas {title} sans savoir ça ⚡",
      ],
      story: [
        "Il y a un an, je voulais juste comprendre {title}… aujourd'hui, tout a changé 👀",
        "J'ai testé toutes les méthodes pour {title}. Voici ce que j'aurais aimé savoir dès le début 💭",
        "Ma plus grande erreur avec {title} ? Avoir attendu trop longtemps avant de commencer.",
      ],
      list: [
        "3 choses sur {title} qui vont te faire gagner du temps — la 3e est essentielle 👇",
        "Garde cette liste : le meilleur de ce que j'ai appris sur {title} ✨",
        "Si je recommençais {title}, voici les seuls points sur lesquels je me concentrerais :",
      ],
      tutorial: [
        "Une minute suffit pour apprendre {title} — étape par étape 👇",
        "{title}, expliqué simplement et sans complications ✨",
        "Si tu débutes avec {title}, cette vidéo est pour toi :",
      ],
      product: [
        "Si {title} te prend du temps chaque jour, cette solution va changer ta routine ⚡",
        "Le problème n'est pas {title}… c'est la façon dont on commence 👇",
        "Teste cette solution pour {title} pendant une semaine, puis juge par toi-même.",
      ],
    },
    beats: {
      quick: [
        "Le problème : on traite {title} comme une grosse tâche, alors on reporte au lieu de commencer petit.",
        "La solution : découpe {title} en une seule action à faire aujourd'hui, en 10 minutes maximum.",
        "Le résultat : la répétition crée l'élan. Après une semaine, tu verras déjà la différence.",
      ],
      story: [
        "Le début : je voulais maîtriser {title} et je me comparais aux autres, alors tout semblait plus compliqué que nécessaire.",
        "Le déclic : j'ai arrêté de chercher la méthode parfaite pour commencer par la version la plus simple.",
        "Ce qui a changé : les progrès sont devenus visibles chaque jour. La régularité compte plus que le départ parfait.",
        "La leçon : {title} n'est pas une course, mais une petite étape répétée jusqu'à devenir une habitude.",
      ],
      list: [
        "1. Commence par un objectif clair pour {title} et écris-le en une seule phrase.",
        "2. Prépare tes outils à l'avance pour éviter les petits blocages au moment d'agir.",
        "3. Réserve un créneau fixe chaque jour, même 10 minutes suffisent.",
        "4. Fais le point chaque semaine et ajuste au lieu de tout arrêter.",
      ],
      tutorial: [
        "Étape 1 : clarifie l'objectif de {title} et le résultat que tu veux obtenir aujourd'hui.",
        "Étape 2 : réalise une première version rapidement, même imparfaite. Tu l'amélioreras ensuite.",
        "Étape 3 : teste le résultat et note une seule chose à améliorer.",
        "Étape 4 : répète ces trois étapes pendant une semaine, {title} deviendra plus simple.",
      ],
      product: [
        "Le problème : {title} te fait perdre du temps dans les détails au lieu de produire le résultat attendu.",
        "La solution : une méthode plus simple qui se concentre sur l'essentiel et réduit les étapes inutiles.",
        "La preuve : teste-la une fois et compare le temps et l'énergie avant/après.",
        "La prochaine étape : commence aujourd'hui, sans attendre des conditions parfaites.",
      ],
    },
    ctas: {
      tiktok: [
        "Enregistre la vidéo avant de la perdre 📌",
        "Partage-la avec quelqu'un qui en a besoin 🔁",
        "Écris « fait » en commentaire 👇",
      ],
      instagram: [
        "Enregistre ce post pour plus tard 📌",
        "Partage-le avec un ami qui en a besoin ↗️",
        "Dis-moi ce que tu en penses en commentaire 👇",
      ],
      facebook: [
        "Quel est ton plus grand défi sur ce sujet ? Partage-le en commentaire.",
        "Si ce post t'a aidé, partage-le à ton tour.",
        "Enregistre le post pour y revenir plus tard.",
      ],
    },
    questions: [
      "Quel est ton plus grand obstacle sur ce sujet ?",
      "As-tu déjà testé cette méthode ?",
      "Quelle étape vas-tu appliquer en premier ?",
    ],
    visuals: [
      "Gros plan sur le visage",
      "Plan B-roll du sujet",
      "Texte animé à l'écran",
      "Comparaison avant/après",
      "Mains en action",
    ],
    toneLines: {
      friendly: "Fais simple et commence avec ce que tu as aujourd'hui.",
      educational: "Applique les étapes dans l'ordre et tu verras la différence.",
      bold: "Arrête d'attendre et commence maintenant.",
    },
    baseTags: {
      tiktok: ["#tiktok", "#pourtoi", "#fyp", "#créationdecontenu"],
      instagram: ["#instagram", "#reels", "#explore", "#contenuutile"],
      facebook: ["#facebook", "#conseils", "#contenu"],
    },
    typeTags: {
      tip: ["#astuces", "#conseils"],
      tutorial: ["#tutoriel", "#apprendre"],
      story: ["#histoire", "#expérience"],
      product: ["#produit", "#test"],
      list: ["#liste", "#idees"],
      opinion: ["#avis", "#debat"],
      bts: ["#coulisses", "#backstage"],
    },
  },

  en: {
    dir: "ltr",
    fallback: "one concrete step you can apply today",
    labels: {
      hook: "Hook",
      script: "Script",
      caption: "Caption",
      hashtags: "Hashtags",
      time: "Best time",
      scene: "Scene",
      onScreen: "On screen",
      voiceover: "Voiceover",
      visual: "Suggested shot",
      close: "Outro",
      sec: "s",
    },
    hooks: {
      quick: [
        "If you're looking for a simpler way to handle {title}, stop for 3 seconds 👇",
        "This is the fastest tip about {title} you won't hear anywhere else ✨",
        "Don't start {title} before you know this ⚡",
      ],
      story: [
        "A year ago I just wanted to understand {title}… today it's a completely different story 👀",
        "I tried every approach to {title}. Here's what I wish I'd known from day one 💭",
        "My biggest regret with {title}? Waiting so long to start.",
      ],
      list: [
        "3 things about {title} that will save you time — the third one matters 👇",
        "Save this list: the best of what I've learned about {title} ✨",
        "If I started {title} over, these are the only points I'd focus on:",
      ],
      tutorial: [
        "One minute is enough to learn {title} — step by step 👇",
        "{title}, explained simply with zero fluff ✨",
        "If you're new to {title}, this video is for you:",
      ],
      product: [
        "If {title} eats up your day, this solution will change your routine ⚡",
        "The problem isn't {title}… it's how we start 👇",
        "Try this solution for {title} for one week, then judge for yourself.",
      ],
    },
    beats: {
      quick: [
        "The common problem: we treat {title} like a huge task, so we delay instead of starting small.",
        "The practical fix: break {title} into one action you can do today, in 10 minutes max.",
        "The result: small repetition builds momentum, and after a week you'll see a clear difference.",
      ],
      story: [
        "The start: I was trying to master {title} and comparing myself to others, so everything felt harder than it was.",
        "The shift: I stopped chasing the perfect method and began with the simplest possible version.",
        "What changed: progress became visible every day, and consistency mattered more than a perfect start.",
        "The lesson: {title} isn't a race, it's a small step repeated until it becomes a habit.",
      ],
      list: [
        "First: set one clear goal for {title} and write it in a single sentence.",
        "Second: prepare your tools in advance so small obstacles don't stop you.",
        "Third: block a fixed time each day, even if it's only 10 minutes.",
        "Fourth: review every week and adjust instead of quitting.",
      ],
      tutorial: [
        "Step 1: clarify the goal of {title} and the result you want by the end of the day.",
        "Step 2: build a quick first version, even if it's rough — polish comes later.",
        "Step 3: test the result and write one note about what worked and what needs work.",
        "Step 4: repeat these three steps for a week and {title} will feel much easier.",
      ],
      product: [
        "The problem: {title} drains your time on small details instead of the big result.",
        "The solution: a simpler approach that focuses on what matters and cuts unnecessary steps.",
        "The proof: try it once and compare the time and effort before and after.",
        "Next step: start today and stop waiting for perfect conditions.",
      ],
    },
    ctas: {
      tiktok: [
        "Save this video before it's gone 📌",
        "Share it with someone who needs it 🔁",
        "Comment «done» and I'll send the rest 👇",
      ],
      instagram: [
        "Save this post for later 📌",
        "Share it with a friend who needs this ↗️",
        "Tell me what you think in the comments 👇",
      ],
      facebook: [
        "What's the biggest challenge you face with this? Share it below.",
        "If this helped, share it with someone who needs it.",
        "Save this post and come back to it when you start.",
      ],
    },
    questions: [
      "What's your biggest obstacle here?",
      "Have you tried this approach before?",
      "Which step will you do first?",
    ],
    visuals: [
      "Close-up on your face",
      "B-roll of the topic",
      "Large on-screen text",
      "Before/after comparison",
      "Hands in action",
    ],
    toneLines: {
      friendly: "Keep it simple and start with what you have today.",
      educational: "Apply the steps in order and you'll see the difference.",
      bold: "Stop waiting and start now.",
    },
    baseTags: {
      tiktok: ["#tiktok", "#fyp", "#foryou", "#contentcreator"],
      instagram: ["#instagram", "#reels", "#explore", "#creatortips"],
      facebook: ["#facebook", "#tips", "#content"],
    },
    typeTags: {
      tip: ["#tips", "#hacks"],
      tutorial: ["#tutorial", "#learn"],
      story: ["#story", "#experience"],
      product: ["#product", "#review"],
      list: ["#list", "#ideas"],
      opinion: ["#opinion", "#discussion"],
      bts: ["#bts", "#behindthescenes"],
    },
  },

  es: {
    dir: "ltr",
    fallback: "una acción concreta que puedes aplicar hoy",
    labels: {
      hook: "Gancho",
      script: "Guion",
      caption: "Texto",
      hashtags: "Hashtags",
      time: "Mejor momento",
      scene: "Escena",
      onScreen: "En pantalla",
      voiceover: "Voz en off",
      visual: "Plano sugerido",
      close: "Cierre",
      sec: "s",
    },
    hooks: {
      quick: [
        "Si buscas una forma más simple de {title}, espera 3 segundos 👇",
        "Este es el consejo sobre {title} que me hubiera gustado conocer antes ✨",
        "No empieces {title} sin saber esto ⚡",
      ],
      story: [
        "Hace un año solo quería entender {title}… hoy todo es diferente 👀",
        "Probé todos los métodos para {title}. Esto es lo que me hubiera gustado saber desde el principio 💭",
        "¿Mi mayor error con {title}? Esperar demasiado para empezar.",
      ],
      list: [
        "3 cosas sobre {title} que te ahorrarán tiempo — la tercera importa 👇",
        "Guarda esta lista: lo mejor que aprendí sobre {title} ✨",
        "Si volviera a empezar con {title}, solo me enfocaría en estos puntos:",
      ],
      tutorial: [
        "Un minuto basta para aprender {title} — paso a paso 👇",
        "{title}, explicado simple y sin complicaciones ✨",
        "Si estás empezando con {title}, este video es para ti:",
      ],
      product: [
        "Si {title} te quita tiempo cada día, esta solución cambiará tu rutina ⚡",
        "El problema no es {title}… es cómo empezamos 👇",
        "Prueba esta solución para {title} durante una semana y decide por ti mismo.",
      ],
    },
    beats: {
      quick: [
        "El problema común: tratamos {title} como una tarea enorme, así que la posponemos en vez de empezar pequeño.",
        "La solución práctica: divide {title} en una sola acción para hoy, en 10 minutos como máximo.",
        "El resultado: la repetición crea impulso y en una semana notarás la diferencia.",
      ],
      story: [
        "El inicio: intentaba dominar {title} y me comparaba con los demás, así que todo parecía más difícil.",
        "El cambio: dejé de buscar el método perfecto y empecé por la versión más simple.",
        "Lo que cambió: el progreso se volvió visible cada día, y la constancia importó más que un inicio perfecto.",
        "La lección: {title} no es una carrera, es un paso pequeño que se repite hasta volverse hábito.",
      ],
      list: [
        "Primero: define un objetivo claro para {title} y escríbelo en una sola frase.",
        "Segundo: prepara tus herramientas con antelación para que nada te detenga.",
        "Tercero: reserva un horario fijo cada día, aunque sean solo 10 minutos.",
        "Cuarto: revisa cada semana y ajusta en lugar de abandonar.",
      ],
      tutorial: [
        "Paso 1: aclara el objetivo de {title} y el resultado que quieres al final del día.",
        "Paso 2: crea una primera versión rápida, aunque sea imperfecta; ya la mejorarás.",
        "Paso 3: prueba el resultado y anota una cosa que mejorar.",
        "Paso 4: repite estos tres pasos durante una semana y {title} será mucho más fácil.",
      ],
      product: [
        "El problema: {title} te hace perder tiempo en detalles pequeños en lugar del resultado importante.",
        "La solución: un método más simple que se centra en lo esencial y elimina pasos innecesarios.",
        "La prueba: pruébalo una vez y compara el tiempo y el esfuerzo antes y después.",
        "Siguiente paso: empieza hoy y no esperes condiciones perfectas.",
      ],
    },
    ctas: {
      tiktok: [
        "Guarda el video antes de perderlo 📌",
        "Compártelo con quien lo necesite 🔁",
        "Escribe «hecho» en comentarios 👇",
      ],
      instagram: [
        "Guarda este post para después 📌",
        "Compártelo con un amigo que lo necesite ↗️",
        "Cuéntame qué opinas en comentarios 👇",
      ],
      facebook: [
        "¿Cuál es tu mayor reto con este tema? Cuéntalo abajo.",
        "Si te sirvió, compártelo con alguien que lo necesite.",
        "Guarda el post y vuelve a él cuando empieces.",
      ],
    },
    questions: [
      "¿Cuál es tu mayor obstáculo con este tema?",
      "¿Ya probaste este método?",
      "¿Qué paso harás primero?",
    ],
    visuals: [
      "Primer plano del rostro",
      "Plano B-roll del tema",
      "Texto grande en pantalla",
      "Comparación antes y después",
      "Manos en acción",
    ],
    toneLines: {
      friendly: "Hazlo simple y empieza con lo que tienes hoy.",
      educational: "Aplica los pasos en orden y verás la diferencia.",
      bold: "Deja de esperar y empieza ahora.",
    },
    baseTags: {
      tiktok: ["#tiktok", "#parati", "#fyp", "#creadordecontenido"],
      instagram: ["#instagram", "#reels", "#explorar", "#contenidoutil"],
      facebook: ["#facebook", "#consejos", "#contenido"],
    },
    typeTags: {
      tip: ["#consejos", "#trucos"],
      tutorial: ["#tutorial", "#aprender"],
      story: ["#historia", "#experiencia"],
      product: ["#producto", "#reseña"],
      list: ["#lista", "#ideas"],
      opinion: ["#opinión", "#debate"],
      bts: ["#detrasdelcamaras", "#bts"],
    },
  },
};

/* Neutral scaffold for custom / unsupported languages. It keeps the structure
   and lets the creator rewrite the wording in their own language. */
const NEUTRAL_PACK = {
  dir: "auto",
  neutral: true,
  fallback: "one clear step you can apply today",
  labels: PACKS.en.labels,
  hooks: PACKS.en.hooks,
  beats: PACKS.en.beats,
  ctas: PACKS.en.ctas,
  questions: PACKS.en.questions,
  visuals: PACKS.en.visuals,
  toneLines: PACKS.en.toneLines,
  baseTags: PACKS.en.baseTags,
  typeTags: PACKS.en.typeTags,
};

/* =========================================================
   Constants & tiny helpers
   ========================================================= */
const VIEWS = ["studio", "platforms", "queue", "premium", "privacy"];
const VIEW_TITLES = {
  studio: "الاستوديو",
  platforms: "المنصات والأوقات",
  queue: "قائمة المتابعة",
  premium: "Premium",
  privacy: "الخصوصية والبيانات",
};
const SAVE_LABELS = {
  saved: "محفوظ محلياً",
  saving: "جارٍ الحفظ…",
  error: "تعذّر الحفظ",
};

const $ = (selector, scope) => (scope || document).querySelector(selector);
const $$ = (selector, scope) => Array.from((scope || document).querySelectorAll(selector));

function esc(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function attr(value) {
  return esc(value).replace(/`/g, "&#96;");
}

function uid(prefix) {
  return `${prefix || "id"}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function hashCode(text) {
  let hash = 0;
  const str = String(text || "");
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

function pickBySeed(list, seed) {
  if (!Array.isArray(list) || !list.length) return "";
  return list[seed % list.length];
}

function pickUniqueBySeed(list, seed, exclude) {
  if (!Array.isArray(list) || !list.length) return "";
  const blocked = Array.isArray(exclude) ? exclude : [];
  const start = Math.abs(seed) % list.length;
  for (let step = 0; step < list.length; step += 1) {
    const candidate = list[(start + step) % list.length];
    if (!blocked.includes(candidate)) return candidate;
  }
  return list[start];
}

function truncateHook(text, max) {
  const clean = String(text || "").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const space = cut.lastIndexOf(" ");
  const head = (space > max * 0.55 ? cut.slice(0, space) : cut).replace(/[\s،,:;.\-–—]+$/, "");
  return `${head}…`;
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

function toISODate(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function isValidDateStr(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function isValidTimeStr(value) {
  return typeof value === "string" && /^\d{2}:\d{2}$/.test(value);
}

function parseLocalDateTime(dateStr, timeStr) {
  if (!isValidDateStr(dateStr) || !isValidTimeStr(timeStr)) return null;
  const date = new Date(`${dateStr}T${timeStr}:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function localeFor(lang) {
  if (lang === "ar") return AR_LOCALE;
  if (lang === "fr") return "fr-FR";
  if (lang === "es") return "es-ES";
  return "en-GB";
}

function formatDateLabel(dateStr, lang) {
  const date = parseLocalDateTime(dateStr, "12:00");
  if (!date) return "";
  try {
    return new Intl.DateTimeFormat(localeFor(lang), {
      weekday: "long",
      day: "numeric",
      month: "short",
    }).format(date);
  } catch (error) {
    return dateStr;
  }
}

function formatTimeLabel(timeStr, lang) {
  const date = parseLocalDateTime("2026-01-01", timeStr);
  if (!date) return "";
  try {
    return new Intl.DateTimeFormat(localeFor(lang), {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(date);
  } catch (error) {
    return timeStr;
  }
}

function formatSchedule(time, lang) {
  if (!time || (!time.date && !time.time)) return "";
  const datePart = time.date ? formatDateLabel(time.date, lang) : "";
  const timePart = time.time ? formatTimeLabel(time.time, lang) : "";
  return [datePart, timePart].filter(Boolean).join(" · ");
}

function formatRelative(ms) {
  if (!Number.isFinite(ms) || ms <= 0) return "الآن";
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.max(1, Math.round((ms % 3600000) / 60000));
  if (hours >= 24) {
    const days = Math.floor(hours / 24);
    return `${days} يوم${days === 2 ? "" : "اً"}`;
  }
  if (hours >= 1) return `${hours} ساعة`;
  return `${minutes} دقيقة`;
}

function formatBytes(bytes) {
  const value = Number(bytes) || 0;
  if (value < 1024) return `${value} بايت`;
  if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} ك.ب`;
  return `${(value / (1024 * 1024)).toFixed(2)} م.ب`;
}

function detectLanguage(text) {
  const value = String(text || "");
  if (/[\u0600-\u06FF\u0750-\u077F]/.test(value)) return "ar";
  if (/[àâçéèêëîïôûùüÿœæ]/i.test(value)) return "fr";
  if (/[ñáíóú¿¡]/i.test(value)) return "es";
  if (/\b(avec|pour|vous|nous|dans|une|des|est|sur|pas|plus|mais|comment)\b/i.test(value)) return "fr";
  if (/\b(para|con|como|pero|esto|esta|este|los|las|una|por|más|muy|desde|cuando)\b/i.test(value)) return "es";
  if (/[a-z]/i.test(value)) return "en";
  return "ar";
}

function resolveLanguage(selected, title, topic) {
  if (selected === "custom") return "custom";
  if (selected && selected !== "auto" && PACKS[selected]) return selected;
  return detectLanguage(`${title || ""} ${topic || ""}`);
}

function packFor(resolved) {
  if (resolved === "custom") return NEUTRAL_PACK;
  return PACKS[resolved] || PACKS.ar;
}

function languageLabel(lang, customLanguage) {
  if (lang === "custom") return customLanguage ? customLanguage : "لغة مخصصة";
  const meta = LANGUAGES[lang];
  return meta ? meta.name : "العربية";
}

function fillTemplate(template, context) {
  return String(template || "")
    .replace(/\{title\}/g, () => context.title)
    .replace(/\{topic\}/g, () => context.topic || context.title)
    .replace(/\{fallback\}/g, () => context.fallback);
}

function downloadFile(filename, content, type) {
  try {
    const blob = new Blob([content], { type: type || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return true;
  } catch (error) {
    toast("تعذّر إنشاء الملف على هذا المتصفح.", "error");
    return false;
  }
}

function copyText(text) {
  const value = String(text == null ? "" : text);
  if (!value) return Promise.resolve(false);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(value).then(
      () => true,
      () => copyWithFallback(value)
    );
  }
  return Promise.resolve(copyWithFallback(value));
}

function copyWithFallback(text) {
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch (error) {
    return false;
  }
}

/* =========================================================
   Time suggestions
   ========================================================= */
function nextOccurrence(dayIndex, hour, minute) {
  const now = new Date();
  const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute, 0, 0);
  let diff = (dayIndex - target.getDay() + 7) % 7;
  if (diff === 0 && target.getTime() <= now.getTime()) diff = 7;
  target.setDate(target.getDate() + diff);
  return {
    date: toISODate(target),
    time: `${pad2(hour)}:${pad2(minute)}`,
  };
}

function suggestTimeFor(platformId, variant) {
  const platform = PLATFORMS[platformId] || PLATFORMS.tiktok;
  const best = platform.best;
  const dayIndex = best.days[(variant || 0) % best.days.length];
  return nextOccurrence(dayIndex, best.hour, best.minute);
}

function normalizeTime(raw) {
  const source = raw && typeof raw === "object" ? raw : {};
  return {
    date: isValidDateStr(source.date) ? source.date : "",
    time: isValidTimeStr(source.time) ? source.time : "",
    adopted: Boolean(source.adopted),
    suggestedDate: isValidDateStr(source.suggestedDate) ? source.suggestedDate : "",
    suggestedTime: isValidTimeStr(source.suggestedTime) ? source.suggestedTime : "",
  };
}

/* =========================================================
   State
   ========================================================= */
function createState() {
  const now = Date.now();
  return {
    schema: SCHEMA_VERSION,
    ideas: [],
    plan: { premium: false, since: null },
    trial: { startedAt: now },
    quota: {
      phase: "trial",
      cycleStart: now,
      cycleMs: TRIAL_CYCLE_MS,
      limit: FREE_ACTIVE_LIMIT,
      used: 0,
      bonus: 0,
      adUsedCycle: 0,
    },
    settings: {
      language: "auto",
      customLanguage: "",
      tone: "friendly",
      type: "tip",
      status: "ready",
    },
    draft: {
      title: "",
      topic: "",
      type: "tip",
      status: "ready",
      language: "auto",
      customLanguage: "",
      tone: "friendly",
      template: "quick",
      platforms: ["tiktok", "instagram"],
    },
    meta: { createdAt: now, lastSaved: 0, lastIdeaId: null },
    ui: {
      view: "studio",
      queueStatus: "all",
      queuePlatform: "all",
      queueSearch: "",
      libraryPlatform: "all",
    },
  };
}

function normalizeIdea(raw) {
  if (!raw || typeof raw !== "object") return null;
  const platforms = Array.isArray(raw.platforms)
    ? Array.from(new Set(raw.platforms.filter((item) => PLATFORMS[item])))
    : [];
  const content = {};
  platforms.forEach((platform) => {
    const source = raw.content && raw.content[platform] ? raw.content[platform] : {};
    content[platform] = {
      hook: String(source.hook || ""),
      script: String(source.script || ""),
      caption: String(source.caption || ""),
      hashtags: String(source.hashtags || ""),
      time: normalizeTime(source.time),
    };
  });
  const createdAt = Number(raw.createdAt) || Date.now();
  return {
    id: String(raw.id || uid("idea")),
    title: String(raw.title || "بدون عنوان").slice(0, 160),
    topic: String(raw.topic || "").slice(0, 1200),
    type: CONTENT_TYPES[raw.type] ? raw.type : "tip",
    status: STATUSES[raw.status] ? raw.status : "idea",
    language: LANGUAGES[raw.language] ? raw.language : "auto",
    resolvedLanguage:
      raw.resolvedLanguage === "custom"
        ? "custom"
        : PACKS[raw.resolvedLanguage]
          ? raw.resolvedLanguage
          : "ar",
    customLanguage: String(raw.customLanguage || ""),
    tone: TONES[raw.tone] ? raw.tone : "friendly",
    template: TEMPLATES[raw.template] ? raw.template : "quick",
    platforms,
    content,
    createdAt,
    updatedAt: Number(raw.updatedAt) || createdAt,
  };
}

function hydrateState(parsed) {
  const base = createState();
  if (!parsed || typeof parsed !== "object") return base;
  const state = { ...base };
  state.plan = { ...base.plan, ...(parsed.plan && typeof parsed.plan === "object" ? parsed.plan : {}) };
  state.plan.premium = Boolean(state.plan.premium);
  state.plan.since = Number(state.plan.since) || null;
  state.trial = { ...base.trial, ...(parsed.trial && typeof parsed.trial === "object" ? parsed.trial : {}) };
  state.trial.startedAt = Number(state.trial.startedAt) || Date.now();
  state.quota = { ...base.quota, ...(parsed.quota && typeof parsed.quota === "object" ? parsed.quota : {}) };
  state.quota.cycleStart = Number(state.quota.cycleStart) || Date.now();
  state.quota.used = Math.max(0, Number(state.quota.used) || 0);
  state.quota.bonus = Math.max(0, Number(state.quota.bonus) || 0);
  state.quota.adUsedCycle = Number(state.quota.adUsedCycle) || 0;
  state.settings = { ...base.settings, ...(parsed.settings && typeof parsed.settings === "object" ? parsed.settings : {}) };
  state.draft = { ...base.draft, ...(parsed.draft && typeof parsed.draft === "object" ? parsed.draft : {}) };
  state.draft.platforms = Array.isArray(state.draft.platforms)
    ? state.draft.platforms.filter((item) => PLATFORMS[item])
    : base.draft.platforms.slice();
  state.meta = { ...base.meta, ...(parsed.meta && typeof parsed.meta === "object" ? parsed.meta : {}) };
  state.ui = { ...base.ui, ...(parsed.ui && typeof parsed.ui === "object" ? parsed.ui : {}) };
  state.ideas = Array.isArray(parsed.ideas)
    ? parsed.ideas.map(normalizeIdea).filter(Boolean)
    : [];
  return state;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createState();
    const parsed = JSON.parse(raw);
    if (parsed && parsed.schema && parsed.schema > SCHEMA_VERSION) {
      return hydrateState(parsed);
    }
    return hydrateState(parsed);
  } catch (error) {
    return createState();
  }
}

let state = loadState();
let saveTimer = null;
let saveFailed = false;

function saveState(immediate) {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  const commit = () => {
    try {
      state.meta.lastSaved = Date.now();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      saveFailed = false;
      setSaveState("saved");
    } catch (error) {
      setSaveState("error");
      if (!saveFailed) {
        saveFailed = true;
        toast("تعذّر الحفظ المحلي. تحقق من مساحة المتصفح أو الوضع الخاص.", "error");
      }
    }
  };
  if (immediate) {
    commit();
    return;
  }
  setSaveState("saving");
  saveTimer = setTimeout(commit, 400);
}

function setSaveState(mode) {
  const wrapper = $("#save-status");
  const label = $("#save-label");
  if (!wrapper || !label) return;
  wrapper.classList.toggle("is-saving", mode === "saving");
  wrapper.classList.toggle("is-error", mode === "error");
  label.textContent = SAVE_LABELS[mode] || SAVE_LABELS.saved;
}

/* =========================================================
   Quotas, trial & plan
   ========================================================= */
function isPremium() {
  return Boolean(state.plan && state.plan.premium);
}

function trialEndsAt() {
  return state.trial.startedAt + TRIAL_MS;
}

function trialActive(now) {
  const stamp = Number(now) || Date.now();
  return stamp < trialEndsAt();
}

function quotaConfig(phase) {
  if (phase === "premium") return { limit: Infinity, cycleMs: TRIAL_CYCLE_MS };
  if (phase === "free") return { limit: POST_TRIAL_LIMIT, cycleMs: POST_TRIAL_CYCLE_MS };
  return { limit: FREE_ACTIVE_LIMIT, cycleMs: TRIAL_CYCLE_MS };
}

function syncQuota() {
  const now = Date.now();
  const phase = isPremium() ? "premium" : trialActive(now) ? "trial" : "free";
  if (state.quota.phase !== phase) {
    state.quota.phase = phase;
    state.quota.cycleStart = now;
    state.quota.used = 0;
    state.quota.bonus = 0;
    state.quota.adUsedCycle = 0;
  }
  const config = quotaConfig(phase);
  state.quota.limit = config.limit;
  state.quota.cycleMs = config.cycleMs;
  if (phase !== "premium") {
    let guard = 0;
    while (now - state.quota.cycleStart >= state.quota.cycleMs && guard < 500) {
      state.quota.cycleStart += state.quota.cycleMs;
      state.quota.used = 0;
      state.quota.bonus = 0;
      state.quota.adUsedCycle = 0;
      guard += 1;
    }
  }
  return phase;
}

function quotaLimit() {
  return isPremium() ? Infinity : state.quota.limit;
}

function quotaRemaining() {
  if (isPremium()) return Infinity;
  return Math.max(0, state.quota.limit + state.quota.bonus - state.quota.used);
}

function quotaPercent() {
  if (isPremium()) return 100;
  const total = Math.max(1, state.quota.limit + state.quota.bonus);
  return clamp(Math.round(((total - quotaRemaining()) / total) * 100), 0, 100);
}

function nextQuotaResetIn() {
  return Math.max(0, state.quota.cycleStart + state.quota.cycleMs - Date.now());
}

function trialDaysLeft() {
  return Math.max(0, Math.ceil((trialEndsAt() - Date.now()) / DAY_MS));
}

function activeIdeasCount() {
  return state.ideas.filter((idea) => idea.status !== "published").length;
}

function canAddActiveIdea(status) {
  if (isPremium()) return true;
  if (status === "published") return true;
  return activeIdeasCount() < FREE_ACTIVE_LIMIT;
}

function canMoveIdeaToStatus(idea, nextStatus) {
  if (!idea || !nextStatus) return false;
  if (isPremium() || nextStatus === "published" || idea.status !== "published") return true;
  return activeIdeasCount() < FREE_ACTIVE_LIMIT;
}

function canWatchAd() {
  if (isPremium()) return false;
  return state.quota.adUsedCycle !== state.quota.cycleStart;
}

/* =========================================================
   Generation engine
   ========================================================= */
function topicTagList(title, topic) {
  const stop = new Set([
    "the","and","for","with","that","this","from","your","you","are","how","what","why",
    "les","des","une","pour","avec","dans","est","sur","pas","plus","que","qui","comment",
    "los","las","una","para","con","como","pero","esto","esta","este","por","mas","muy",
    "من","في","على","عن","إلى","الى","مع","هذا","هذه","ذلك","التي","الذي","كيف","لماذا","ما","هو","هي","أن","ان","أو","او","ثم","كل","بعد","قبل","عند",
  ]);
  const words = String(`${title || ""} ${topic || ""}`)
    .replace(/[^\p{L}\p{N}\s#]/gu, " ")
    .split(/\s+/)
    .map((word) => word.replace(/^#+/, "").trim())
    .filter((word) => word.length >= 4 && !stop.has(word.toLowerCase()) && !/^\d+$/.test(word));
  const unique = [];
  words.forEach((word) => {
    const tag = `#${word.replace(/_/g, "")}`;
    if (!unique.some((item) => item.toLowerCase() === tag.toLowerCase())) unique.push(tag);
  });
  return unique.slice(0, 3);
}

function buildHashtags(platform, type, title, topic, pack) {
  const base = (pack.baseTags[platform] || []).slice();
  const typeTags = (pack.typeTags[type] || []).slice(0, 2);
  const derived = topicTagList(title, topic);
  const limit = platform === "instagram" ? 8 : platform === "facebook" ? 4 : 5;
  const merged = [];
  [...base, ...typeTags, ...derived].forEach((tag) => {
    const value = String(tag || "").trim();
    if (!value) return;
    if (!merged.some((item) => item.toLowerCase() === value.toLowerCase())) merged.push(value);
  });
  return merged.slice(0, limit).join(" ");
}

function buildPlatformContent(input, platform, pack, resolved, options) {
  const seed = hashCode(`${input.title}|${input.topic}|${input.type}|${input.tone}|${platform}`);
  const context = {
    title: input.title,
    topic: input.topic || input.title,
    fallback: pack.fallback,
  };
  const hookPool = (pack.hooks[input.template] || pack.hooks.quick || []).map((line) =>
    fillTemplate(line, context)
  );
  const beatPool = (pack.beats[input.template] || pack.beats.quick || []).map((line) =>
    fillTemplate(line, context)
  );
  const excludeHooks = (options && options.excludeHooks) || [];
  const rawHook = pickUniqueBySeed(hookPool, seed, excludeHooks) || input.title;
  const hook =
    platform === "tiktok" ? truncateHook(rawHook, 90) : rawHook;
  const beats = beatPool.length ? beatPool : [input.title];
  const cta = pickBySeed(pack.ctas[platform] || pack.ctas.tiktok, seed + 3);
  const question = pickBySeed(pack.questions, seed + 5);
  const visuals = pack.visuals;
  const toneLine = pack.toneLines[input.tone] || pack.toneLines.friendly;
  const hashtags = buildHashtags(platform, input.type, input.title, input.topic, pack);
  const labels = pack.labels;
  const suggestion = suggestTimeFor(platform, seed);
  let script = "";
  let caption = "";

  if (platform === "tiktok") {
    script = [
      `0–3 ${labels.sec} · ${labels.hook}`,
      hook,
      "",
      `3–10 ${labels.sec} · ${labels.scene}`,
      `${labels.visual}: ${pickBySeed(visuals, seed)}`,
      beats[0] || "",
      "",
      `10–20 ${labels.sec} · ${labels.voiceover}`,
      beats[1] || beats[0] || "",
      "",
      `${labels.close} · ${labels.onScreen}`,
      cta,
    ].join("\n");
    caption = [hook, "", beats[0] || "", "", cta, "", hashtags].join("\n").trim();
  } else if (platform === "instagram") {
    script = [
      `${labels.scene} 1 — ${pickBySeed(visuals, seed)}`,
      `${labels.onScreen}: ${hook}`,
      `${labels.voiceover}: ${beats[0] || ""}`,
      "",
      `${labels.scene} 2 — ${pickBySeed(visuals, seed + 1)}`,
      `${labels.voiceover}: ${beats[1] || beats[0] || ""}`,
      "",
      `${labels.close} — ${pickBySeed(visuals, seed + 2)}`,
      `${labels.voiceover}: ${cta}`,
    ].join("\n");
    caption = [
      hook,
      "",
      beats[0] || "",
      beats[1] ? `\n${beats[1]}` : "",
      "",
      `${toneLine}`,
      "",
      cta,
      "",
      hashtags,
    ]
      .filter((line, index, arr) => !(line === "" && arr[index - 1] === ""))
      .join("\n")
      .trim();
  } else {
    script = [
      hook,
      "",
      beats.slice(0, 3).join("\n\n"),
      "",
      `${question}`,
      cta,
    ].join("\n");
    caption = [
      hook,
      "",
      beats[0] || "",
      beats[1] || "",
      "",
      question,
      cta,
      "",
      hashtags,
    ]
      .filter(Boolean)
      .join("\n")
      .trim();
  }

  if (resolved === "custom") {
    script = `Neutral draft — rewrite in your language:\n\n${script}`;
    caption = `Neutral draft — rewrite in your language:\n\n${caption}`;
  }

  return {
    hook,
    script,
    caption,
    hashtags,
    time: {
      date: "",
      time: "",
      adopted: false,
      suggestedDate: suggestion.date,
      suggestedTime: suggestion.time,
    },
  };
}

function buildIdea(input) {
  const now = Date.now();
  const resolved = resolveLanguage(input.language, input.title, input.topic);
  const pack = packFor(resolved);
  const content = {};
  const usedHooks = [];
  input.platforms.forEach((platform) => {
    content[platform] = buildPlatformContent(input, platform, pack, resolved, {
      excludeHooks: usedHooks,
    });
    usedHooks.push(content[platform].hook);
  });
  return {
    id: uid("idea"),
    title: input.title,
    topic: input.topic,
    type: input.type,
    status: input.status,
    language: input.language,
    resolvedLanguage: resolved,
    customLanguage: input.customLanguage || "",
    tone: input.tone,
    template: input.template,
    platforms: input.platforms.slice(),
    content,
    createdAt: now,
    updatedAt: now,
  };
}

function regeneratePlatform(idea, platform) {
  const input = {
    title: idea.title,
    topic: idea.topic,
    type: idea.type,
    tone: idea.tone,
    template: idea.template,
  };
  const pack = packFor(idea.resolvedLanguage);
  const excludeHooks = (idea.platforms || [])
    .filter((item) => item !== platform && idea.content[item])
    .map((item) => idea.content[item].hook);
  idea.content[platform] = buildPlatformContent(input, platform, pack, idea.resolvedLanguage, {
    excludeHooks,
  });
  idea.updatedAt = Date.now();
}

/* =========================================================
   Toasts, modals & confirmation
   ========================================================= */
function toast(message, type) {
  const region = $("#toast-region");
  if (!region) return;
  const node = document.createElement("div");
  node.className = `toast${type ? ` toast--${type}` : ""}`;
  node.textContent = message;
  region.appendChild(node);
  while (region.children.length > 4) region.removeChild(region.firstElementChild);
  setTimeout(() => {
    node.classList.add("is-out");
    setTimeout(() => node.remove(), 260);
  }, 3400);
}

let lastFocusedElement = null;

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  lastFocusedElement = document.activeElement;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  const focusTarget = modal.querySelector("[data-autofocus]") || modal.querySelector("button, input, textarea, select");
  if (focusTarget) {
    setTimeout(() => {
      try {
        focusTarget.focus({ preventScroll: true });
      } catch (error) {
        focusTarget.focus();
      }
    }, 30);
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  if (!$(".modal:not([hidden])")) document.body.classList.remove("modal-open");
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus({ preventScroll: true });
    lastFocusedElement = null;
  }
}

function closeAllModals() {
  $$(".modal").forEach((modal) => {
    modal.hidden = true;
  });
  document.body.classList.remove("modal-open");
  settleConfirm(false);
  stopAdCountdown();
}

let confirmResolver = null;

function askConfirm(options) {
  const config = options || {};
  const title = $("#confirm-title");
  const message = $("#confirm-message");
  const ok = $("#confirm-ok");
  if (title) title.textContent = config.title || "تأكيد";
  if (message) message.textContent = config.message || "";
  if (ok) {
    ok.textContent = config.okLabel || "تأكيد";
    ok.classList.toggle("btn--danger", config.danger !== false);
    ok.classList.toggle("btn--primary", config.danger === false);
  }
  settleConfirm(false);
  return new Promise((resolve) => {
    confirmResolver = resolve;
    openModal("confirm-modal");
  });
}

function settleConfirm(value) {
  if (confirmResolver) {
    const resolve = confirmResolver;
    confirmResolver = null;
    resolve(value);
  }
}

/* =========================================================
   Navigation & routing
   ========================================================= */
function renderNav() {
  const top = $("#topnav");
  const bottom = $("#bottom-nav");
  const queueBadge = activeIdeasCount();
  if (top) {
    top.innerHTML = NAV_ITEMS.map(
      (item) => `
        <a class="topnav__link" href="#${item.id}" data-nav="${item.id}">
          ${item.icon}
          <span>${esc(item.label)}</span>
        </a>`
    ).join("");
  }
  if (bottom) {
    bottom.innerHTML = `
      <div class="bottom-nav__inner">
        ${NAV_ITEMS.map(
          (item) => `
          <a class="bottom-nav__link" href="#${item.id}" data-nav="${item.id}">
            ${item.icon}
            <span>${esc(item.label)}</span>
            ${item.id === "queue" && queueBadge > 0 ? `<span class="bottom-nav__badge">${queueBadge}</span>` : ""}
          </a>`
        ).join("")}
      </div>`;
  }
  updateNavActive();
}

function updateNavActive() {
  const active = state.ui.view || "studio";
  $$("[data-nav]").forEach((node) => {
    if (!node.classList.contains("topnav__link") && !node.classList.contains("bottom-nav__link")) return;
    const isActive = node.dataset.nav === active;
    node.classList.toggle("is-active", isActive);
    if (isActive) node.setAttribute("aria-current", "page");
    else node.removeAttribute("aria-current");
  });
}

function viewFromHash() {
  const value = String(location.hash || "").replace(/^#\/?/, "").split("?")[0];
  return VIEWS.includes(value) ? value : "studio";
}

function navigate(view) {
  const target = VIEWS.includes(view) ? view : "studio";
  if (viewFromHash() === target && state.ui.view === target) {
    showView(target, { focus: true });
    return;
  }
  if (`#${target}` === location.hash) {
    showView(target, { focus: true });
  } else {
    location.hash = `#${target}`;
  }
}

function showView(view, options) {
  const target = VIEWS.includes(view) ? view : "studio";
  const opts = options || {};
  VIEWS.forEach((name) => {
    const section = document.getElementById(`view-${name}`);
    if (section) section.hidden = name !== target;
  });
  state.ui.view = target;
  updateNavActive();
  const heading = document.querySelector(`#view-${target} h1`);
  document.title = `${VIEW_TITLES[target]} — استوديو صانع المحتوى`;
  if (opts.focus && heading) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      try {
        heading.focus({ preventScroll: true });
      } catch (error) {
        heading.focus();
      }
    }, 180);
  } else {
    window.scrollTo(0, 0);
  }
  renderView(target);
}

function renderView(view) {
  if (view === "studio") {
    renderUsage();
    renderAdCard();
    renderStudioChrome();
    renderResult();
  } else if (view === "platforms") {
    renderPlatforms();
  } else if (view === "queue") {
    renderQueue();
  } else if (view === "premium") {
    renderPremium();
  } else if (view === "privacy") {
    renderPrivacy();
  }
  renderNav();
}

/* =========================================================
   Form helpers
   ========================================================= */
function setFormValue(selector, value) {
  const field = $(selector);
  if (!field) return;
  field.value = value == null ? "" : value;
}

function getCheckedPlatforms() {
  return $$('input[name="platform"]:checked').map((input) => input.value);
}

function currentTemplate() {
  const checked = $('input[name="template"]:checked');
  return checked ? checked.value : "";
}

function updateCounters() {
  const title = $("#idea-title");
  const topic = $("#idea-topic");
  const titleCounter = $("#title-counter");
  const topicCounter = $("#topic-counter");
  if (titleCounter && title) titleCounter.textContent = `${title.value.length} / 120`;
  if (topicCounter && topic) topicCounter.textContent = `${topic.value.length} / 600`;
}

function updateDetectHint() {
  const hint = $("#detect-hint");
  if (!hint) return;
  const title = $("#idea-title") ? $("#idea-title").value.trim() : "";
  const topic = $("#idea-topic") ? $("#idea-topic").value.trim() : "";
  const combined = `${title} ${topic}`.trim();
  if (combined.length < 3) {
    hint.textContent = "";
    return;
  }
  const detected = detectLanguage(combined);
  const selected = $("#idea-language") ? $("#idea-language").value : "auto";
  const meta = LANGUAGES[detected] || LANGUAGES.ar;
  if (selected === "auto") {
    hint.textContent = `تم رصد: ${meta.name} · الاتجاه ${meta.dir.toUpperCase()} — سنولّد بهذه اللغة.`;
  } else if (selected === "custom") {
    hint.textContent = `تم رصد: ${meta.name} · الاتجاه ${meta.dir.toUpperCase()} — اللغة المخصصة ستنتج مسودة محايدة قابلة للتحرير.`;
  } else {
    hint.textContent = `تم رصد: ${meta.name} · الاتجاه ${meta.dir.toUpperCase()} — التوليد سيستخدم ${LANGUAGES[selected].name}.`;
  }
}

function toggleCustomLanguage() {
  const select = $("#idea-language");
  const field = $("#custom-lang-field");
  if (!select || !field) return;
  const isCustom = select.value === "custom";
  field.hidden = !isCustom;
  const input = $("#custom-language");
  if (input) input.required = false;
}

function renderTemplates() {
  const grid = $("#template-grid");
  if (!grid) return;
  const selected = state.draft.template || "quick";
  grid.innerHTML = Object.values(TEMPLATES)
    .map((template) => {
      const locked = template.premium && !isPremium();
      return `
        <label class="template-option${locked ? " is-locked" : ""}${selected === template.id ? " is-selected" : ""}" data-template-card="${template.id}">
          <input type="radio" name="template" value="${template.id}" ${selected === template.id ? "checked" : ""} ${locked ? 'data-locked="true"' : ""}>
          <span class="template-option__icon" aria-hidden="true">${template.icon}</span>
          <span class="template-option__copy">
            <strong>${esc(template.name)}</strong>
            <small>${esc(template.desc)}</small>
          </span>
          ${template.premium ? `<span class="template-option__lock">${locked ? "Premium" : "متقدم"}</span>` : ""}
        </label>`;
    })
    .join("");
}

function syncTemplateSelection() {
  const selected = currentTemplate();
  $$("[data-template-card]").forEach((card) => {
    card.classList.toggle("is-selected", card.dataset.templateCard === selected);
  });
}

function readForm() {
  return {
    title: ($("#idea-title") ? $("#idea-title").value : "").trim(),
    topic: ($("#idea-topic") ? $("#idea-topic").value : "").trim(),
    type: $("#idea-type") ? $("#idea-type").value : "tip",
    status: $("#idea-status") ? $("#idea-status").value : "ready",
    language: $("#idea-language") ? $("#idea-language").value : "auto",
    customLanguage: ($("#custom-language") ? $("#custom-language").value : "").trim(),
    tone: $("#idea-tone") ? $("#idea-tone").value : "friendly",
    template: currentTemplate(),
    platforms: getCheckedPlatforms(),
  };
}

function applyDraftToForm() {
  const draft = state.draft || {};
  setFormValue("#idea-title", draft.title || "");
  setFormValue("#idea-topic", draft.topic || "");
  setFormValue("#idea-type", draft.type || "tip");
  setFormValue("#idea-status", draft.status || "ready");
  setFormValue("#idea-language", draft.language || "auto");
  setFormValue("#custom-language", draft.customLanguage || "");
  setFormValue("#idea-tone", draft.tone || "friendly");
  const platforms = Array.isArray(draft.platforms) && draft.platforms.length ? draft.platforms : ["tiktok"];
  $$('input[name="platform"]').forEach((input) => {
    input.checked = platforms.includes(input.value);
  });
  toggleCustomLanguage();
  renderTemplates();
  updateCounters();
  updateDetectHint();
}

function captureDraft() {
  state.draft = readForm();
  state.settings = {
    language: state.draft.language,
    customLanguage: state.draft.customLanguage,
    tone: state.draft.tone,
    type: state.draft.type,
    status: state.draft.status,
  };
}

function focusForm() {
  const field = $("#idea-title");
  if (!field) return;
  if (state.ui.view !== "studio") navigate("studio");
  setTimeout(() => {
    window.scrollTo({ top: Math.max(0, field.getBoundingClientRect().top + window.scrollY - 130), behavior: "smooth" });
    try {
      field.focus({ preventScroll: true });
    } catch (error) {
      field.focus();
    }
  }, 60);
}

/* =========================================================
   Studio chrome: plan, usage, ad, form note
   ========================================================= */
function renderPlanChrome() {
  const premium = isPremium();
  const pill = $("#plan-pill");
  const label = $("#plan-pill-label");
  if (pill) {
    pill.classList.toggle("is-premium", premium);
    pill.setAttribute("aria-label", premium ? "الخطة الحالية: Premium — عرض التفاصيل" : "الخطة الحالية: مجاني — عرض Premium");
  }
  if (label) label.textContent = premium ? "Premium" : "مجاني";
  const heroPlan = $("#hero-plan");
  const heroNote = $("#hero-plan-note");
  if (heroPlan) heroPlan.textContent = premium ? "Premium" : trialActive() ? "تجريبي" : "مجاني";
  if (heroNote) {
    if (premium) heroNote.textContent = "توليد غير محدود · أفكار غير محدودة";
    else if (trialActive()) heroNote.textContent = `${quotaLimit()} توليداً كل 48 ساعة · ${trialDaysLeft()} يوم متبقٍ`;
    else heroNote.textContent = `${quotaLimit()} توليدات كل 72 ساعة · بعد انتهاء التجربة`;
  }
  const active = $("#hero-active");
  if (active) active.textContent = `${activeIdeasCount()} / ${premium ? "∞" : FREE_ACTIVE_LIMIT}`;
}

function renderUsage() {
  const card = $("#usage-card");
  if (!card) return;
  syncQuota();
  const premium = isPremium();
  const remaining = quotaRemaining();
  const limit = quotaLimit();
  const percent = quotaPercent();
  const phase = state.quota.phase;
  const trial = phase === "trial";
  const resetIn = nextQuotaResetIn();
  const canAd = canWatchAd();
  const progressClass = premium ? " progress--gold" : remaining <= 2 ? " progress--danger" : "";
  const planTag = premium ? "Premium" : trial ? "تجريبي" : "مجاني";
  const subline = premium
    ? "بلا حدود — أنشئ ما تشاء من الأفكار."
    : trial
      ? `خلال التجربة المجانية · ${state.quota.limit} توليداً كل 48 ساعة.`
      : `بعد انتهاء التجربة · ${state.quota.limit} توليدات كل 72 ساعة.`;

  card.innerHTML = `
    <div class="usage-card${premium ? " is-premium" : ""}">
      <div class="usage-card__top">
        <span class="usage-card__label">حصة التوليد</span>
        <span class="usage-card__plan">${planTag}</span>
      </div>
      <div class="quota-number">
        <strong>${premium ? "∞" : remaining}</strong>
        <span>${premium ? "بلا حدود" : `من ${limit + state.quota.bonus}`}</span>
      </div>
      <p class="quota-sub">${subline}</p>
      <div class="progress${progressClass}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}" aria-label="استهلاك الحصة">
        <span class="progress__bar" style="width:${percent}%"></span>
      </div>
      <div class="usage-meta">
        <span>${premium ? "غير محدود" : `${remaining} متبقٍ`}</span>
        <span>${premium ? "Premium نشط" : `${percent}% مستخدم`}</span>
      </div>
      <div class="usage-info">
        <div class="usage-row"><span>التجديد التالي</span><strong>${premium ? "—" : `خلال ${formatRelative(resetIn)}`}</strong></div>
        <div class="usage-row"><span>الأفكار النشطة</span><strong>${activeIdeasCount()} / ${premium ? "∞" : FREE_ACTIVE_LIMIT}</strong></div>
        <div class="usage-row"><span>${trial ? "الفترة التجريبية" : "الخطة المجانية"}</span><strong>${premium ? "Premium" : trial ? `${trialDaysLeft()} يوم متبقٍ` : "دائمة"}</strong></div>
        ${!premium && state.quota.bonus > 0 ? `<div class="usage-row usage-row--warn"><span>مكافآت إعلانية</span><strong>+${state.quota.bonus}</strong></div>` : ""}
      </div>
      ${premium ? "" : `
        <div class="usage-actions">
          <button class="btn btn--soft btn--sm" type="button" data-action="watch-ad" ${canAd ? "" : "disabled"}>
            ${ICONS.play}
            مشاهدة إعلان (+1 توليد إضافي)
          </button>
        </div>`}
      ${premium ? "" : `
        <button class="usage-admin" type="button" data-action="simulate-cycle">
          ${ICONS.refresh}
          محاكاة مرور 48 ساعة وتجديد 15 فكرة
        </button>`}
      ${!premium && remaining === 0 ? `<div class="quota-alert quota-alert--red">${ICONS.lock}<span>نفدت حصتك الحالية. شاهد إعلاناً أو انتظر التجديد، أو انتقل إلى Premium بلا حدود.</span></div>` : ""}
      ${!premium && remaining > 0 && remaining <= 2 ? `<div class="quota-alert">${ICONS.spark}<span>بقيت ${remaining} توليدات فقط في هذه الدورة.</span></div>` : ""}
      ${premium ? `<p class="quota-alert">${ICONS.spark}<span>Premium مفعّل محلياً. لا يتم أي دفع في النسخة التجريبية.</span></p>` : ""}
    </div>`;
}

function renderAdCard() {
  const card = $("#ad-card");
  if (!card) return;
  if (isPremium()) {
    card.innerHTML = "";
    return;
  }
  const canAd = canWatchAd();
  card.innerHTML = `
    <div class="ad-card">
      <span class="ad-card__tag">إعلان مكافئ · محاكاة</span>
      <h3>تحتاج توليداً إضافياً؟</h3>
      <p>شاهد إعلاناً قصيراً (5 ثوانٍ) واحصل على توليد إضافي واحد في هذه الدورة. محاكاة محلية بالكامل.</p>
      <button class="btn btn--gold btn--sm" type="button" data-action="watch-ad" ${canAd ? "" : "disabled"}>
        ${ICONS.play}
        ${canAd ? "مشاهدة الإعلان" : "استُخدم في هذه الدورة"}
      </button>
    </div>`;
}

function renderStudioChrome() {
  renderPlanChrome();
  const note = $("#generate-note");
  if (note) {
    if (isPremium()) {
      note.innerHTML = "توليد غير محدود على <strong>Premium</strong> · كل شيء يُحفظ محلياً.";
    } else {
      const remaining = quotaRemaining();
      note.innerHTML = remaining > 0
        ? `سيُستهلك <strong>توليد واحد</strong> · ${remaining} متبقٍ في هذه الدورة.`
        : `لا يوجد توليد متبقٍ. <button class="link-btn" type="button" data-action="watch-ad">شاهد إعلاناً +1</button> أو <button class="link-btn" type="button" data-nav="premium">انتقل إلى Premium</button>.`;
    }
  }
}

/* =========================================================
   Upgrade / checkout demo
   ========================================================= */
function openUpgrade(reason) {
  const body = $("#upgrade-body");
  if (!body) return;
  const reasonText = reason || "افتح أفكاراً غير محدودة، قوالب متقدمة، خطافات بديلة، مخططاً أسبوعياً وتصديراً منسّقاً.";
  body.innerHTML = `
    <div class="upgrade-hero">
      <span class="upgrade-hero__icon" aria-hidden="true">👑</span>
      <div>
        <strong>Premium — كل شيء بلا حدود</strong>
        <span>تفعيل تجريبي محلي الآن، دون بطاقة أو دفع.</span>
      </div>
    </div>
    <p class="upgrade-reason">${esc(reasonText)}</p>
    <ul class="upgrade-features">
      <li>${ICONS.check}<span>أفكار وتوليدات غير محدودة</span></li>
      <li>${ICONS.check}<span>قوالب متقدمة وخطافات بديلة</span></li>
      <li>${ICONS.check}<span>مخطط أسبوعي ذكي للمنصات</span></li>
      <li>${ICONS.check}<span>تصدير منسّق كامل للسكربتات</span></li>
    </ul>
    <div class="upgrade-price"><strong>$${PREMIUM_PRICE}</strong><span>/ شهرياً · تجريبي</span></div>
    <div class="modal__actions">
      <button class="btn btn--ghost" type="button" data-close-modal>لاحقاً</button>
      <button class="btn btn--gold" type="button" data-action="activate-premium">تفعيل تجريبي الآن</button>
    </div>
    <p class="hint" style="margin-top:10px;text-align:center">الدفع غير مفعّل. اربط بوابة الدفع لاحقاً في <code>startPremiumCheckout()</code>.</p>`;
  openModal("upgrade-modal");
}

function startPremiumCheckout() {
  /* =========================================================
     PAYMENT INTEGRATION POINT
     ---------------------------------------------------------
     This demo never charges the user. To go live:
     - Web: create a Stripe Checkout Session or Paddle checkout
       on your backend, then redirect the user here.
     - Android: use Google Play Billing and verify the purchase
       token server-side.
     - iOS: use StoreKit 2 and verify the transaction.
     After a verified purchase, call activatePremium({verified:true})
     and persist the entitlement in your backend account.
     ========================================================= */
  openUpgrade("هذه نسخة تجريبية: التفعيل محلي بالكامل ولا يتم أي دفع. عند الربط الرسمي ستُفتح بوابة الدفع هنا.");
}

const PREMIUM_ACTIVATION_CODES = ["CREATOR-2026", "STUDIO-VIP"]; // غيّرها أو أضف رموزك

function activatePremium(providedCode = "") {
  if (isPremium()) {
    closeAllModals();
    return;
  }

  const enteredCode =
    String(providedCode || "").trim() ||
    window.prompt("أدخل رمز تفعيل Premium بعد إتمام الدفع:") ||
    "";

  const normalized = enteredCode.trim().toUpperCase();

  if (!PREMIUM_ACTIVATION_CODES.includes(normalized)) {
    toast("رمز التفعيل غير صحيح. لم يتم تفعيل Premium.");
    return;
  }

  state.plan.premium = true;
  state.plan.since = Date.now();
  syncQuota();
  state.quota.used = 0;
  state.quota.bonus = 0;
  saveState(true);
  closeAllModals();
  renderAll();
  toast("تم تفعيل Premium على هذا الجهاز! استمتع بكل الأدوات.");
}
  if (!PREMIUM_ACTIVATION_CODES.includes(normalized)) {
    toast("رمز التفعيل غير صحيح. لم يتم تفعيل Premium.");
    return;
  }

  state.plan.premium = true;
  state.plan.since = Date.now();
  syncQuota();
  state.quota.used = 0;
  state.quota.bonus = 0;
  saveState(true);
  closeAllModals();
  renderAll();
  toast("تم تفعيل Premium على هذا الجهاز! استمتع بكل الأدوات.");
}

async function resetPremium() {
  if (!isPremium()) return;
  const ok = await askConfirm({
    title: "إعادة تعيين Premium؟",
    message: "ستعود إلى الخطة المجانية أو التجريبية على هذا الجهاز. لن تُحذف أفكارك.",
    okLabel: "إعادة التعيين",
  });
  if (!ok) return;
  state.plan.premium = false;
  state.plan.since = null;
  if (state.draft.template && TEMPLATES[state.draft.template] && TEMPLATES[state.draft.template].premium) {
    state.draft.template = "quick";
    const quickRadio = document.querySelector('input[name="template"][value="quick"]');
    if (quickRadio) quickRadio.checked = true;
  }
  syncQuota();
  saveState(true);
  renderAll();
  toast("تمت إعادة الخطة إلى المجاني.", "info");
}

/* =========================================================
   Result preview
   ========================================================= */
const preview = { ideaId: null, platform: null, tab: "hook" };

function previewIdea() {
  let idea = state.ideas.find((item) => item.id === preview.ideaId);
  if (!idea && state.meta.lastIdeaId) {
    idea = state.ideas.find((item) => item.id === state.meta.lastIdeaId);
  }
  if (!idea && state.ideas.length) idea = state.ideas[0];
  if (!idea) {
    preview.ideaId = null;
    preview.platform = null;
    return null;
  }
  preview.ideaId = idea.id;
  if (!idea.platforms.includes(preview.platform)) {
    preview.platform = idea.platforms[0] || null;
  }
  return idea;
}

function getIdeaById(id) {
  return state.ideas.find((idea) => idea.id === id) || null;
}

function contentOf(idea, platform) {
  if (!idea || !platform) return null;
  return idea.content[platform] || null;
}

function chosenTime(idea, platform) {
  const item = contentOf(idea, platform);
  if (!item || !item.time) return null;
  if (item.time.date && item.time.time) {
    return { date: item.time.date, time: item.time.time, adopted: Boolean(item.time.adopted) };
  }
  return null;
}

function suggestionOf(idea, platform) {
  const item = contentOf(idea, platform);
  if (!item || !item.time) return null;
  const today = toISODate(new Date());
  if (
    item.time.suggestedDate &&
    item.time.suggestedTime &&
    item.time.suggestedDate >= today
  ) {
    return { date: item.time.suggestedDate, time: item.time.suggestedTime };
  }
  return suggestTimeFor(platform);
}

function scheduleText(idea, platform, lang) {
  const chosen = chosenTime(idea, platform);
  if (chosen) return formatSchedule(chosen, lang || idea.resolvedLanguage);
  const suggestion = suggestionOf(idea, platform);
  if (suggestion) return `مقترح: ${formatSchedule(suggestion, idea.resolvedLanguage)}`;
  return "لم يُحدد بعد";
}

function statusBadge(status) {
  const meta = STATUSES[status] || STATUSES.idea;
  return `<span class="status-badge status-badge--${meta.className}">${meta.label}</span>`;
}

function buildShareText(idea, platform) {
  const item = contentOf(idea, platform);
  if (!item) return "";
  const parts = [
    idea.title,
    "",
    `الخطاف:\n${item.hook}`,
    "",
    `السكربت:\n${item.script}`,
    "",
    `التعليق:\n${item.caption}`,
    "",
    item.hashtags,
  ];
  const chosen = chosenTime(idea, platform);
  if (chosen) {
    parts.push("", `الوقت: ${formatSchedule(chosen, idea.resolvedLanguage)}`);
  }
  return parts.join("\n").trim();
}

function shareText(title, text) {
  if (!text) {
    toast("لا يوجد محتوى للمشاركة بعد.", "warn");
    return;
  }
  if (navigator.share) {
    try {
      const shared = navigator.share({ title: title || "Creator Studio", text });
      if (shared && typeof shared.catch === "function") {
        shared.catch((error) => {
          if (error && error.name === "AbortError") return;
          copyText(text).then((ok) => {
            if (ok) toast("تعذّرت المشاركة المباشرة — تم نسخ النص بدلاً من ذلك.", "info");
          });
        });
      }
      return;
    } catch (error) {
      /* Fall through to the clipboard fallback below. */
    }
  }
  copyText(text).then((ok) => {
    if (ok) toast("المشاركة غير مدعومة هنا — تم نسخ النص.", "info");
    else toast("تعذّرت المشاركة أو النسخ على هذا المتصفح.", "error");
  });
}

function renderEmptyResult() {
  const zone = $("#studio-result");
  if (!zone) return;
  const hasIdeas = state.ideas.length > 0;
  zone.innerHTML = `
    <div class="result-empty">
      <div class="result-empty__icon" aria-hidden="true">🪄</div>
      <div>
        <h2>${hasIdeas ? "اختر فكرة لمعاينتها" : "معاينتك الحية ستظهر هنا"}</h2>
        <p>${hasIdeas ? "افتح أي فكرة من المكتبة أو قائمة المتابعة، أو اكتب فكرة جديدة في الأعلى." : "اكتب عنوان فكرة، اختر منصاتك، ثم اضغط «توليد المحتوى». ستحصل على خطاف وسكربت وتعليق وهاشتاغات ووقت نشر مقترح لكل منصة."}</p>
        <div class="result-empty__actions">
          ${hasIdeas ? `<button class="btn btn--soft btn--sm" type="button" data-nav="queue">فتح قائمة المتابعة</button>` : `<button class="btn btn--soft btn--sm" type="button" data-action="load-demo">تجربة بأفكار جاهزة</button>`}
          <button class="btn btn--ghost btn--sm" type="button" data-action="focus-form">البدء بفكرة</button>
        </div>
      </div>
    </div>`;
}

function renderResult() {
  const zone = $("#studio-result");
  if (!zone) return;
  const idea = previewIdea();
  if (!idea) {
    renderEmptyResult();
    return;
  }
  if (!idea.platforms.length) {
    renderEmptyResult();
    return;
  }
  const platform = preview.platform || idea.platforms[0];
  const item = contentOf(idea, platform);
  if (!item) {
    renderEmptyResult();
    return;
  }
  const tabs = [
    { id: "hook", label: "الخطاف" },
    { id: "script", label: "السكربت" },
    { id: "caption", label: "التعليق" },
    { id: "hashtags", label: "الهاشتاغات" },
    { id: "time", label: "الوقت" },
  ];
  const activeTab = tabs.some((tab) => tab.id === preview.tab) ? preview.tab : "hook";
  preview.tab = activeTab;
  const currentText = activeTab === "time" ? "" : item[activeTab] || "";
  const languageName = languageLabel(idea.language === "auto" ? idea.resolvedLanguage : idea.language, idea.customLanguage);
  const chosen = chosenTime(idea, platform);
  const suggestion = suggestionOf(idea, platform);

  zone.innerHTML = `
    <div class="result-shell" dir="rtl">
      <div class="result-head">
        <div class="result-head__title">
          <span class="card-kicker">النتيجة · ${esc(PLATFORMS[platform].name)}</span>
          <h2 dir="auto">${esc(idea.title)}</h2>
          <div class="result-meta">
            ${statusBadge(idea.status)}
            <span class="result-meta__item">${esc(CONTENT_TYPES[idea.type].label)}</span>
            <span class="result-meta__item">${esc(TEMPLATES[idea.template].name)}</span>
            <span class="result-meta__item">${esc(languageName)}</span>
            <span class="result-meta__item">${esc(TONES[idea.tone])}</span>
            ${state.ideas.length > 1 ? `<span class="result-meta__item">آخر تحديث ${esc(new Date(idea.updatedAt).toLocaleDateString(AR_LOCALE))}</span>` : ""}
          </div>
        </div>
        <div class="result-actions">
          <button class="btn btn--ghost btn--sm" type="button" data-action="copy-all">
            ${ICONS.copy} نسخ الكل
          </button>
          <button class="btn btn--soft btn--sm" type="button" data-action="share-all">
            ${ICONS.share} مشاركة
          </button>
          <button class="btn btn--ghost btn--sm" type="button" data-action="edit-idea" data-id="${attr(idea.id)}">
            ${ICONS.edit} تحرير
          </button>
          <button class="icon-btn" type="button" data-action="delete-idea" data-id="${attr(idea.id)}" aria-label="حذف الفكرة">
            ${ICONS.trash}
          </button>
        </div>
      </div>

      <div class="platform-tabs" role="tablist" aria-label="منصات هذه الفكرة">
        ${idea.platforms.map((id) => `
          <button class="platform-tab platform-tab--${id}${id === platform ? " is-active" : ""}" type="button" role="tab" aria-selected="${id === platform}" data-preview-platform="${id}">
            ${PLATFORM_ICONS[id]}
            ${esc(PLATFORMS[id].name)}
          </button>`).join("")}
      </div>

      <div class="result-grid">
        <div>
          <div class="editor-panel">
            <div class="content-tabs" role="tablist" aria-label="عناصر المحتوى">
              ${tabs.map((tab) => `
                <button class="content-tab${tab.id === activeTab ? " is-active" : ""}" type="button" role="tab" aria-selected="${tab.id === activeTab}" data-preview-tab="${tab.id}">
                  ${tab.label}
                </button>`).join("")}
            </div>
            <div class="editor-body${activeTab === "hook" || activeTab === "hashtags" ? " editor-body--short" : ""}">
              ${activeTab === "time" ? renderTimeEditor(idea, platform) : `
                <div class="editor-label">
                  <span>${tabs.find((tab) => tab.id === activeTab).label} — ${esc(PLATFORMS[platform].name)}</span>
                  <span data-count-for="editor">${currentText.length} حرفاً</span>
                </div>
                <textarea data-idea-id="${attr(idea.id)}" data-platform="${platform}" data-field="${activeTab}" dir="auto" aria-label="${attr(tabs.find((tab) => tab.id === activeTab).label)}" placeholder="اكتب أو عدّل النص هنا…">${esc(currentText)}</textarea>
                ${activeTab === "hashtags" ? renderHashtagPreview(currentText) : ""}
                <div class="editor-count"><span data-count-for="editor-footer">${currentText.length} حرفاً</span></div>
                ${activeTab === "script" ? `<p class="editor-hint">عدّل أي جملة مباشرة — الحفظ تلقائي، و«نسخ الكل» يجمع المحتوى كاملاً.</p>` : ""}
                ${activeTab === "hook" ? renderHookAlternatives(idea, platform) : ""}
              `}
            </div>
            <div class="editor-actions">
              <button class="btn btn--soft btn--sm" type="button" data-action="copy-tab">
                ${ICONS.copy} نسخ ${activeTab === "time" ? "الوقت" : tabs.find((tab) => tab.id === activeTab).label}
              </button>
              <button class="btn btn--ghost btn--sm" type="button" data-action="share-tab">
                ${ICONS.share} مشاركة
              </button>
            </div>
          </div>
          <p class="preview-note">المعاينة تعكس نصك الحالي. الحفظ يتم تلقائياً في هذا المتصفح فقط.</p>
        </div>

        <div class="phone-wrap">
          ${renderPhone(idea, platform, item)}
        </div>
      </div>
    </div>`;
}

function renderHashtagPreview(text) {
  const tags = String(text || "")
    .split(/\s+/)
    .filter((tag) => tag.startsWith("#"))
    .slice(0, 12);
  if (!tags.length) return "";
  return `<div class="hashtag-preview">${tags.map((tag) => `<span class="hashtag-pill">${esc(tag)}</span>`).join("")}</div>`;
}

function renderTimeEditor(idea, platform) {
  const item = contentOf(idea, platform);
  const chosen = chosenTime(idea, platform);
  const suggestion = suggestionOf(idea, platform) || suggestTimeFor(platform);
  const best = PLATFORMS[platform].best;
  const currentLabel = chosen ? formatSchedule(chosen, idea.resolvedLanguage) : "";
  return `
    <div class="time-editor" data-time-editor data-idea-id="${attr(idea.id)}" data-platform="${platform}">
      <div class="suggested-time">
        <span class="suggested-time__label">${ICONS.clock} أفضل وقت مقترح</span>
        <strong>${esc(formatSchedule(suggestion, idea.resolvedLanguage))}</strong>
        <p>${esc(best.note)}</p>
        <button class="btn btn--soft btn--sm" type="button" data-action="adopt-time" data-id="${attr(idea.id)}" data-platform="${platform}">
          ${ICONS.check} اعتماد هذا الوقت
        </button>
      </div>
      ${chosen ? `
        <div class="current-time">
          <span>الوقت المعتمد: <strong>${esc(currentLabel)}</strong></span>
          <button class="link-btn" type="button" data-action="clear-time" data-id="${attr(idea.id)}" data-platform="${platform}">إزالة</button>
        </div>` : `
        <div class="current-time">
          <span>لم تعتمد وقتاً بعد — يمكنك قبول المقترح أو تخصيصه.</span>
        </div>`}
      <form class="time-form" data-time-form data-id="${attr(idea.id)}" data-platform="${platform}">
        <div class="field">
          <label for="time-date-${platform}">التاريخ</label>
          <input type="date" id="time-date-${platform}" name="date" value="${attr(chosen ? chosen.date : suggestion.date)}" required>
        </div>
        <div class="field">
          <label for="time-clock-${platform}">الساعة</label>
          <input type="time" id="time-clock-${platform}" name="time" value="${attr(chosen ? chosen.time : suggestion.time)}" required>
        </div>
        <div class="time-form__actions">
          <button class="btn btn--primary btn--sm" type="submit">${ICONS.calendar} تخصيص الوقت</button>
        </div>
      </form>
      <p class="editor-hint">التوقيت محلي بجهازك. المقترحات نقطة بداية؛ راقب تحليلات حسابك وعدّلها حسب جمهورك.</p>
    </div>`;
}

function renderHookAlternatives(idea, platform) {
  const alternatives = hookAlternatives(idea, platform);
  if (isPremium()) {
    if (!alternatives.length) return "";
    return `
      <div class="hook-alts">
        <div class="hook-alts__head"><span>خطافات بديلة · Premium</span><span>${alternatives.length}</span></div>
        <div class="hook-alts__list">
          ${alternatives.map((hook, index) => `
            <button class="hook-alt" type="button" data-action="use-hook" data-index="${index}" data-id="${attr(idea.id)}" data-platform="${platform}">
              <span class="hook-alt__num">${index + 1}</span>
              <span dir="auto">${esc(hook)}</span>
            </button>`).join("")}
        </div>
      </div>`;
  }
  return `
    <div class="hook-alts">
      <div class="hook-locked">
        ${ICONS.lock}
        <span>خطافات بديلة وقوالب متقدمة متاحة في <button class="link-btn" type="button" data-nav="premium">Premium</button>.</span>
      </div>
    </div>`;
}

function hookAlternatives(idea, platform) {
  const item = contentOf(idea, platform);
  if (!item) return [];
  const pack = packFor(idea.resolvedLanguage);
  const context = { title: idea.title, topic: idea.topic || idea.title, fallback: pack.fallback };
  const pool = (pack.hooks[idea.template] || pack.hooks.quick || []).map((line) => fillTemplate(line, context));
  return pool.filter((line) => line !== item.hook).slice(0, 2);
}

function renderPhone(idea, platform, item) {
  const tags = String(item.hashtags || "").split(/\s+/).filter((tag) => tag.startsWith("#")).slice(0, 8);
  const chosen = chosenTime(idea, platform);
  const suggestion = suggestionOf(idea, platform);
  const schedule = chosen ? formatSchedule(chosen, idea.resolvedLanguage) : suggestion ? `مقترح: ${formatSchedule(suggestion, idea.resolvedLanguage)}` : "لم يُحدد";
  const meta = PLATFORMS[platform];
  const caption = platform === "tiktok" ? item.caption : item.caption;
  return `
    <div class="phone phone--${platform}" aria-label="معاينة ${esc(meta.name)}">
      <div class="phone__head">
        <span class="phone__avatar">${esc(meta.avatar)}</span>
        <span class="phone__id">
          <strong>${esc(meta.name)} · ${esc(meta.handle)}</strong>
          <span>${esc(languageLabel(idea.resolvedLanguage, idea.customLanguage))} · ${esc(TEMPLATES[idea.template].name)}</span>
        </span>
        <span class="phone__dots" aria-hidden="true">•••</span>
      </div>
      <div class="phone__body">
        <p class="phone__post-title" dir="auto">${esc(idea.title)}</p>
        <div class="phone__caption" dir="auto">${esc(caption)}</div>
        ${tags.length ? `<div class="phone__tags">${tags.map((tag) => `<span class="phone__tag">${esc(tag)}</span>`).join("")}</div>` : ""}
      </div>
      <div class="phone__foot">
        <div class="phone__time">
          ${ICONS.clock}
          <span>${chosen ? "موعد النشر" : "الوقت المقترح"}: <strong>${esc(schedule)}</strong></span>
        </div>
        <div class="phone__stats">
          <span>${esc(STATUSES[idea.status].label)}</span>
          <span>·</span>
          <span>${esc(PLATFORMS[platform].latin)}</span>
        </div>
      </div>
    </div>
    <p class="preview-platform-note"><span>◆</span> ${esc(PLATFORMS[platform].best.note)}</p>`;
}

/* =========================================================
   Platforms & weekly plan
   ========================================================= */
function platformIdeaCount(platform) {
  return state.ideas.filter((idea) => idea.platforms.includes(platform)).length;
}

function renderPlatforms() {
  renderBestTimes();
  renderWeeklyPlan();
  renderLibrary();
}

function renderBestTimes() {
  const grid = $("#best-times");
  if (!grid) return;
  grid.innerHTML = PLATFORM_ORDER.map((platform) => {
    const meta = PLATFORMS[platform];
    const count = platformIdeaCount(platform);
    return `
      <article class="best-time-card best-time-card--${platform}">
        <span class="best-time-card__badge">${count} فكرة</span>
        <div class="best-time-card__head">
          <span class="platform-icon" aria-hidden="true">${PLATFORM_ICONS[platform]}</span>
          <div>
            <h3>${esc(meta.name)}</h3>
            <small>${esc(meta.latin)}</small>
          </div>
        </div>
        <div class="best-time-card__time">${esc(meta.best.timeLabel)}</div>
        <div class="best-time-card__days">${esc(meta.best.label)}</div>
        <p class="best-time-card__note">${esc(meta.best.note)}</p>
      </article>`;
  }).join("");
}

function weekDays() {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    let label = "";
    let dayNumber = "";
    try {
      label = new Intl.DateTimeFormat(AR_LOCALE, { weekday: "short" }).format(date);
      dayNumber = new Intl.DateTimeFormat(AR_LOCALE, { day: "numeric", month: "short" }).format(date);
    } catch (error) {
      label = `يوم ${index + 1}`;
      dayNumber = toISODate(date);
    }
    return { date, iso: toISODate(date), label, dayNumber, isToday: index === 0 };
  });
}

function weeklyItems() {
  const days = weekDays();
  const isoList = days.map((day) => day.iso);
  const items = [];
  state.ideas.forEach((idea) => {
    idea.platforms.forEach((platform) => {
      const chosen = chosenTime(idea, platform);
      if (chosen && isoList.includes(chosen.date)) {
        items.push({
          ideaId: idea.id,
          title: idea.title,
          platform,
          date: chosen.date,
          time: chosen.time,
          suggested: false,
        });
      }
    });
  });
  if (!items.length && isPremium()) {
    const candidates = state.ideas.filter((idea) => idea.status !== "published").slice(0, 4);
    candidates.forEach((idea) => {
      idea.platforms.forEach((platform) => {
        const suggestion = suggestionOf(idea, platform);
        if (suggestion && isoList.includes(suggestion.date)) {
          items.push({
            ideaId: idea.id,
            title: idea.title,
            platform,
            date: suggestion.date,
            time: suggestion.time,
            suggested: true,
          });
        }
      });
    });
  }
  items.sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
  return items;
}

function renderWeeklyPlan() {
  const panel = $("#weekly-plan");
  if (!panel) return;
  const days = weekDays();
  if (!isPremium()) {
    panel.innerHTML = `
      <div class="weekly-head">
        <div>
          <span class="card-kicker">Premium</span>
          <h2>المخطط الأسبوعي للمنصات</h2>
          <p>شاهد أسبوعك القادم موزّعاً على تيك توك وإنستغرام وفيسبوك، مع أوقات النشر المعتمدة.</p>
        </div>
      </div>
      <div class="weekly-lock">
        <span class="weekly-lock__icon" aria-hidden="true">${ICONS.lock}</span>
        <h3>المخطط الأسبوعي ميزة Premium</h3>
        <p>رتّب نشرك على سبعة أيام، واعتمد أوقاتاً لكل منصة، وعدّل الخطط مباشرة من المخطط.</p>
        <button class="btn btn--gold" type="button" data-action="start-checkout">${ICONS.spark} جرّب Premium محلياً</button>
      </div>`;
    return;
  }
  const items = weeklyItems();
  panel.innerHTML = `
    <div class="weekly-head">
      <div>
        <span class="card-kicker">Premium · هذا الأسبوع</span>
        <h2>مخطط النشر الأسبوعي</h2>
        <p>${items.length ? `${items.length} موعداً هذا الأسبوع — اضغط أي بطاقة لتعديلها.` : "لا مواعيد معتمدة هذا الأسبوع. اعتمد وقتاً من أي فكرة وسيظهر هنا."}</p>
      </div>
      <div class="weekly-head__actions">
        <button class="btn btn--ghost btn--sm" type="button" data-action="copy-weekly">${ICONS.copy} نسخ المخطط</button>
        <button class="btn btn--soft btn--sm" type="button" data-nav="queue">${ICONS.queue} إدارة الأفكار</button>
      </div>
    </div>
    <div class="weekly-grid">
      ${days.map((day) => {
        const dayItems = items.filter((item) => item.date === day.iso);
        return `
          <div class="week-day${day.isToday ? " is-today" : ""}">
            <div class="week-day__head">
              <strong>${esc(day.label)}${day.isToday ? " · اليوم" : ""}</strong>
              <span>${esc(day.dayNumber)}</span>
            </div>
            <div class="week-day__list">
              ${dayItems.length ? dayItems.map((item) => `
                <button class="week-item week-item--${item.platform}${item.suggested ? " is-suggested" : ""}" type="button" data-action="edit-idea" data-id="${attr(item.ideaId)}">
                  <strong dir="auto">${esc(item.title)}</strong>
                  <span><span class="week-item__dot"></span>${esc(PLATFORMS[item.platform].name)} · ${esc(formatTimeLabel(item.time, "ar"))}${item.suggested ? " · مقترح" : ""}</span>
                </button>`).join("") : `<div class="week-empty">لا شيء</div>`}
            </div>
          </div>`;
      }).join("")}
    </div>`;
}

function renderLibrary() {
  const chips = $("#platform-filter-chips");
  const list = $("#platform-library");
  if (!chips || !list) return;
  const filter = state.ui.libraryPlatform || "all";
  const filters = [
    { id: "all", label: "الكل" },
    ...PLATFORM_ORDER.map((id) => ({ id, label: PLATFORMS[id].name })),
  ];
  chips.innerHTML = filters.map((item) => `
    <button class="filter-chip${filter === item.id ? " is-active" : ""}" type="button" data-library-filter="${item.id}" aria-pressed="${filter === item.id}">
      ${esc(item.label)}${item.id === "all" ? ` (${state.ideas.length})` : ` (${platformIdeaCount(item.id)})`}
    </button>`).join("");

  const ideas = state.ideas.filter((idea) => filter === "all" || idea.platforms.includes(filter));
  const visiblePlatforms = filter === "all" ? PLATFORM_ORDER : [filter];
  if (!ideas.length) {
    list.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon" aria-hidden="true">🗂️</div>
        <h3>لا توجد أفكار ${filter === "all" ? "بعد" : `على ${esc(PLATFORMS[filter].name)}`}</h3>
        <p>ابدأ بفكرة واحدة من الاستوديو، وسنوزّعها على المنصات التي تختارها مع وقت وحالة.</p>
        <button class="btn btn--primary btn--sm" type="button" data-nav="studio">${ICONS.plus} فكرة جديدة</button>
      </div>`;
    return;
  }
  list.innerHTML = `<div class="library-grid">${ideas.map((idea) => `
    <article class="library-card">
      <div class="library-card__head">
        <h3 dir="auto">${esc(idea.title)}</h3>
        ${statusBadge(idea.status)}
      </div>
      <div class="library-card__meta">
        <span class="badge badge--no-dot">${esc(CONTENT_TYPES[idea.type].label)}</span>
        <span class="badge badge--no-dot">${esc(languageLabel(idea.resolvedLanguage, idea.customLanguage))}</span>
        <span class="badge badge--no-dot">${esc(TEMPLATES[idea.template].name)}</span>
      </div>
      ${idea.topic ? `<p class="library-card__topic" dir="auto">${esc(idea.topic)}</p>` : ""}
      <div class="platform-rows">
        ${visiblePlatforms.filter((platform) => idea.platforms.includes(platform)).map((platform) => {
          const chosen = chosenTime(idea, platform);
          const suggestion = suggestionOf(idea, platform);
          return `
            <div class="pt-row pt-row--${platform}">
              <span class="pt-row__icon" aria-hidden="true">${PLATFORM_ICONS[platform]}</span>
              <span class="pt-row__copy">
                <strong>${esc(PLATFORMS[platform].name)}</strong>
                <small>${chosen ? esc(formatSchedule(chosen, idea.resolvedLanguage)) : suggestion ? `مقترح: ${esc(formatSchedule(suggestion, idea.resolvedLanguage))}` : "لم يُحدد وقت"}</small>
              </span>
              <span class="time-pill${chosen ? " time-pill--scheduled" : ""}">${chosen ? "معتمد" : "مقترح"}</span>
              <button class="pt-row__adopt" type="button" data-action="adopt-platform-time" data-id="${attr(idea.id)}" data-platform="${platform}" aria-label="اعتماد وقت ${attr(PLATFORMS[platform].name)}" title="اعتماد الوقت المقترح">
                ${ICONS.check}
              </button>
            </div>`;
        }).join("")}
      </div>
      <div class="library-card__actions">
        <button class="btn btn--ghost btn--sm" type="button" data-action="open-idea" data-id="${attr(idea.id)}">${ICONS.eye} معاينة</button>
        <button class="btn btn--soft btn--sm" type="button" data-action="edit-idea" data-id="${attr(idea.id)}">${ICONS.edit} تحرير</button>
        <button class="icon-btn" type="button" data-action="delete-idea" data-id="${attr(idea.id)}" aria-label="حذف">${ICONS.trash}</button>
      </div>
    </article>`).join("")}</div>`;
}

/* =========================================================
   Follow-up queue
   ========================================================= */
function queueFilteredIdeas() {
  const search = String(state.ui.queueSearch || "").trim().toLowerCase();
  const status = state.ui.queueStatus || "all";
  const platform = state.ui.queuePlatform || "all";
  return state.ideas.filter((idea) => {
    if (status !== "all" && idea.status !== status) return false;
    if (platform !== "all" && !idea.platforms.includes(platform)) return false;
    if (!search) return true;
    const haystack = [
      idea.title,
      idea.topic,
      ...idea.platforms.map((id) => {
        const item = idea.content[id] || {};
        return `${item.hook || ""} ${item.script || ""} ${item.caption || ""} ${item.hashtags || ""}`;
      }),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(search);
  });
}

function renderQueue() {
  const stats = $("#queue-stats");
  if (stats) {
    const counts = { idea: 0, ready: 0, scheduled: 0, published: 0 };
    state.ideas.forEach((idea) => {
      if (counts[idea.status] != null) counts[idea.status] += 1;
    });
    stats.innerHTML = Object.values(STATUSES).map((status) => `
      <div class="stat-card stat-card--${status.className}">
        <span class="stat-card__label">${status.label}</span>
        <strong>${counts[status.id] || 0}</strong>
      </div>`).join("");
  }
  const search = $("#queue-search");
  if (search && search.value !== state.ui.queueSearch) search.value = state.ui.queueSearch || "";
  const statusFilter = $("#queue-status-filter");
  if (statusFilter) statusFilter.value = state.ui.queueStatus || "all";
  const platformFilter = $("#queue-platform-filter");
  if (platformFilter) platformFilter.value = state.ui.queuePlatform || "all";

  const filtered = queueFilteredIdeas();
  const note = $("#queue-note");
  if (note) {
    const filtersActive = (state.ui.queueStatus && state.ui.queueStatus !== "all") || (state.ui.queuePlatform && state.ui.queuePlatform !== "all") || state.ui.queueSearch;
    note.textContent = `عرض ${filtered.length} من ${state.ideas.length} فكرة${filtersActive ? " — الفلاتر مطبّقة" : ""}${!isPremium() ? " · تصدير منسّق كامل متاح في Premium" : ""}`;
  }
  const list = $("#queue-list");
  if (!list) return;
  if (!filtered.length) {
    list.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon" aria-hidden="true">🔎</div>
        <h3>${state.ideas.length ? "لا نتائج مطابقة" : "قائمة المتابعة فارغة"}</h3>
        <p>${state.ideas.length ? "جرّب كلمة أخرى أو أزل الفلاتر." : "ولّد فكرتك الأولى وستظهر هنا مع حالتها ووقتها ومنصاتها."}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">
          ${state.ideas.length ? `<button class="btn btn--ghost btn--sm" type="button" data-action="clear-filters">${ICONS.refresh} مسح الفلاتر</button>` : `<button class="btn btn--soft btn--sm" type="button" data-action="load-demo">${ICONS.spark} أفكار تجريبية</button>`}
          <button class="btn btn--primary btn--sm" type="button" data-nav="studio">${ICONS.plus} فكرة جديدة</button>
        </div>
      </div>`;
    return;
  }
  list.innerHTML = `<div class="queue-list">${filtered.map((idea) => {
    const languageName = languageLabel(idea.resolvedLanguage, idea.customLanguage);
    return `
      <article class="queue-card">
        <div class="queue-card__main">
          <div class="queue-card__head">
            <h3 class="queue-card__title" dir="auto">${esc(idea.title)}</h3>
            <div class="queue-card__meta">
              ${statusBadge(idea.status)}
              <span class="badge badge--no-dot">${esc(CONTENT_TYPES[idea.type].label)}</span>
              <span class="badge badge--no-dot">${esc(languageName)}</span>
              <span class="badge badge--no-dot">${esc(TEMPLATES[idea.template].name)}</span>
            </div>
          </div>
          ${idea.topic ? `<p class="queue-card__topic" dir="auto">${esc(idea.topic)}</p>` : ""}
          <div class="queue-card__platforms">
            ${idea.platforms.map((platform) => {
              const chosen = chosenTime(idea, platform);
              const suggestion = suggestionOf(idea, platform);
              const timeText = chosen
                ? formatSchedule(chosen, idea.resolvedLanguage)
                : suggestion
                  ? `مقترح ${formatSchedule(suggestion, idea.resolvedLanguage)}`
                  : "بلا وقت";
              return `<span class="queue-platform queue-platform--${platform}">
                <span class="queue-platform__dot"></span>
                ${esc(PLATFORMS[platform].name)} · <strong>${esc(timeText)}</strong>
              </span>`;
            }).join("")}
            ${idea.platforms.length ? "" : `<span class="queue-platform">بلا منصات</span>`}
          </div>
        </div>
        <div class="queue-card__side">
          <span class="queue-card__status">
            <select class="status-select status-select--${STATUSES[idea.status].className}" data-status-idea="${attr(idea.id)}" aria-label="تغيير الحالة">
              ${Object.values(STATUSES).map((status) => `<option value="${status.id}" ${status.id === idea.status ? "selected" : ""}>${status.label}</option>`).join("")}
            </select>
          </span>
          <button class="icon-btn" type="button" data-action="open-idea" data-id="${attr(idea.id)}" aria-label="معاينة" title="معاينة">${ICONS.eye}</button>
          <button class="icon-btn" type="button" data-action="edit-idea" data-id="${attr(idea.id)}" aria-label="تحرير" title="تحرير">${ICONS.edit}</button>
          <button class="icon-btn icon-btn--danger" type="button" data-action="delete-idea" data-id="${attr(idea.id)}" aria-label="حذف" title="حذف">${ICONS.trash}</button>
        </div>
      </article>`;
  }).join("")}</div>`;
}

/* =========================================================
   Premium
   ========================================================= */
function renderPremium() {
  const hero = $("#premium-hero");
  const features = $("#premium-features");
  const demo = $("#premium-demo");
  if (!hero || !features || !demo) return;
  const premium = isPremium();
  const since = state.plan.since ? new Date(state.plan.since).toLocaleDateString(AR_LOCALE) : "";
  hero.innerHTML = `
    <section class="premium-hero${premium ? " is-active" : ""}" aria-label="خطة Premium">
      <div class="premium-hero__content">
        <span class="premium-hero__badge${premium ? " premium-hero__badge--active" : ""}">
          ${premium ? ICONS.check : ICONS.spark}
          ${premium ? "Premium مفعّل تجريبياً" : "الخطة الكاملة للاستوديو"}
        </span>
        <h2>${premium ? "كل الأدوات مفتوحة لك." : "انشر أكثر، بجهد أقل."}</h2>
        <p>${premium ? `تم التفعيل محلياً${since ? ` في ${esc(since)}` : ""}. لا يوجد دفع حقيقي في هذه النسخة؛ يمكنك العودة للمجاني في أي وقت.` : "أفكار وتوليدات غير محدودة، قوالب متقدمة، خطافات بديلة، مخطط أسبوعي، وتصدير منسّق — كل ذلك على جهازك."}</p>
        <div class="premium-price">
          <span class="premium-price__amount">$${PREMIUM_PRICE}</span>
          <span class="premium-price__period">/ شهرياً</span>
          <small>تجريبي · بلا بطاقة</small>
        </div>
        <ul class="premium-features-list">
          <li>${ICONS.check}<span>أفكار غير محدودة (بدل 15)</span></li>
          <li>${ICONS.check}<span>توليد غير محدود (بدل 15/48 ساعة)</span></li>
          <li>${ICONS.check}<span>قوالب متقدمة: قائمة، شرح، منتج</span></li>
          <li>${ICONS.check}<span>خطافات بديلة قابلة للتبديل</span></li>
          <li>${ICONS.check}<span>مخطط أسبوعي لكل المنصات</span></li>
          <li>${ICONS.check}<span>تصدير Markdown منسّق بالكامل</span></li>
        </ul>
        <div class="premium-hero__actions">
          ${premium
            ? `<button class="btn btn--ghost" type="button" data-action="reset-premium">${ICONS.refresh} إعادة إلى المجاني</button>
               <button class="btn btn--soft" type="button" data-nav="studio">${ICONS.studio} ابدأ التوليد</button>`
            : `<button class="btn btn--gold btn--lg" type="button" data-action="start-checkout">${ICONS.spark} جرّب Premium محلياً</button>
               <button class="btn btn--ghost" type="button" data-action="compare-plans">${ICONS.platforms} مقارنة الخطط</button>`}
        </div>
      </div>
      <div class="premium-visual" aria-hidden="true">
        <div class="premium-visual__ring"><span class="premium-visual__star">👑</span></div>
        <p class="premium-visual__caption">تفعيل تجريبي محلي — لا يتم إرسال أي بيانات دفع.</p>
      </div>
    </section>`;

  features.innerHTML = `
    <section class="panel premium-compare" id="compare-plans" aria-labelledby="compare-title">
      <div class="panel-head">
        <div>
          <span class="card-kicker">بشفافية</span>
          <h2 id="compare-title">المجاني مقابل Premium</h2>
        </div>
        <span class="badge badge--gold">$${PREMIUM_PRICE} / شهر</span>
      </div>
      <div class="table-scroll">
        <table class="compare-table">
          <thead>
            <tr><th scope="col">الميزة</th><th scope="col">المجاني / التجريبي</th><th scope="col" class="compare-table__premium">Premium</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">الأفكار النشطة</th><td>15 كحد أقصى</td><td class="compare-table__premium">غير محدودة</td></tr>
            <tr><th scope="row">التوليد</th><td>15 كل 48 ساعة خلال 30 يوماً، ثم 5 كل 72 ساعة</td><td class="compare-table__premium">غير محدود</td></tr>
            <tr><th scope="row">قوالب السكربت</th><td>نصيحة سريعة + حكاية</td><td class="compare-table__premium">الخمسة كلها</td></tr>
            <tr><th scope="row">خطافات بديلة</th><td class="cross-mark">—</td><td class="compare-table__premium"><span class="check-mark">✓</span> متاحة</td></tr>
            <tr><th scope="row">المخطط الأسبوعي</th><td class="cross-mark">—</td><td class="compare-table__premium"><span class="check-mark">✓</span> لكل المنصات</td></tr>
            <tr><th scope="row">تصدير Markdown</th><td>ملخص أساسي</td><td class="compare-table__premium">سكربتات وتعليقات كاملة</td></tr>
            <tr><th scope="row">البيانات والخصوصية</th><td>محلية 100%</td><td class="compare-table__premium">محلية 100%</td></tr>
          </tbody>
        </table>
      </div>
    </section>`;

  demo.innerHTML = `
    <section class="premium-demo" aria-label="تفعيل تجريبي">
      <div class="premium-demo__copy">
        <h2>وضع تجريبي محلي (Demo)</h2>
        <p>فعّل Premium لاختبار كل الميزات فوراً. التفعيل يُحفظ في <code>localStorage</code> فقط، ولا يُجرى أي دفع أو اتصال. استخدم «إعادة إلى المجاني» للعودة.</p>
      </div>
      <div class="demo-actions">
        ${premium
          ? `<button class="btn btn--ghost" type="button" data-action="reset-premium">${ICONS.refresh} إعادة تعيين</button>`
          : `<button class="btn btn--gold" type="button" data-action="activate-premium">${ICONS.check} تفعيل تجريبي</button>`}
      </div>
    </section>`;
}

/* =========================================================
   Privacy & data
   ========================================================= */
function storageSize() {
  try {
    return new Blob([JSON.stringify(state)]).size;
  } catch (error) {
    return 0;
  }
}

function renderPrivacy() {
  const stats = $("#data-stats");
  if (stats) {
    const lastSaved = state.meta.lastSaved ? new Date(state.meta.lastSaved) : null;
    const lastSavedLabel = lastSaved
      ? lastSaved.toLocaleString(AR_LOCALE, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })
      : "لم يُحفظ بعد";
    stats.innerHTML = `
      <div class="data-stat"><span>الأفكار</span><strong>${state.ideas.length}</strong></div>
      <div class="data-stat"><span>النشطة</span><strong>${activeIdeasCount()}${isPremium() ? "" : ` / ${FREE_ACTIVE_LIMIT}`}</strong></div>
      <div class="data-stat"><span>الخطة</span><strong>${isPremium() ? "Premium" : trialActive() ? "تجريبي" : "مجاني"}</strong></div>
      <div class="data-stat"><span>آخر حفظ</span><strong>${esc(lastSavedLabel)}</strong></div>
      <div class="data-stat"><span>حجم البيانات</span><strong>${esc(formatBytes(storageSize()))}</strong></div>
      <div class="data-stat"><span>الإصدار</span><strong>v${APP_VERSION}</strong></div>`;
  }
  renderPWAState();
  renderPlanChrome();
}

function renderPWAState() {
  const box = $("#pwa-state");
  if (!box) return;
  const secure = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
  const swSupported = "serviceWorker" in navigator;
  let swLabel = "غير مدعوم";
  let swClass = "is-off";
  if (swSupported) {
    if (swState.registered && navigator.serviceWorker.controller) {
      swLabel = "مسجّل ويعمل";
      swClass = "";
    } else if (swState.registered) {
      swLabel = "مسجّل — بانتظار التفعيل";
      swClass = "is-warn";
    } else if (swState.error) {
      swLabel = "تعذّر التسجيل";
      swClass = "is-off";
    } else {
      swLabel = "جارٍ التسجيل…";
      swClass = "is-warn";
    }
  }
  const installLabel = deferredPrompt ? "متاح الآن" : isStandalone() ? "مثبّت" : "من قائمة المتصفح";
  box.innerHTML = `
    <div class="pwa-state__row"><span>الواجهة</span><strong>جاهزة${navigator.onLine ? "" : " · دون اتصال"}</strong></div>
    <div class="pwa-state__row"><span>Manifest</span><strong>مرتبط</strong></div>
    <div class="pwa-state__row"><span>Service Worker</span><strong class="${swClass}">${swLabel}</strong></div>
    <div class="pwa-state__row"><span>سياق آمن</span><strong class="${secure ? "" : "is-warn"}">${secure ? "نعم" : "محلي فقط"}</strong></div>
    <div class="pwa-state__row"><span>التثبيت</span><strong class="${deferredPrompt ? "" : "is-warn"}">${installLabel}</strong></div>`;
  const canInstall = Boolean(deferredPrompt);
  const topButton = $("#install-btn-top");
  const mainButton = $("#install-btn");
  if (topButton) topButton.hidden = !canInstall;
  if (mainButton) mainButton.hidden = !canInstall && !isStandalone();
  const help = $("#install-help");
  if (help) {
    help.textContent = isStandalone()
      ? "التطبيق مثبّت ويعمل في نافذته الخاصة. جرّب إغلاق الاتصال ثم إعادة فتحه."
      : "بعد أول زيارة وأنت متصل، تعمل الواجهة دون إنترنت. على آيفون: زر المشاركة ← إضافة إلى الشاشة الرئيسية.";
  }
}

/* =========================================================
   Edit modal
   ========================================================= */
function openEditModal(ideaId) {
  const idea = getIdeaById(ideaId);
  if (!idea) {
    toast("لم يتم العثور على الفكرة.", "error");
    return;
  }
  const body = $("#edit-body");
  if (!body) return;
  body.innerHTML = `
    <form class="edit-form" id="edit-form" data-edit-form data-id="${attr(idea.id)}">
      <div class="field">
        <label for="edit-title-input">العنوان</label>
        <input id="edit-title-input" name="title" type="text" maxlength="120" dir="auto" value="${attr(idea.title)}" required>
      </div>
      <div class="field">
        <label for="edit-topic-input">الموضوع</label>
        <textarea id="edit-topic-input" name="topic" rows="3" maxlength="600" dir="auto">${esc(idea.topic)}</textarea>
      </div>
      <div class="field-grid">
        <div class="field">
          <label for="edit-type">نوع المحتوى</label>
          <select id="edit-type" name="type">
            ${Object.entries(CONTENT_TYPES).map(([id, meta]) => `<option value="${id}" ${id === idea.type ? "selected" : ""}>${esc(meta.label)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="edit-status">الحالة</label>
          <select id="edit-status" name="status">
            ${Object.values(STATUSES).map((status) => `<option value="${status.id}" ${status.id === idea.status ? "selected" : ""}>${status.label}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="edit-tone">النبرة</label>
          <select id="edit-tone" name="tone">
            ${Object.entries(TONES).map(([id, label]) => `<option value="${id}" ${id === idea.tone ? "selected" : ""}>${esc(label)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="edit-template">القالب</label>
          <select id="edit-template" name="template">
            ${Object.values(TEMPLATES).map((template) => `<option value="${template.id}" ${template.id === idea.template ? "selected" : ""}>${esc(template.name)}</option>`).join("")}
          </select>
        </div>
      </div>
      <fieldset class="fieldset-reset" style="margin-top:4px">
        <legend>المنصات</legend>
        <div class="platform-picker">
          ${PLATFORM_ORDER.map((platform) => `
            <label class="platform-option platform-option--${platform}">
              <input type="checkbox" name="edit-platform" value="${platform}" ${idea.platforms.includes(platform) ? "checked" : ""}>
              <span class="platform-icon" aria-hidden="true">${PLATFORM_ICONS[platform]}</span>
              <span class="platform-option__copy"><strong>${esc(PLATFORMS[platform].name)}</strong><small>${esc(PLATFORMS[platform].latin)}</small></span>
              <span class="platform-option__check" aria-hidden="true">✓</span>
            </label>`).join("")}
        </div>
      </fieldset>
      ${idea.platforms.map((platform) => {
        const item = contentOf(idea, platform);
        const time = item.time || normalizeTime({});
        return `
          <details class="edit-platform-block" data-edit-platform="${platform}" ${platform === idea.platforms[0] ? "open" : ""}>
            <summary><span class="platform-icon" aria-hidden="true">${PLATFORM_ICONS[platform]}</span> ${esc(PLATFORMS[platform].name)}</summary>
            <div class="edit-platform-body">
              <div class="field"><label>الخطاف</label><textarea data-edit-field="hook" dir="auto" rows="2">${esc(item.hook)}</textarea></div>
              <div class="field"><label>السكربت</label><textarea data-edit-field="script" dir="auto" rows="5">${esc(item.script)}</textarea></div>
              <div class="field"><label>التعليق</label><textarea data-edit-field="caption" dir="auto" rows="4">${esc(item.caption)}</textarea></div>
              <div class="field"><label>الهاشتاغات</label><textarea data-edit-field="hashtags" dir="auto" rows="2">${esc(item.hashtags)}</textarea></div>
              <div class="field-grid">
                <div class="field"><label>تاريخ النشر</label><input type="date" data-edit-field="date" value="${attr(time.date || time.suggestedDate)}"></div>
                <div class="field"><label>الساعة</label><input type="time" data-edit-field="time" value="${attr(time.time || time.suggestedTime)}"></div>
              </div>
            </div>
          </details>`;
      }).join("")}
      <div class="edit-actions">
        <button class="btn btn--danger btn--sm" type="button" data-action="delete-idea" data-id="${attr(idea.id)}">${ICONS.trash} حذف</button>
        <div class="edit-actions__right">
          <button class="btn btn--ghost btn--sm" type="button" data-close-modal>إلغاء</button>
          <button class="btn btn--primary btn--sm" type="submit">${ICONS.check} حفظ التعديلات</button>
        </div>
      </div>
    </form>`;
  openModal("edit-modal");
}

/* =========================================================
   Actions: generate, edit, delete, times, copy, export
   ========================================================= */
function validateIdeaForm(data) {
  let firstInvalid = null;
  const titleInput = $("#idea-title");
  const titleError = $("#title-error");
  const platformError = $("#platforms-error");
  const templateError = $("#template-error");
  if (titleError) titleError.textContent = "";
  if (platformError) platformError.textContent = "";
  if (templateError) templateError.textContent = "";
  if (titleInput) titleInput.removeAttribute("aria-invalid");
  if (data.title.length < 2) {
    if (titleError) titleError.textContent = "اكتب عنواناً واضحاً من حرفين على الأقل.";
    if (titleInput) {
      titleInput.setAttribute("aria-invalid", "true");
      firstInvalid = titleInput;
    }
  }
  if (!data.template) {
    if (templateError) templateError.textContent = "اختر قالب سكربت واحداً.";
    if (!firstInvalid) firstInvalid = $("#template-grid");
  }
  if (!data.platforms.length) {
    if (platformError) platformError.textContent = "اختر منصة واحدة على الأقل.";
    if (!firstInvalid) firstInvalid = $("#platforms-field");
  }
  if (firstInvalid) {
    if (firstInvalid.focus) firstInvalid.focus();
    toast("أكمل الحقول المطلوبة قبل التوليد.", "warn");
    return false;
  }
  return true;
}

function handleGenerate(event) {
  if (event) event.preventDefault();
  const data = readForm();
  if (!validateIdeaForm(data)) return;
  if (!isPremium() && TEMPLATES[data.template] && TEMPLATES[data.template].premium) {
    openUpgrade("هذا القالب متقدم ومتاح في Premium: قائمة نقاط، شرح خطوة بخطوة، وعرض منتج.");
    return;
  }
  syncQuota();
  if (!canAddActiveIdea(data.status)) {
    openUpgrade(`وصلت إلى حد ${FREE_ACTIVE_LIMIT} فكرة نشطة في الخطة المجانية. Premium يفتح أفكاراً غير محدودة.`);
    return;
  }
  if (!isPremium() && quotaRemaining() <= 0) {
    openUpgrade("نفدت حصتك من التوليد في هذه الدورة. يمكنك مشاهدة إعلان للحصول على توليد إضافي، أو الانتقال إلى Premium.");
    return;
  }
  const idea = buildIdea(data);
  state.ideas.unshift(idea);
  if (!isPremium()) state.quota.used += 1;
  state.meta.lastIdeaId = idea.id;
  preview.ideaId = idea.id;
  preview.platform = idea.platforms[0];
  preview.tab = "hook";
  state.draft = { ...data, title: "", topic: "" };
  state.settings = {
    language: data.language,
    customLanguage: data.customLanguage,
    tone: data.tone,
    type: data.type,
    status: data.status,
  };
  setFormValue("#idea-title", "");
  setFormValue("#idea-topic", "");
  updateCounters();
  updateDetectHint();
  saveState(true);
  renderAll();
  showView("studio", { focus: false });
  setTimeout(() => {
    const result = $("#studio-result");
    if (result) result.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 120);
  toast(
    data.language === "custom"
      ? "تم إنشاء مسودة محايدة. عدّل النصوص بلغتك من المحرر."
      : `تم توليد المحتوى لـ${idea.platforms.length} منصات وحُفظ محلياً.`
  );
}

function clearForm() {
  setFormValue("#idea-title", "");
  setFormValue("#idea-topic", "");
  setFormValue("#idea-type", "tip");
  setFormValue("#idea-status", "ready");
  setFormValue("#idea-language", "auto");
  setFormValue("#custom-language", "");
  setFormValue("#idea-tone", "friendly");
  $$('input[name="platform"]').forEach((input) => {
    input.checked = input.value === "tiktok" || input.value === "instagram";
  });
  state.draft = {
    title: "",
    topic: "",
    type: "tip",
    status: "ready",
    language: "auto",
    customLanguage: "",
    tone: "friendly",
    template: "quick",
    platforms: ["tiktok", "instagram"],
  };
  toggleCustomLanguage();
  renderTemplates();
  updateCounters();
  updateDetectHint();
  saveState();
  toast("تم مسح النموذج. الاستعداد لفكرة جديدة.", "info");
  focusForm();
}

async function deleteIdea(ideaId) {
  const idea = getIdeaById(ideaId);
  if (!idea) return;
  const ok = await askConfirm({
    title: "حذف الفكرة؟",
    message: `سيتم حذف «${idea.title}» وكل السكربتات المرتبطة بها من هذا الجهاز. لا يمكن التراجع إلا من نسخة احتياطية.`,
    okLabel: "حذف نهائي",
  });
  if (!ok) return;
  state.ideas = state.ideas.filter((item) => item.id !== ideaId);
  if (state.meta.lastIdeaId === ideaId) {
    state.meta.lastIdeaId = state.ideas.length ? state.ideas[0].id : null;
  }
  if (preview.ideaId === ideaId) {
    preview.ideaId = state.ideas.length ? state.ideas[0].id : null;
    preview.platform = null;
    preview.tab = "hook";
  }
  closeModal("edit-modal");
  saveState(true);
  renderAll();
  toast("تم حذف الفكرة.", "info");
}

function openIdeaPreview(ideaId) {
  const idea = getIdeaById(ideaId);
  if (!idea) return;
  state.meta.lastIdeaId = idea.id;
  preview.ideaId = idea.id;
  preview.platform = idea.platforms[0] || null;
  preview.tab = "hook";
  saveState();
  showView("studio", { focus: false });
  setTimeout(() => {
    const result = $("#studio-result");
    if (result) result.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 100);
}

function adoptSuggestedTime(ideaId, platform) {
  const idea = getIdeaById(ideaId);
  const item = contentOf(idea, platform);
  if (!idea || !item) return;
  const suggestion = suggestionOf(idea, platform) || suggestTimeFor(platform);
  if (!suggestion) return;
  item.time = {
    ...item.time,
    date: suggestion.date,
    time: suggestion.time,
    adopted: true,
  };
  if (idea.status === "idea" || idea.status === "ready") idea.status = "scheduled";
  idea.updatedAt = Date.now();
  state.meta.lastIdeaId = idea.id;
  saveState();
  renderAll();
  toast(`تم اعتماد ${formatSchedule(suggestion, idea.resolvedLanguage)} على ${PLATFORMS[platform].name}.`);
}

function setCustomTime(form) {
  const idea = getIdeaById(form.dataset.id);
  const platform = form.dataset.platform;
  const item = contentOf(idea, platform);
  if (!idea || !item) return;
  const formData = new FormData(form);
  const date = String(formData.get("date") || "");
  const time = String(formData.get("time") || "");
  if (!isValidDateStr(date) || !isValidTimeStr(time)) {
    toast("اختر تاريخاً وساعة صحيحين.", "warn");
    return;
  }
  item.time = { ...item.time, date, time, adopted: true };
  if (idea.status === "idea" || idea.status === "ready") idea.status = "scheduled";
  idea.updatedAt = Date.now();
  state.meta.lastIdeaId = idea.id;
  saveState(true);
  renderAll();
  toast(`تم تخصيص وقت النشر: ${formatSchedule({ date, time }, idea.resolvedLanguage)}.`);
}

function clearIdeaTime(ideaId, platform) {
  const idea = getIdeaById(ideaId);
  const item = contentOf(idea, platform);
  if (!idea || !item) return;
  item.time = { ...item.time, date: "", time: "", adopted: false };
  if (idea.status === "scheduled") idea.status = "ready";
  idea.updatedAt = Date.now();
  saveState();
  renderAll();
  toast("تمت إزالة الوقت المعتمد. المقترح ما زال متاحاً.");
}

function applyHookAlternative(ideaId, platform, index) {
  const idea = getIdeaById(ideaId);
  const item = contentOf(idea, platform);
  if (!idea || !item) return;
  const alternatives = hookAlternatives(idea, platform);
  const hook = alternatives[Number(index)];
  if (!hook) return;
  item.hook = hook;
  idea.updatedAt = Date.now();
  saveState(true);
  renderResult();
  renderQueue();
  toast("تم تبديل الخطاف. يمكنك التعديل عليه مباشرة.");
}

function previewContext() {
  const idea = previewIdea();
  if (!idea || !idea.platforms.length) return null;
  const platform = preview.platform || idea.platforms[0];
  const item = contentOf(idea, platform);
  if (!item) return null;
  return { idea, platform, item };
}

function currentTabText(context) {
  if (!context) return "";
  const { idea, platform, item } = context;
  if (preview.tab === "time") {
    const chosen = chosenTime(idea, platform);
    const suggestion = suggestionOf(idea, platform);
    return chosen
      ? formatSchedule(chosen, idea.resolvedLanguage)
      : suggestion
        ? `مقترح: ${formatSchedule(suggestion, idea.resolvedLanguage)}`
        : "";
  }
  return item[preview.tab] || "";
}

function copyCurrentTab() {
  const context = previewContext();
  const text = currentTabText(context);
  if (!text) {
    toast("لا يوجد نص لنسخه في هذا التبويب.", "warn");
    return;
  }
  copyText(text).then((ok) => {
    toast(ok ? "تم نسخ النص إلى الحافظة." : "تعذّر النسخ على هذا المتصفح.", ok ? "" : "error");
  });
}

function copyAllForPlatform() {
  const context = previewContext();
  if (!context) return;
  const text = buildShareText(context.idea, context.platform);
  copyText(text).then((ok) => {
    toast(ok ? "تم نسخ المحتوى الكامل لهذه المنصة." : "تعذّر النسخ على هذا المتصفح.", ok ? "" : "error");
  });
}

function shareCurrentTab() {
  const context = previewContext();
  const text = currentTabText(context);
  shareText(context ? context.idea.title : "Creator Studio", text);
}

function shareAllForPlatform() {
  const context = previewContext();
  if (!context) return;
  shareText(context.idea.title, buildShareText(context.idea, context.platform));
}

function saveEditForm(form) {
  const idea = getIdeaById(form.dataset.id);
  if (!idea) return;
  const formData = new FormData(form);
  const title = String(formData.get("title") || "").trim();
  if (title.length < 2) {
    toast("العنوان قصير جداً.", "warn");
    const input = $("#edit-title-input");
    if (input) input.focus();
    return;
  }
  const selectedPlatforms = $$('input[name="edit-platform"]:checked', form).map((input) => input.value);
  if (!selectedPlatforms.length) {
    toast("أبقِ منصة واحدة على الأقل.", "warn");
    return;
  }
  const nextTemplate = TEMPLATES[formData.get("template")] ? formData.get("template") : idea.template;
  if (!isPremium() && TEMPLATES[nextTemplate] && TEMPLATES[nextTemplate].premium) {
    toast("هذا القالب متاح في Premium. اختر قالباً مجانياً أو فعّل Premium تجريبياً.", "warn");
    return;
  }
  const nextStatus = STATUSES[formData.get("status")] ? formData.get("status") : idea.status;
  if (nextStatus !== idea.status && !canMoveIdeaToStatus(idea, nextStatus)) {
    toast(`لا يمكن تجاوز ${FREE_ACTIVE_LIMIT} فكرة نشطة في الخطة المجانية. انشر فكرة أخرى أولاً أو فعّل Premium.`, "warn");
    return;
  }
  idea.title = title;
  idea.topic = String(formData.get("topic") || "").trim();
  idea.type = CONTENT_TYPES[formData.get("type")] ? formData.get("type") : idea.type;
  idea.status = nextStatus;
  idea.tone = TONES[formData.get("tone")] ? formData.get("tone") : idea.tone;
  idea.template = nextTemplate;
  selectedPlatforms.forEach((platform) => {
    if (!idea.content[platform]) {
      regeneratePlatform(idea, platform);
      return;
    }
    const block = form.querySelector(`[data-edit-platform="${platform}"]`);
    if (!block) return;
    ["hook", "script", "caption", "hashtags"].forEach((field) => {
      const fieldNode = block.querySelector(`[data-edit-field="${field}"]`);
      if (fieldNode) idea.content[platform][field] = fieldNode.value;
    });
    const dateNode = block.querySelector('[data-edit-field="date"]');
    const timeNode = block.querySelector('[data-edit-field="time"]');
    const date = dateNode ? dateNode.value : "";
    const clock = timeNode ? timeNode.value : "";
    if (isValidDateStr(date) && isValidTimeStr(clock)) {
      idea.content[platform].time = {
        ...idea.content[platform].time,
        date,
        time: clock,
        adopted: true,
      };
      if (idea.status === "idea" || idea.status === "ready") idea.status = "scheduled";
    }
  });
  Object.keys(idea.content).forEach((platform) => {
    if (!selectedPlatforms.includes(platform)) delete idea.content[platform];
  });
  idea.platforms = selectedPlatforms;
  idea.updatedAt = Date.now();
  state.meta.lastIdeaId = idea.id;
  preview.ideaId = idea.id;
  if (!selectedPlatforms.includes(preview.platform)) preview.platform = selectedPlatforms[0];
  saveState(true);
  closeModal("edit-modal");
  renderAll();
  toast("تم حفظ التعديلات محلياً.");
}

/* =========================================================
   Export / import / demo
   ========================================================= */
function exportMarkdown() {
  const ideas = queueFilteredIdeas();
  if (!ideas.length) {
    toast("لا توجد أفكار مطابقة للتصدير.", "warn");
    return;
  }
  const premium = isPremium();
  const today = new Date();
  const lines = [
    "# استوديو صانع المحتوى — خطة المحتوى",
    "",
    `- تاريخ التصدير: ${today.toLocaleString(AR_LOCALE)}`,
    `- عدد الأفكار: ${ideas.length}`,
    `- الخطة: ${premium ? "Premium" : trialActive() ? "تجريبية" : "مجانية"}`,
    "",
    "---",
    "",
  ];
  ideas.forEach((idea, index) => {
    lines.push(`## ${index + 1}. ${idea.title}`);
    lines.push("");
    lines.push(`- الحالة: ${STATUSES[idea.status].label}`);
    lines.push(`- النوع: ${CONTENT_TYPES[idea.type].label}`);
    lines.push(`- اللغة: ${languageLabel(idea.resolvedLanguage, idea.customLanguage)}`);
    lines.push(`- القالب: ${TEMPLATES[idea.template].name}`);
    lines.push(`- النبرة: ${TONES[idea.tone]}`);
    if (idea.topic) {
      lines.push("");
      lines.push(`> ${idea.topic.replace(/\n+/g, " ")}`);
    }
    lines.push("");
    idea.platforms.forEach((platform) => {
      const item = contentOf(idea, platform);
      lines.push(`### ${PLATFORMS[platform].name}`);
      const chosen = chosenTime(idea, platform);
      const suggestion = suggestionOf(idea, platform);
      lines.push(
        `- الوقت: ${chosen ? formatSchedule(chosen, idea.resolvedLanguage) : suggestion ? `مقترح ${formatSchedule(suggestion, idea.resolvedLanguage)}` : "غير محدد"}`
      );
      if (premium && item) {
        lines.push("");
        lines.push("**الخطاف**");
        lines.push("");
        lines.push(item.hook);
        lines.push("");
        lines.push("**السكربت**");
        lines.push("");
        lines.push("```text");
        lines.push(item.script);
        lines.push("```");
        lines.push("");
        lines.push("**التعليق**");
        lines.push("");
        lines.push(item.caption);
        lines.push("");
        lines.push("**الهاشتاغات**");
        lines.push("");
        lines.push(item.hashtags);
      }
      lines.push("");
    });
    lines.push("---");
    lines.push("");
  });
  if (!premium) {
    lines.push("");
    lines.push("> النسخة المجانية تصدّر ملخصاً أساسياً. Premium يصدّر السكربتات والتعليقات والهاشتاغات كاملة.");
  }
  const filename = `creator-studio-plan-${toISODate(today)}.md`;
  if (downloadFile(filename, lines.join("\n"), "text/markdown;charset=utf-8")) {
    toast(premium ? "تم تصدير الخطة المنسّقة بصيغة Markdown." : "تم تصدير ملخص Markdown. Premium يضيف السكربتات الكاملة.");
  }
}

function exportBackup() {
  const payload = {
    app: "Creator Studio",
    version: APP_VERSION,
    schema: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    state,
  };
  const filename = `creator-studio-backup-${toISODate(new Date())}.json`;
  if (downloadFile(filename, JSON.stringify(payload, null, 2), "application/json")) {
    toast("تم تصدير نسخة احتياطية كاملة بصيغة JSON.");
  }
}

async function importBackupFile(file) {
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const incoming = parsed && parsed.state ? parsed.state : parsed;
    if (!incoming || !Array.isArray(incoming.ideas)) {
      throw new Error("invalid");
    }
    const ok = await askConfirm({
      title: "استيراد نسخة احتياطية؟",
      message: `الملف يحتوي على ${incoming.ideas.length} فكرة. سيستبدل هذا كل البيانات الحالية بعد التأكيد.`,
      okLabel: "استيراد واستبدال",
    });
    if (!ok) return;
    state = hydrateState(incoming);
    state.ui.view = viewFromHash();
    syncQuota();
    state.meta.lastSaved = Date.now();
    preview.ideaId = state.meta.lastIdeaId || (state.ideas[0] ? state.ideas[0].id : null);
    preview.platform = null;
    preview.tab = "hook";
    applyDraftToForm();
    saveState(true);
    renderAll();
    toast(`تم استيراد ${state.ideas.length} فكرة بنجاح.`);
  } catch (error) {
    toast("تعذّر قراءة الملف. تأكد أنه نسخة JSON صالحة من الاستوديو.", "error");
  }
}

const DEMO_BLUEPRINTS = [
  {
    title: "3 حيل لتصوير المنتجات بالهاتف",
    topic: "إضاءة طبيعية، خلفية بسيطة، وزاوية قريبة — بدون معدات.",
    type: "tip",
    status: "scheduled",
    language: "ar",
    tone: "friendly",
    template: "quick",
    platforms: ["tiktok", "instagram"],
    schedulePlatform: "tiktok",
  },
  {
    title: "How I plan a week of content in 30 minutes",
    topic: "A simple weekly system: one idea, three platforms, one batch session.",
    type: "tutorial",
    status: "ready",
    language: "en",
    tone: "educational",
    template: "tutorial",
    platforms: ["instagram", "facebook"],
  },
  {
    title: "Rutina simple para crear sin agotarte",
    topic: "Menos perfección, más constancia: tres pasos para publicar cada semana.",
    type: "story",
    status: "published",
    language: "es",
    tone: "friendly",
    template: "story",
    platforms: ["tiktok"],
  },
];

function loadDemoIdeas() {
  if (!canAddActiveIdea()) {
    openUpgrade(`لديك ${FREE_ACTIVE_LIMIT} فكرة نشطة بالفعل. Premium يفتح مساحة غير محدودة للأفكار التجريبية وغيرها.`);
    return;
  }
  const existing = new Set(state.ideas.map((idea) => idea.title.toLowerCase()));
  const slots = isPremium() ? DEMO_BLUEPRINTS.length : Math.max(0, FREE_ACTIVE_LIMIT - activeIdeasCount());
  const available = DEMO_BLUEPRINTS.filter((blueprint) => !existing.has(blueprint.title.toLowerCase())).slice(0, slots);
  if (!available.length) {
    toast("الأفكار التجريبية موجودة بالفعل في قائمتك.", "info");
    return;
  }
  available.forEach((blueprint, index) => {
    const idea = buildIdea({
      title: blueprint.title,
      topic: blueprint.topic,
      type: blueprint.type,
      status: blueprint.status,
      language: blueprint.language,
      customLanguage: "",
      tone: blueprint.tone,
      template: blueprint.template,
      platforms: blueprint.platforms,
    });
    if (blueprint.schedulePlatform) {
      const platform = blueprint.schedulePlatform;
      const suggestion = suggestionOf(idea, platform);
      if (suggestion) {
        idea.content[platform].time = {
          ...idea.content[platform].time,
          date: suggestion.date,
          time: suggestion.time,
          adopted: true,
        };
      }
    }
    idea.createdAt = Date.now() - index * 36e5;
    idea.updatedAt = idea.createdAt;
    state.ideas.push(idea);
    if (index === 0) {
      state.meta.lastIdeaId = idea.id;
      preview.ideaId = idea.id;
      preview.platform = idea.platforms[0];
      preview.tab = "hook";
    }
  });
  saveState(true);
  renderAll();
  showView("studio", { focus: false });
  toast(`تمت إضافة ${available.length} أفكار تجريبية بثلاث لغات.`);
}

async function clearAllData() {
  const ok = await askConfirm({
    title: "حذف كل البيانات؟",
    message: "سيتم حذف الأفكار والإعدادات والحصة وحالة Premium من هذا المتصفح نهائياً. صدّر نسخة JSON أولاً إن كنت تريد الاحتفاظ بها.",
    okLabel: "حذف كل شيء",
  });
  if (!ok) return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    /* ignore */
  }
  state = createState();
  syncQuota();
  preview.ideaId = null;
  preview.platform = null;
  preview.tab = "hook";
  applyDraftToForm();
  saveState(true);
  renderAll();
  showView("studio", { focus: false });
  toast("تم حذف كل البيانات المحلية. بداية جديدة.", "info");
}

/* =========================================================
   Ads, simulation, premium actions
   ========================================================= */
let adTimer = null;

function stopAdCountdown() {
  if (adTimer) {
    clearInterval(adTimer);
    adTimer = null;
  }
}

function openAdModal() {
  if (isPremium()) {
    toast("أنت على Premium — لا حاجة للإعلانات.", "info");
    return;
  }
  if (!canWatchAd()) {
    toast("استخدمت مكافأة الإعلان في هذه الدورة. ستتجدد مع الحصة القادمة.", "warn");
    return;
  }
  const progress = $("#ad-progress");
  const bar = $("#ad-progress-bar");
  const countdown = $("#ad-countdown");
  const reward = $("#ad-reward-btn");
  if (bar) bar.style.width = "0%";
  if (progress) progress.setAttribute("aria-valuenow", "0");
  if (countdown) countdown.textContent = String(AD_SECONDS);
  if (reward) {
    reward.disabled = true;
    reward.textContent = "استلم +1";
  }
  stopAdCountdown();
  openModal("ad-modal");
  let remaining = AD_SECONDS;
  adTimer = setInterval(() => {
    remaining -= 1;
    const percent = Math.round(((AD_SECONDS - remaining) / AD_SECONDS) * 100);
    if (bar) bar.style.width = `${percent}%`;
    if (progress) progress.setAttribute("aria-valuenow", String(percent));
    if (countdown) countdown.textContent = String(Math.max(0, remaining));
    if (remaining <= 0) {
      stopAdCountdown();
      if (reward) reward.disabled = false;
      if (countdown) countdown.textContent = "جاهز";
    }
  }, 1000);
}

function claimAdReward() {
  syncQuota();
  if (!canWatchAd()) {
    toast("تم استخدام المكافأة في هذه الدورة بالفعل.", "warn");
    closeModal("ad-modal");
    return;
  }
  state.quota.bonus += 1;
  state.quota.adUsedCycle = state.quota.cycleStart;
  saveState(true);
  stopAdCountdown();
  closeModal("ad-modal");
  renderAll();
  toast("تمت إضافة توليد واحد إضافي. شكراً للمشاهدة!", "info");
}

function simulateCycle() {
  syncQuota();
  if (isPremium()) {
    toast("Premium بلا حصص — لا شيء ليُجدد.", "info");
    return;
  }
  state.quota.cycleStart = Date.now() - state.quota.cycleMs;
  syncQuota();
  saveState(true);
  renderAll();
  toast(`محاكاة ناجحة: تجددت الحصة إلى ${quotaRemaining()} توليداً.`);
}

function copyWeeklyPlan() {
  if (!isPremium()) {
    openUpgrade("المخطط الأسبوعي ميزة Premium. فعّلها تجريبياً لعرض أسبوعك كاملاً.");
    return;
  }
  const items = weeklyItems();
  if (!items.length) {
    toast("لا مواعيد في المخطط بعد. اعتمد وقتاً من أي فكرة.", "warn");
    return;
  }
  const lines = ["# مخطط النشر الأسبوعي", ""];
  weekDays().forEach((day) => {
    const dayItems = items.filter((item) => item.date === day.iso);
    if (!dayItems.length) return;
    lines.push(`## ${day.label} ${day.dayNumber}`);
    dayItems.forEach((item) => {
      lines.push(`- ${formatTimeLabel(item.time, "ar")} · ${PLATFORMS[item.platform].name} · ${item.title}${item.suggested ? " (مقترح)" : ""}`);
    });
    lines.push("");
  });
  copyText(lines.join("\n")).then((ok) => {
    toast(ok ? "تم نسخ المخطط الأسبوعي." : "تعذّر النسخ.", ok ? "" : "error");
  });
}

/* =========================================================
   Event handling
   ========================================================= */
function handleDocumentClick(event) {
  const lockedCard = event.target.closest("[data-template-card]");
  if (lockedCard && !isPremium() && TEMPLATES[lockedCard.dataset.templateCard] && TEMPLATES[lockedCard.dataset.templateCard].premium) {
    event.preventDefault();
    openUpgrade("هذا القالب متقدم ومتاح في Premium: قائمة نقاط، شرح خطوة بخطوة، وعرض منتج.");
    return;
  }

  const navTrigger = event.target.closest("[data-nav]");
  if (navTrigger) {
    event.preventDefault();
    navigate(navTrigger.dataset.nav);
    return;
  }

  const closeTrigger = event.target.closest("[data-close-modal]");
  if (closeTrigger) {
    const modal = closeTrigger.closest(".modal");
    if (modal) {
      if (modal.id === "confirm-modal") settleConfirm(false);
      if (modal.id === "ad-modal") stopAdCountdown();
      closeModal(modal.id);
    }
    return;
  }

  if (event.target.closest("[data-confirm-cancel]")) {
    settleConfirm(false);
    closeModal("confirm-modal");
    return;
  }

  if (event.target.closest("#confirm-ok")) {
    settleConfirm(true);
    closeModal("confirm-modal");
    return;
  }

  const platformTab = event.target.closest("[data-preview-platform]");
  if (platformTab) {
    preview.platform = platformTab.dataset.previewPlatform;
    preview.tab = preview.tab || "hook";
    renderResult();
    return;
  }

  const contentTab = event.target.closest("[data-preview-tab]");
  if (contentTab) {
    preview.tab = contentTab.dataset.previewTab;
    renderResult();
    return;
  }

  const libraryFilter = event.target.closest("[data-library-filter]");
  if (libraryFilter) {
    state.ui.libraryPlatform = libraryFilter.dataset.libraryFilter;
    renderLibrary();
    return;
  }

  const trigger = event.target.closest("[data-action]");
  if (!trigger) return;
  const action = trigger.dataset.action;
  const id = trigger.dataset.id;
  const platform = trigger.dataset.platform;

  if (action === "new-tip") {
    const tipNode = $("#studio-tip");
    if (tipNode) {
      let next = tipNode.textContent;
      for (let attempt = 0; attempt < 5 && next === tipNode.textContent; attempt += 1) {
        next = TIPS[Math.floor(Math.random() * TIPS.length)];
      }
      tipNode.textContent = next;
    }
    return;
  }
  if (action === "clear-form") {
    clearForm();
    return;
  }
  if (action === "focus-form") {
    focusForm();
    return;
  }
  if (action === "load-demo") {
    loadDemoIdeas();
    return;
  }
  if (action === "install") {
    promptInstall();
    return;
  }
  if (action === "check-offline") {
    checkOffline();
    return;
  }
  if (action === "export-backup") {
    exportBackup();
    return;
  }
  if (action === "import-backup") {
    const input = $("#import-file");
    if (input) input.click();
    return;
  }
  if (action === "clear-all") {
    clearAllData();
    return;
  }
  if (action === "export-md") {
    exportMarkdown();
    return;
  }
  if (action === "simulate-cycle") {
    simulateCycle();
    return;
  }
  if (action === "watch-ad") {
    openAdModal();
    return;
  }
  if (action === "claim-ad") {
    claimAdReward();
    return;
  }
  if (action === "start-checkout") {
    startPremiumCheckout();
    return;
  }
  if (action === "activate-premium") {
    activatePremium();
    return;
  }
  if (action === "reset-premium") {
    resetPremium();
    return;
  }
  if (action === "compare-plans") {
    closeAllModals();
    navigate("premium");
    setTimeout(() => {
      const target = $("#compare-plans");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
    return;
  }
  if (action === "edit-idea") {
    openEditModal(id);
    return;
  }
  if (action === "open-idea") {
    openIdeaPreview(id);
    return;
  }
  if (action === "delete-idea") {
    deleteIdea(id);
    return;
  }
  if (action === "adopt-time" || action === "adopt-platform-time") {
    adoptSuggestedTime(id, platform);
    return;
  }
  if (action === "clear-time") {
    clearIdeaTime(id, platform);
    return;
  }
  if (action === "use-hook") {
    applyHookAlternative(id, platform, trigger.dataset.index);
    return;
  }
  if (action === "copy-tab") {
    copyCurrentTab();
    return;
  }
  if (action === "share-tab") {
    shareCurrentTab();
    return;
  }
  if (action === "copy-all") {
    copyAllForPlatform();
    return;
  }
  if (action === "share-all") {
    shareAllForPlatform();
    return;
  }
  if (action === "clear-filters") {
    state.ui.queueStatus = "all";
    state.ui.queuePlatform = "all";
    state.ui.queueSearch = "";
    const search = $("#queue-search");
    if (search) search.value = "";
    renderQueue();
    return;
  }
  if (action === "copy-weekly") {
    copyWeeklyPlan();
    return;
  }
}

function handleDocumentChange(event) {
  const target = event.target;
  if (target.matches('input[name="template"]')) {
    const templateId = target.value;
    if (TEMPLATES[templateId] && TEMPLATES[templateId].premium && !isPremium()) {
      const previous = state.draft.template || "quick";
      const previousInput = document.querySelector(`input[name="template"][value="${previous}"]`);
      if (previousInput) previousInput.checked = true;
      syncTemplateSelection();
      openUpgrade("هذا القالب متقدم. فعّل Premium تجريبياً لفتح القوالب الخمسة.");
      return;
    }
    state.draft.template = templateId;
    syncTemplateSelection();
    saveState();
    return;
  }

  if (target.matches('input[name="platform"]')) {
    state.draft.platforms = getCheckedPlatforms();
    saveState();
    return;
  }

  if (target.id === "idea-language") {
    toggleCustomLanguage();
    updateDetectHint();
    captureDraft();
    saveState();
    return;
  }

  if (target.closest("#idea-form")) {
    updateDetectHint();
    captureDraft();
    saveState();
    return;
  }

  if (target.id === "queue-status-filter") {
    state.ui.queueStatus = target.value;
    renderQueue();
    return;
  }
  if (target.id === "queue-platform-filter") {
    state.ui.queuePlatform = target.value;
    renderQueue();
    return;
  }

  if (target.matches("[data-status-idea]")) {
    const idea = getIdeaById(target.dataset.statusIdea);
    if (idea) {
      const nextStatus = STATUSES[target.value] ? target.value : idea.status;
      if (nextStatus !== idea.status && !canMoveIdeaToStatus(idea, nextStatus)) {
        target.value = idea.status;
        toast(`لا يمكن تجاوز ${FREE_ACTIVE_LIMIT} فكرة نشطة في الخطة المجانية. انشر فكرة أخرى أولاً أو فعّل Premium.`, "warn");
        return;
      }
      idea.status = nextStatus;
      idea.updatedAt = Date.now();
      state.meta.lastIdeaId = idea.id;
      saveState(true);
      renderAll();
      toast(`تم تحديث الحالة إلى «${STATUSES[idea.status].label}».`);
    }
  }
}

function handleDocumentInput(event) {
  const target = event.target;
  if (target.id === "queue-search") {
    state.ui.queueSearch = target.value;
    renderQueue();
    return;
  }
  if (target.id === "idea-title" || target.id === "idea-topic") {
    updateCounters();
    updateDetectHint();
    const error = $("#title-error");
    if (error && target.id === "idea-title" && target.value.trim().length >= 2) error.textContent = "";
    if (target.id === "idea-title") target.removeAttribute("aria-invalid");
    captureDraft();
    saveState();
    return;
  }
  if (target.closest("#idea-form")) {
    captureDraft();
    saveState();
    return;
  }
  if (target.matches("textarea[data-field][data-idea-id]")) {
    const idea = getIdeaById(target.dataset.ideaId);
    const platform = target.dataset.platform;
    const field = target.dataset.field;
    const item = contentOf(idea, platform);
    if (!idea || !item || !["hook", "script", "caption", "hashtags"].includes(field)) return;
    item[field] = target.value;
    idea.updatedAt = Date.now();
    state.meta.lastIdeaId = idea.id;
    const body = target.closest(".editor-body");
    if (body) {
      $$("[data-count-for]", body).forEach((node) => {
        node.textContent = `${target.value.length} حرفاً`;
      });
    }
    if (field === "caption") {
      const captionNode = $("#studio-result .phone__caption");
      if (captionNode) captionNode.textContent = target.value;
    }
    if (field === "hashtags") {
      const holder = target.parentElement ? target.parentElement.querySelector(".hashtag-preview") : null;
      if (holder) holder.outerHTML = renderHashtagPreview(target.value);
    }
    saveState();
  }
}

function handleDocumentSubmit(event) {
  if (event.target.id === "idea-form") {
    handleGenerate(event);
    return;
  }
  if (event.target.matches("[data-time-form]")) {
    event.preventDefault();
    setCustomTime(event.target);
    return;
  }
  if (event.target.matches("[data-edit-form]")) {
    event.preventDefault();
    saveEditForm(event.target);
  }
}

function handleKeydown(event) {
  if (event.key === "Escape") {
    const openModals = $$(".modal:not([hidden])");
    if (!openModals.length) return;
    const top = openModals[openModals.length - 1];
    if (top.id === "confirm-modal") settleConfirm(false);
    if (top.id === "ad-modal") stopAdCountdown();
    closeModal(top.id);
    return;
  }
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
    const form = $("#idea-form");
    if (form && state.ui.view === "studio" && !$$(".modal:not([hidden])").length) {
      event.preventDefault();
      form.requestSubmit();
    }
  }
}

/* =========================================================
   PWA, connection & installation
   ========================================================= */
let deferredPrompt = null;
const swState = { registered: false, error: false };

function isStandalone() {
  try {
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      window.matchMedia("(display-mode: window-controls-overlay)").matches ||
      navigator.standalone === true
    );
  } catch (error) {
    return false;
  }
}

function updateConnection() {
  const node = $("#connection");
  if (!node) return;
  const online = navigator.onLine;
  node.classList.toggle("is-offline", !online);
  const label = online ? "متصل بالإنترنت" : "دون اتصال — يعمل محلياً";
  node.title = label;
  node.setAttribute("aria-label", label);
  renderPWAState();
}

async function promptInstall() {
  if (isStandalone()) {
    toast("التطبيق مثبّت بالفعل ويعمل في نافذته الخاصة.", "info");
    return;
  }
  const promptEvent = deferredPrompt;
  if (!promptEvent) {
    toast("افتح قائمة المتصفح واختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».", "info");
    return;
  }
  deferredPrompt = null;
  try {
    promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    toast(choice && choice.outcome === "accepted" ? "تم بدء تثبيت التطبيق." : "أُلغي التثبيت — يمكنك المحاولة من قائمة المتصفح.", choice && choice.outcome === "accepted" ? "" : "info");
  } catch (error) {
    toast("تعذّر فتح نافذة التثبيت. استخدم قائمة المتصفح.", "warn");
  }
  renderPWAState();
}

async function checkOffline() {
  if (!navigator.onLine) {
    toast("أنت دون اتصال الآن. إذا سبق تحميل الواجهة فهي تعمل من الكاش.", "info");
    return;
  }
  if (!("serviceWorker" in navigator)) {
    toast("هذا المتصفح لا يدعم Service Worker. البيانات تعمل محلياً لكن دون كاش كامل.", "warn");
    return;
  }
  const secure = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
  if (!secure) {
    toast("افتح التطبيق عبر http://localhost أو HTTPS ليعمل الكاش دون اتصال.", "warn");
    return;
  }
  try {
    const keys = await caches.keys();
    if (keys.length && navigator.serviceWorker.controller) {
      toast(`الكاش جاهز (${keys.length} مجموعة). يمكنك قطع الاتصال ثم إعادة التحميل.`, "info");
    } else {
      toast("Service Worker مسجّل لكن الكاش لم يكتمل. أعد تحميل الصفحة مرة واحدة بنفس الرابط.", "warn");
    }
  } catch (error) {
    toast("تعذّر فحص الكاش على هذا المتصفح.", "warn");
  }
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    swState.error = true;
    renderPWAState();
    return;
  }
  const secure = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
  if (!secure) {
    swState.error = true;
    renderPWAState();
    return;
  }
  // التسجيل نفسه موجود في index.html ليكون ظاهراً لأدوات فحص PWA،
  // وهنا نراقب حالة التسجيل ونحدّث واجهة الخصوصية.
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    swState.registered = true;
    swState.error = false;
    renderPWAState();
  });
  navigator.serviceWorker
    .getRegistration("./")
    .then((registration) => {
      if (!registration) return;
      swState.registered = true;
      swState.error = false;
      renderPWAState();
    })
    .catch(() => {});
  navigator.serviceWorker.ready
    .then(() => {
      swState.registered = true;
      swState.error = false;
      renderPWAState();
    })
    .catch(() => {
      swState.error = true;
      renderPWAState();
    });
  window.setTimeout(() => {
    if (swState.registered) return;
    navigator.serviceWorker
      .getRegistration("./")
      .then((registration) => {
        swState.registered = Boolean(registration);
        swState.error = !registration;
        renderPWAState();
      })
      .catch(() => {
        swState.error = true;
        renderPWAState();
      });
  }, 4000);
}

/* =========================================================
   Bind & init
   ========================================================= */
function renderAll() {
  syncQuota();
  renderNav();
  renderTemplates();
  renderPlanChrome();
  renderUsage();
  renderAdCard();
  renderStudioChrome();
  renderResult();
  renderPlatforms();
  renderQueue();
  renderPremium();
  renderPrivacy();
  updateCounters();
  updateDetectHint();
  updateConnection();
}

function bindEvents() {
  document.addEventListener("click", handleDocumentClick);
  document.addEventListener("change", handleDocumentChange);
  document.addEventListener("input", handleDocumentInput);
  document.addEventListener("submit", handleDocumentSubmit);
  document.addEventListener("keydown", handleKeydown);

  const importInput = $("#import-file");
  if (importInput) {
    importInput.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      event.target.value = "";
      if (file) importBackupFile(file);
    });
  }

  window.addEventListener("hashchange", () => {
    showView(viewFromHash(), { focus: true });
  });
  window.addEventListener("online", () => {
    updateConnection();
    toast("عاد الاتصال. كل شيء محفوظ محلياً.", "info");
  });
  window.addEventListener("offline", () => {
    updateConnection();
    toast("أنت دون اتصال — الاستوديو يعمل محلياً.", "info");
  });
  const flushSave = () => {
    if (saveTimer) saveState(true);
  };
  window.addEventListener("pagehide", flushSave);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flushSave();
  });
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    renderPWAState();
  });
  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    renderPWAState();
    toast("تم تثبيت التطبيق بنجاح.", "info");
  });
}

function init() {
  bindEvents();
  syncQuota();
  applyDraftToForm();
  preview.ideaId = state.meta.lastIdeaId || (state.ideas[0] ? state.ideas[0].id : null);
  preview.platform = null;
  preview.tab = "hook";
  const view = viewFromHash();
  state.ui.view = view;
  if (!location.hash) {
    try {
      history.replaceState(null, "", `#${view}`);
    } catch (error) {
      /* ignore */
    }
  }
  renderAll();
  showView(view, { focus: false });
  updateConnection();
  registerServiceWorker();
  saveState(true);
  const footerVersion = $("#footer-version");
  if (footerVersion) footerVersion.textContent = `v${APP_VERSION}`;
}

init();
