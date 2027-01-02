export type ShowcaseMediaType =
  | 'website'
  | 'pptx'
  | 'slides'
  | 'video'
  | 'image';

export interface ShowcaseItem {
  slug: string;
  mediaType: ShowcaseMediaType;
  title: { en: string; ar: string };
  subtitle: { en: string; ar: string };
  description: { en: string; ar: string };
  date: string;
  tags: string[];
  highlights?: { en: string[]; ar: string[] };
  /** For 'website' items: live URL rendered in view-only iframe */
  liveUrl?: string;
  /** For 'pptx' items: path under /public (e.g. /showcase/presentations/file.pptx) or external URL */
  pptxPath?: string;
  /** For 'slides' items: ordered list of slide image paths under /public */
  slides?: string[];
  /** For 'video' items: MP4 path or YouTube/embed URL */
  videoUrl?: string;
  /** Cover image for cards and OpenGraph/preview fallback */
  coverImage?: string;
  githubUrl?: string;
  accent: 'amber' | 'emerald' | 'sky' | 'violet' | 'rose';
}

export const SITE_ORIGIN = 'https://ibrahimahmedmeqbel.vercel.app';

const humanJointsSlides = [
  '/showcase/human-joints/01_intro_hook.jpg',
  '/showcase/human-joints/02_intro_title.jpg',
  '/showcase/human-joints/03_our_team.jpg',
  '/showcase/human-joints/04_wipe_ribbon.jpg',
  '/showcase/human-joints/05_bumper_salama.jpg',
  '/showcase/human-joints/06_s01_question.jpg',
  '/showcase/human-joints/07_s02_roadmap.jpg',
  '/showcase/human-joints/08_s03_definition.jpg',
  '/showcase/human-joints/09_s04_balance.jpg',
  '/showcase/human-joints/10_bumper_ayman.jpg',
  '/showcase/human-joints/11_s05_four_ways.jpg',
  '/showcase/human-joints/12_s06_functional.jpg',
  '/showcase/human-joints/13_s07_fibrous.jpg',
  '/showcase/human-joints/14_s08_cartilaginous.jpg',
  '/showcase/human-joints/15_s09_synovial_anat.jpg',
  '/showcase/human-joints/16_s10_synovial_move.jpg',
  '/showcase/human-joints/17_bumper_dalia.jpg',
  '/showcase/human-joints/18_s11_six_overview.jpg',
  '/showcase/human-joints/19_s12_six_hinge.jpg',
  '/showcase/human-joints/20_s13_six_synthesis.jpg',
  '/showcase/human-joints/21_s14_stability.jpg',
  '/showcase/human-joints/22_s15_clinical.jpg',
  '/showcase/human-joints/23_s16_summary.jpg',
  '/showcase/human-joints/24_outro.jpg',
];

export const showcaseItems: ShowcaseItem[] = [
  {
    slug: 'dukkanak-pos',
    mediaType: 'website',
    title: {
      en: 'Dukkanak POS — Multi-Store Cloud Cashier SaaS',
      ar: 'دُكّانك (Dukkanak POS) — نظام الكاشير السحابي متعدد المتاجر',
    },
    subtitle: {
      en: 'Live Web Application · Next.js 16 + Supabase',
      ar: 'تطبيق ويب حي · Next.js 16 و Supabase',
    },
    description: {
      en: 'Full-stack cloud POS SaaS platform for shops, groceries, and supermarkets featuring super-admin subscription management, fast touch cashier, thermal printing (58mm/80mm), split payments (Cash, Bank, Jawwal Pay, PalPay, Credit), and WhatsApp invoices.',
      ar: 'منصة SaaS سحابية متكاملة لإدارة نقاط البيع واشتراكات المحلات والدكاكين والسوبر ماركت، تتضمن لوحة مشرف عام للاشتراكات، شاشة كاشير سريعة، طباعة حرارية 58mm/80mm، دفع متعدد ومقسّم (نقدي، بنكي، جوال باي، بال باي، دين)، ومشاركة الفاتورة عبر واتساب.',
    },
    date: 'Dec 2026',
    liveUrl: 'https://dukkanak-pos.vercel.app',
    pptxPath: '/showcase/presentations/dukkanak-pos-deck.pptx',
    tags: ['Next.js 16', 'TypeScript', 'Supabase', 'Realtime', 'POS SaaS'],
    highlights: {
      en: [
        'Super-admin dashboard with flexible subscription plans & instant activation',
        'Fast cashier screen with thermal 58mm/80mm printing & WhatsApp invoice sharing',
        'Supports Cash, Bank Transfer, Jawwal Pay, PalPay, Credit & Split Payments',
      ],
      ar: [
        'لوحة مشرف عام لإنشاء المتاجر وإدارة الاشتراكات ومراجعة إيصالات التجديد',
        'شاشة كاشير سريعة مع طباعة حرارية 58mm/80mm ومشاركة الفاتورة على واتساب',
        'دعم الدفع النقدي، التحويل البنكي، جوال باي، بال باي، الدين، والدفع المقسّم',
      ],
    },
    accent: 'emerald',
  },
  {
    slug: 'egreeq-cafe',
    mediaType: 'website',
    title: {
      en: 'Egreeq Cafe — Digital Cafe & Operations System',
      ar: 'نظام كافيه إغريق (Egreeq Cafe) — إدارة المنيو والطلبات',
    },
    subtitle: {
      en: 'Live Web Application · Next.js + Turbopack',
      ar: 'تطبيق ويب حي · Next.js و Turbopack',
    },
    description: {
      en: 'Modern web platform for Egreeq Cafe managing digital menu items, customer ordering flow, and daily cafe operations with a responsive Arabic RTL interface.',
      ar: 'منصة ويب حديثة لإدارة كافيه إغريق، تضم المنيو الرقمي وإدارة الطلبات والعمليات اليومية بواجهة عربية متجاوبة وسريعة.',
    },
    date: 'Dec 2026',
    liveUrl: 'https://egreeq-cafe.vercel.app',
    pptxPath: '/showcase/presentations/egreeq-cafe-deck.pptx',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Cafe System', 'RTL UI'],
    highlights: {
      en: [
        'Clean modern Arabic RTL interface built for fast ordering',
        'Deployed live on Vercel with responsive desktop & mobile views',
      ],
      ar: [
        'واجهة عربية عصرية مصممة لسرعة التصفح والطلب اليومي',
        'منشور حياً على Vercel ومتوافق مع الجوال والتابلت والحاسوب',
      ],
    },
    accent: 'amber',
  },
  {
    slug: 'sawa-gifts',
    mediaType: 'website',
    title: {
      en: 'Sawa Gifts — Luxury Gift Store & Interactive Gift Builder',
      ar: 'سوا للهدايا (Sawa Gifts) — متجر الهدايا وتصميم الباكجات التفاعلي',
    },
    subtitle: {
      en: 'Live E-Commerce Platform · Next.js 16 + Supabase',
      ar: 'منصة تجارة إلكترونية · Next.js 16 و Supabase',
    },
    description: {
      en: 'E-commerce platform for luxury gift boxes in Gaza featuring occasion packages, budget filters, NIS/USD currency switching, and an interactive "Build Your Own Gift Box" studio with real-time box capacity indicators.',
      ar: 'منصة ويب متكاملة لمتجر سوا للهدايا والتغليف الفاخر في غزة، تشمل الباكجات الجاهزة حسب المناسبة، الفلترة بالميزانية وتبديل العملة (شيكل/دولار)، وقسم «اختر هديتك بنفسك» التفاعلي مع مؤشر سعة الصندوق اللحظي.',
    },
    date: 'Dec 2026',
    liveUrl: 'https://sawa-gifts.vercel.app',
    pptxPath: '/showcase/presentations/sawa-gifts-deck.pptx',
    tags: ['Next.js 16', 'Supabase', 'E-Commerce', 'Gift Builder', 'Tailwind CSS'],
    highlights: {
      en: [
        'Interactive Gift Box Builder with real-time capacity & packaging selection',
        'Occasion-based packages with budget filter & NIS / USD currency switcher',
      ],
      ar: [
        'قسم تفاعلي لتصميم صندوق الهدية بنفسك مع مؤشر سعة مرئي لحظي',
        'باكجات حسب المناسبة مع فلترة بالميزانية وتبديل العملة (₪ / $)',
      ],
    },
    accent: 'rose',
  },
  {
    slug: 'human-joints-presentation',
    mediaType: 'slides',
    title: {
      en: 'Classification & Types of Human Joints — 24-Slide Visual Deck & Video Production',
      ar: 'عرض وفيديو تعليمي: تصنيف وأنواع المفاصل في جسم الإنسان (24 شريحة)',
    },
    subtitle: {
      en: 'Interactive Slide Deck · 24 High-Resolution Slides + 1080p Video',
      ar: 'عرض تقديمي تفاعلي · 24 شريحة عالية الدقة وإنتاج فيديو 1080p',
    },
    description: {
      en: 'Complete medical anatomy visual presentation and 1080p animated video production covering fibrous, cartilaginous, and synovial joints, structural/functional classifications, stability vs. mobility, and clinical applications.',
      ar: 'عرض تقديمي طبي بصري متكامل (24 شريحة) وإنتاج فيديو تعليمي بدقة 1080p يشرح تصنيف وأنواع المفاصل في جسم الإنسان (الليفية، الغضروفية، والزلالية)، الميكانيكا الحيوية، والتطبيقات السريرية بأسلوب بصري سينمائي.',
    },
    date: 'Dec 2026',
    coverImage: '/showcase/human-joints/02_intro_title.jpg',
    slides: humanJointsSlides,
    tags: ['PowerPoint', 'Motion Graphics', '1080p Video', 'Medical Design', '24 Slides'],
    highlights: {
      en: [
        '24 custom-designed visual slides with medical diagrams & clean editorial typography',
        'Companion 1080p narrated video rendered from custom HTML/SVG motion scenes',
        'Interactive keyboard-navigable & fullscreen slide viewer built right into this page',
      ],
      ar: [
        '24 شريحة مصممة خصيصاً برسوم تشريحية توضيحية وهوية بصرية طبية راقية',
        'إنتاج فيديو تعليمي مرافق بدقة 1080p بتحريك مشاهد مخصصة',
        'يمكنك تصفح جميع الشرائح الـ 24 مباشرة هنا بالأسهم أو وضع ملء الشاشة',
      ],
    },
    accent: 'violet',
  },
  {
    slug: 'math-grade7-integers',
    mediaType: 'pptx',
    title: {
      en: 'Grade 7 Math Presentation — Adding Integers',
      ar: 'عرض PowerPoint تعليمي: جمع الأعداد الصحيحة — الصف السابع',
    },
    subtitle: {
      en: 'Interactive PowerPoint (.pptx) · View-Only Online Slides',
      ar: 'ملف PowerPoint تفاعلي (.pptx) · عرض مباشر داخل المتصفح',
    },
    description: {
      en: 'Structured Arabic educational PowerPoint presentation for Grade 7 Mathematics covering integer addition rules, number-line visuals, worked examples, and interactive classroom exercises.',
      ar: 'عرض تقديمي تعليمي منسّق باللغة العربية لمادة الرياضيات — الصف السابع الأساسي حول درس جمع الأعداد الصحيحة، مع شرح بصري على خط الأعداد وأمثلة محلولة وتدريبات صفية.',
    },
    date: '2026',
    pptxPath: '/showcase/presentations/grade7-integers.pptx',
    tags: ['PowerPoint', 'Education', 'Arabic RTL', 'Mathematics', 'Grade 7'],
    accent: 'sky',
  },
  {
    slug: 'math-grade8-pythagorean',
    mediaType: 'pptx',
    title: {
      en: 'Grade 8 Math Presentation — Pythagorean Theorem',
      ar: 'عرض PowerPoint تعليمي: نظرية فيثاغورس — الصف الثامن',
    },
    subtitle: {
      en: 'Interactive PowerPoint (.pptx) · View-Only Online Slides',
      ar: 'ملف PowerPoint تفاعلي (.pptx) · عرض مباشر داخل المتصفح',
    },
    description: {
      en: 'Visual Arabic PowerPoint presentation for Grade 8 Mathematics explaining the Pythagorean Theorem, geometric proofs, right-triangle problem solving, and real-world applications.',
      ar: 'عرض تقديمي تعليمي باللغة العربية لمادة الرياضيات — الصف الثامن حول نظرية فيثاغورس، مع التوضيح الهندسي للمثلث قائم الزاوية ومسائل وتطبيقات عملية.',
    },
    date: '2026',
    pptxPath: '/showcase/presentations/grade8-pythagorean.pptx',
    tags: ['PowerPoint', 'Education', 'Arabic RTL', 'Geometry', 'Grade 8'],
    accent: 'amber',
  },
  {
    slug: 'math-grade9-quadratic',
    mediaType: 'pptx',
    title: {
      en: 'Grade 9 Math Presentation — Solving Quadratic Equations by Factoring',
      ar: 'عرض PowerPoint تعليمي: حل المعادلة التربيعية بالتحليل — الصف التاسع',
    },
    subtitle: {
      en: 'Interactive PowerPoint (.pptx) · View-Only Online Slides',
      ar: 'ملف PowerPoint تفاعلي (.pptx) · عرض مباشر داخل المتصفح',
    },
    description: {
      en: 'Arabic PowerPoint deck for Grade 9 Mathematics teaching quadratic equation factoring step by step with visual algebraic breakdowns and practice challenges.',
      ar: 'عرض تقديمي تعليمي باللغة العربية لمادة الرياضيات — الصف التاسع حول حل المعادلة التربيعية بالتحليل، بخطوات جبرية مرتبة وأمثلة وتمارين تفاعلية.',
    },
    date: '2026',
    pptxPath: '/showcase/presentations/grade9-quadratic.pptx',
    tags: ['PowerPoint', 'Education', 'Arabic RTL', 'Algebra', 'Grade 9'],
    accent: 'emerald',
  },
  {
    slug: 'nasaq',
    mediaType: 'website',
    title: {
      en: 'Nasaq (نَسَق) — Multi-Camp Relief & Families Management',
      ar: 'منصة "نَسَق" — إدارة المخيمات والاستجابة الإنسانية',
    },
    subtitle: {
      en: 'Live Humanitarian Platform · Next.js 16 + Supabase PostgreSQL',
      ar: 'منصة إغاثية حية · Next.js 16 و Supabase PostgreSQL',
    },
    description: {
      en: 'Multi-tenant Arabic humanitarian platform managing displaced family records, aid nominations, official rosters, and camp subscriptions with strict database-level isolation.',
      ar: 'منصة ويب عربية متعددة المخيمات لإدارة سجل الأسر النازحة، الترشيحات، الكشوفات الرسمية، وحسابات مديري المخيمات مع عزل كامل لبيانات كل مخيم.',
    },
    date: 'Sep 2026',
    liveUrl: 'https://nasaq.ibrahim-showcase-studio.workers.dev',
    pptxPath: '/showcase/presentations/nasaq-deck.pptx',
    githubUrl: 'https://github.com/ibrahimMeqbe1/Nasaq',
    tags: ['Next.js 16', 'Supabase', 'PostgreSQL', 'Cloudflare', 'Humanitarian'],
    accent: 'sky',
  },
  {
    slug: 'camp-phase2',
    mediaType: 'website',
    title: {
      en: 'Camp Relief Operations Portal — Phase 2',
      ar: 'نظام إدارة المخيم والعمليات الإغاثية — المرحلة الثانية',
    },
    subtitle: {
      en: 'Live Web Application · Vercel Production',
      ar: 'تطبيق ويب حي · منشور على Vercel',
    },
    description: {
      en: 'Second-phase camp management web portal streamlining beneficiary records, relief distributions, and operational reporting.',
      ar: 'المرحلة الثانية من نظام إدارة المخيمات لتنظيم كشوفات المستفيدين، متابعة التوزيعات الإغاثية، وإصدار التقارير التشغيلية.',
    },
    date: 'Dec 2026',
    liveUrl: 'https://camp-phase2.vercel.app',
    pptxPath: '/showcase/presentations/camp-phase2-deck.pptx',
    tags: ['Next.js', 'Relief Ops', 'Data Management', 'RTL Arabic'],
    accent: 'emerald',
  },
  {
    slug: 'wafir-platform',
    mediaType: 'pptx',
    title: {
      en: 'Wafir National Training Platform — Ministry of National Economy',
      ar: 'منصة «وافر» الوطنية للتدريب — وزارة الاقتصاد الوطني',
    },
    subtitle: {
      en: 'Executive PowerPoint Presentation · Vue 3, TypeScript & QA Lead',
      ar: 'عرض PowerPoint تفصيلي · Vue 3 و TypeScript وقيادة QA',
    },
    description: {
      en: 'Detailed project presentation covering the Wafir National Training Platform built for the Palestinian Ministry of National Economy: /reports, /students, /complaints modules, official Print & ExcelJS/Word export engine, 258 Vitest tests (99.2% pass), and Lighthouse 93 accessibility.',
      ar: 'عرض PowerPoint تفصيلي يشرح مشروع منصة «وافر» الوطنية للتدريب لوزارة الاقتصاد الوطني الفلسطيني: تطوير شاشات التقارير والطلبة والشكاوى الرقابية، محرك الطباعة والتصدير الرسمي لـ Excel/Word، تشغيل 258 اختبار Vitest (نجاح 99.2%)، ودرجة وصولية Lighthouse 93.',
    },
    date: 'Oct – Dec 2026',
    pptxPath: '/showcase/presentations/wafir-platform-deck.pptx',
    tags: ['Vue 3', 'TypeScript', 'Pinia', 'Vitest', 'Playwright', 'ExcelJS'],
    highlights: {
      en: [
        'Built for the Palestinian Ministry of National Economy & national trainees',
        '258 automated Vitest tests (99.2% pass) including 37/37 RBAC security checks',
        'Lighthouse 92–93 Accessibility with 0 Console Errors across 6 live E2E journeys',
      ],
      ar: [
        'مطور لوزارة الاقتصاد الوطني الفلسطيني والطلبة والخريجين المستفيدين',
        '258 اختبار Vitest آلي (نجاح 99.2%) شاملة 37/37 لاختبارات الصلاحيات RBAC',
        'درجة وصولية Lighthouse 92–93 وصفر أخطاء Console عبر 6 رحلات E2E حية',
      ],
    },
    accent: 'emerald',
  },
  {
    slug: 'mne-portal',
    mediaType: 'pptx',
    title: {
      en: 'Ministry of National Economy Media Portal (MNE Portal)',
      ar: 'الموقع الإعلامي لوزارة الاقتصاد الوطني الفلسطيني (MNE Portal)',
    },
    subtitle: {
      en: 'Executive PowerPoint Presentation · Next.js SSR & Automated QA',
      ar: 'عرض PowerPoint تفصيلي · Next.js SSR واختبارات Jest الآلية',
    },
    description: {
      en: 'Comprehensive PowerPoint deck documenting 42% frontend commit contribution (146/348), live REST API integration, bilingual RTL/LTR foundation, Fuse.js service search, SSR Hydration fixes, and 81 automated Jest unit tests (100% pass).',
      ar: 'عرض PowerPoint تفصيلي يوثّق المساهمة الأولى في الواجهة الأمامية بنسبة 42% (146/348 كوميت)، ربط الـ APIs الحية، دعم RTL/LTR، بحث Fuse.js المتقدم، إصلاح Hydration #418، وبناء 81 اختبار Jest آلي بنسبة نجاح 100%.',
    },
    date: 'Jul – Sep 2026',
    pptxPath: '/showcase/presentations/mne-portal-deck.pptx',
    githubUrl: 'https://github.com/ibrahimMeqbe1',
    tags: ['Next.js SSR', 'React', 'TypeScript', 'Fuse.js', 'Jest', 'RTL/LTR'],
    highlights: {
      en: [
        '42.0% of all frontend commits (146/348) across 387 files & 58 GitHub PRs',
        '81 automated Jest & React Testing Library tests (100% pass)',
        'Bilingual Arabic/English portal with Core Web Vitals optimization',
      ],
      ar: [
        'أعلى مساهمة فردية بنسبة 42.0% (146/348 كوميت) عبر 387 ملفاً و 58 طلب سحب PR',
        '81 اختبار وحدة آلي بـ Jest و React Testing Library بنسبة نجاح 100%',
        'بوابة رسمية ثنائية اللغة مع تحسين مؤشرات الأداء Core Web Vitals',
      ],
    },
    accent: 'violet',
  },
  {
    slug: 'the-picturemaker',
    mediaType: 'website',
    title: {
      en: 'The PictureMaker — Browser Visual Studio',
      ar: 'The PictureMaker — أداة تصميم وتجهيز الصور',
    },
    subtitle: {
      en: 'Live Web Tool · TypeScript + Vercel',
      ar: 'أداة ويب حية · TypeScript و Vercel',
    },
    description: {
      en: 'Fast browser-based TypeScript visual studio for creating and exporting polished image compositions directly online.',
      ar: 'أداة ويب سريعة مبنية بـ TypeScript لتصميم وتنسيق الصور والمحتوى البصري وتصديره مباشرة من المتصفح.',
    },
    date: 'Jul 2026',
    liveUrl: 'https://the-picturemaker.vercel.app',
    githubUrl: 'https://github.com/ibrahimMeqbe1/The-picturemaker.-',
    tags: ['TypeScript', 'Visual Tool', 'Web App', 'Vercel'],
    accent: 'violet',
  },
  {
    slug: 'hr-dashboard',
    mediaType: 'website',
    title: {
      en: 'HR Analytics & Workforce Dashboard',
      ar: 'لوحة تحكم وتحليلات الموارد البشرية (HR)',
    },
    subtitle: {
      en: 'Live Interactive Dashboard · React + Vercel',
      ar: 'لوحة تحكم تفاعلية حية · React و Vercel',
    },
    description: {
      en: 'Interactive Human Resources dashboard visualizing employee metrics, active talent statistics, and workforce analytics.',
      ar: 'لوحة تحكم تفاعلية لإدارة الموارد البشرية واستعراض إحصائيات الموظفين ومؤشرات الأداء الإداري بشكل فوري.',
    },
    date: 'Jul 2026',
    liveUrl: 'https://hr-dashboard-ochre.vercel.app',
    githubUrl: 'https://github.com/ibrahimMeqbe1/hr-dashboard',
    tags: ['React', 'HR Analytics', 'Dashboard', 'Tailwind CSS'],
    accent: 'sky',
  },
];

export function getShowcaseItem(slug: string): ShowcaseItem | undefined {
  return showcaseItems.find((item) => item.slug === slug);
}

export function getShowcaseShareUrl(slug: string): string {
  return `${SITE_ORIGIN}/showcase/${slug}`;
}
