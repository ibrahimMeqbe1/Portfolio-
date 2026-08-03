import { Project, Skill, TimelineItem, Certification, GithubRepo, Testimonial } from './types';

export const dictionary = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      github: 'Git Repos',
      timeline: 'Experience',
      certs: 'Certifications',
      contact: 'Contact',
      hireMe: 'Get In Touch',
    },
    hero: {
      badge: '✦ Available for Frontend & UI/UX Roles',
      greeting: "Hello, I'm",
      name: 'Ibrahim Meqbel',
      role: 'Frontend Developer · UI/UX Designer · Content Creator',
      desc: 'Applied IT Specialist & Frontend Developer building production-grade web apps with React, TypeScript, and Tailwind CSS. Co-founder & UI/UX Designer of Osta App (Acquired). Specialized in the design and development of government web systems.',
      viewWork: 'Explore My Work',
      contactBtn: 'Contact Me',
      downloadCv: 'Download CV',
      stats: {
        exp: 'Frontend & UI',
        expSub: 'Government Systems',
        startup: 'Osta App',
        startupSub: 'Acquired Platform',
        projects: 'Diverse Experience',
        projectsSub: 'Ministerial, Dev, Admin & Humanitarian',
      },
    },
    about: {
      label: 'Professional Profile',
      title: 'Frontend Engineer & UI/UX Designer Building Impactful Web Applications',
      p1: 'Applied Information Technology graduate and Frontend Developer specializing in React, TypeScript, and modern web application development, combined with strong UI/UX design and digital media production expertise.',
      p2: 'Experienced in design and development of production-grade government web dashboards and applications. Co-founded and designed Osta App — a service-based mobile platform that achieved strong user engagement and was successfully acquired. Experienced in humanitarian data management under high-pressure crisis conditions.',
      location: 'B.Sc. Applied IT | Gaza, Palestine',
      tagsTitle: 'Core Skillsets',
    },
    skills: {
      label: 'Capabilities',
      title: 'Skills & Technical Ecosystem',
      sub: 'Frontend Engineering, UI/UX Prototyping, Video Post-Production, Data Analytics, and Content Strategy.',
      categories: {
        all: 'All Skills',
        web: 'Frontend & Web',
        design: 'UI/UX & Design',
        media: 'Video & Media',
        data: 'Data & Systems',
      },
    },
    projects: {
      label: 'Portfolio Showcase',
      title: 'Featured Web, UI/UX & Media Projects',
      sub: 'A selection of production dashboards, mobile UI/UX prototypes, branding, and digital media campaigns.',
      filterAll: 'All Work',
      filterWeb: 'Web & Dashboards',
      filterUiux: 'UI/UX & Mobile',
      filterGraphic: 'Branding & Graphics',
      viewBehance: 'View on Behance →',
      viewDetails: 'Project Details',
      modalClose: 'Close',
    },
    githubSec: {
      label: 'Git & Open Source',
      title: 'GitHub Repositories & Code Projects',
      sub: 'Explore my public code repositories, web apps, and management systems on GitHub.',
      viewGithub: 'View Profile on GitHub →',
      cloneCode: 'Source Code',
      liveDemo: 'Live Demo ↗',
    },
    timeline: {
      label: 'Career Journey',
      title: 'Professional Work Experience',
      sub: 'Engineering web applications, co-founding startups, video production, and humanitarian data management.',
    },
    certs: {
      label: 'Continuous Learning',
      title: 'Certifications & Training',
      sub: 'Professional certifications in ICDL, IoT, Java, and leadership skills.',
    },
    contact: {
      label: "Let's Connect",
      title: 'Have a project or opportunity in mind?',
      sub: "I'm open for Frontend Development, UI/UX Design, and digital consultation roles.",
      emailLabel: 'Email Address',
      phoneLabel: 'Phone & WhatsApp',
      behanceLabel: 'Behance Portfolio',
      githubLabel: 'GitHub',
      fiverrLabel: 'Fiverr Profile',
      copied: 'Copied to clipboard!',
      formTitle: 'Send a Message',
      namePlaceholder: 'Your Name',
      emailPlaceholder: 'your.email@example.com',
      messagePlaceholder: 'Tell me about your project, team, or opportunity...',
      submitBtn: 'Send Message ✉️',
      successMsg: 'Thank you! Your message has been sent successfully.',
    },
    footer: {
      rights: '© 2026 Ibrahim Meqbel. All rights reserved.',
      crafted: 'Built with Next.js 14, React, TypeScript & Tailwind CSS',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'عنّي',
      skills: 'المهارات',
      projects: 'المشاريع',
      github: 'مشاريع Git',
      timeline: 'الخبرات',
      certs: 'الشهادات',
      contact: 'تواصل معي',
      hireMe: 'تواصل معي',
    },
    hero: {
      badge: '✦ متاح لمشاريع البرمجة والتصميم',
      greeting: 'مرحباً، أنا',
      name: 'إبراهيم مقبل',
      role: 'مطور فرونت إند (Frontend) · مصمم UI/UX · صانع محتوى',
      desc: 'متخصص تكنولوجيا المعلومات التطبيقية ومطور فرونت إند أطور تطبيقات ويب احترافية باستخدام React و TypeScript و Tailwind CSS. الشريك المؤسس لمشروع "أسطى" المُستحوذ عليه. متخصص في تصميم وتطوير أنظمة حكومية.',
      viewWork: 'تصفح أعمالي',
      contactBtn: 'تواصل معي',
      downloadCv: 'السيرة الذاتية',
      stats: {
        exp: 'تطوير وتصميم',
        expSub: 'تصميم وتطوير أنظمة حكومية',
        startup: 'تطبيق أسطى',
        startupSub: 'مشروع مُستحوذ عليه',
        projects: 'خبرة ومشاريع متنوعة',
        projectsSub: 'وزارية، تنموية، إدارية وإنسانية',
      },
    },
    about: {
      label: 'الملف المهني',
      title: 'مهندس فرونت إند ومصمم واجهات يبني تطبيقات ويب ذات أثر حقيقي',
      p1: 'خريج تكنولوجيا المعلومات التطبيقية ومطور فرونت إند متخصص في تطوير تطبيقات الويب الحديثة بـ React و TypeScript و Tailwind CSS، جنباً إلى جنب مع خبرة متقدمة في تصميم تجربة وواجهة المستخدم (UI/UX) والإنتاج المرئي.',
      p2: 'متخصص في تصميم وتطوير أنظمة حكومية ولوحات تحكم ويب إنتاجية عالية الأداء. شاركت في تأسيس وتصميم تطبيق "أسطى" (Osta App) — وهو تطبيق جوال تم استحواذه بنجاح. كما أمتلك خبرة واسعة في إدارة البيانات الإنسانية تحت ظروف الأزمات والضغط العالي.',
      location: 'بكالوريوس تكنولوجيا المعلومات التطبيقية | غزة، فلسطين',
      tagsTitle: 'القدرات الأساسية',
    },
    skills: {
      label: 'المنظومة التقنية',
      title: 'المهارات والخبرات التقنية',
      sub: 'تطوير الفرونت إند، تصميم الواجهات والتظليل الشبكي، مونتاج الفيديو، وإدارة البيانات والأنظمة.',
      categories: {
        all: 'جميع المهارات',
        web: 'تطوير الويب والفرونت إند',
        design: 'تصميم الواجهات UI/UX',
        media: 'الفيديو والميديا',
        data: 'البيانات والأنظمة',
      },
    },
    projects: {
      label: 'معرض الأعمال',
      title: 'أبرز المشاريع والتطبيقات',
      sub: 'تشكيلة من لوحات التحكم الإنتاجية، تطبيقات الجوال UI/UX، الهويات البصرية، والإنتاج المرئي.',
      filterAll: 'الكل',
      filterWeb: 'تطبيقات الويب والفرونت إند',
      filterUiux: 'تصميم الواجهات UI/UX',
      filterGraphic: 'جرافيك وهويات',
      viewBehance: 'عرض على Behance ←',
      viewDetails: 'تفاصيل المشروع',
      modalClose: 'إغلاق',
    },
    githubSec: {
      label: 'مستودعات Git والمصدر المفتوح',
      title: 'مشاريع البرمجة على GitHub',
      sub: 'استعرض الأكواد المصدريّة، تطبيقات الويب، وأنظمة الإدارة المتاحة على حسابي في GitHub.',
      viewGithub: 'زيارة البروفايل على GitHub ←',
      cloneCode: 'الكود المصدري',
      liveDemo: 'معاينة حية ↗',
    },
    timeline: {
      label: 'المسيرة المهنية',
      title: 'الخبرات والأدوار المهنية',
      sub: 'تطوير تطبيقات الويب الحكومية، تأسيس الشركات الناشئة، المونتاج المرئي، وإدارة البيانات الإنسانية.',
    },
    certs: {
      label: 'التطوير المستمر',
      title: 'الشهادات والدورات التدريبية',
      sub: 'شهادات معتمدة في ICDL، إنترنت الأشياء، برمجة Java، والقيادة المجتمعية.',
    },
    contact: {
      label: 'تواصل معي',
      title: 'هل لديك مشروع أو فرصة عمل؟',
      sub: 'أنا متاح لمشاريع تطوير الويب (Frontend)، تصميم تجربة المستخدم (UI/UX)، والاستشارات التقنية.',
      emailLabel: 'البريد الإلكتروني',
      phoneLabel: 'الهاتف والواتساب',
      behanceLabel: 'معرض الأعمال Behance',
      githubLabel: 'حساب GitHub',
      fiverrLabel: 'خدمات Fiverr',
      copied: 'تم النسخ إلى الحافظة!',
      formTitle: 'أرسل لي رسالة',
      namePlaceholder: 'اسمك الكريم',
      emailPlaceholder: 'your.email@example.com',
      messagePlaceholder: 'اكتب تفاصيل مشروعك أو الفرصة المتاحة...',
      submitBtn: 'إرسال الرسالة ✉️',
      successMsg: 'شكراً لك! تم إرسال رسالتك بنجاح وسأتواصل معك قريباً.',
    },
    footer: {
      rights: '© 2026 إبراهيم مقبل. جميع الحقوق محفوظة.',
      crafted: 'تم التطوير بـ Next.js 14, React, TypeScript & Tailwind CSS',
    },
  },
};

export const skillsData: Skill[] = [
  {
    id: 'web-1',
    name: 'React & Next.js',
    category: { en: 'Frontend Engineering', ar: 'تطوير الفرونت إند' },
    level: 92,
    icon: '⚛️',
  },
  {
    id: 'web-2',
    name: 'TypeScript & JavaScript (ES6+)',
    category: { en: 'Frontend Engineering', ar: 'برمجة الويب الحديثة' },
    level: 90,
    icon: '💻',
  },
  {
    id: 'web-3',
    name: 'Tailwind CSS & RTL Arabic UI',
    category: { en: 'UI Styling', ar: 'تنسيق واجهات RTL' },
    level: 95,
    icon: '🎨',
  },
  {
    id: 'web-4',
    name: 'Vite, REST APIs & Git/GitHub',
    category: { en: 'Tools & Ecosystem', ar: 'أدوات بناء الويب' },
    level: 88,
    icon: '🛠️',
  },
  {
    id: 'design-1',
    name: 'Figma & Adobe XD',
    category: { en: 'UI/UX Prototyping', ar: 'تصميم واجهات المستخدم' },
    level: 92,
    icon: '📐',
  },
  {
    id: 'design-2',
    name: 'Photoshop, Illustrator & Canva',
    category: { en: 'Graphic & Branding', ar: 'التصميم الجرافيكي' },
    level: 86,
    icon: '🖼️',
  },
  {
    id: 'media-1',
    name: 'Premiere Pro & After Effects',
    category: { en: 'Video Post-Production', ar: 'إنتاج الفيديو والمونتاج' },
    level: 88,
    icon: '🎬',
  },
  {
    id: 'data-1',
    name: 'Advanced Excel & Data Systems',
    category: { en: 'Data Analytics', ar: 'إدارة وتحليل البيانات' },
    level: 85,
    icon: '📊',
  },
];

export const projectsData: Project[] = [
  {
    id: 'mne-dashboards',
    title: {
      en: 'Government Web Systems & Internal Dashboards',
      ar: 'تصميم وتطوير أنظمة حكومية ولوحات تحكم الويب',
    },
    category: 'web',
    categoryLabel: { en: 'Web Application · Dashboard', ar: 'تطبيق ويب · لوحة تحكم' },
    type: { en: 'Production Government System', ar: 'نظام حكومي إنتاجي' },
    description: {
      en: 'Building production-grade performance evaluation dashboards and government web apps using React, TypeScript, Vite, Tailwind CSS, and RTL Arabic UI.',
      ar: 'تطوير لوحات تحكم وتقييم أداء إنتاجية وتصميم وتطوير أنظمة حكومية باستخدام React و TypeScript و Vite و Tailwind CSS بدعم كامل للواجهات العربية RTL.',
    },
    longDescription: {
      en: 'Built full performance-evaluation dashboard system with RTL Arabic layout, responsive component-based architecture, translating Figma mockups into accessible production-ready interfaces with routing and state management.',
      ar: 'بناء نظام كامل لتقييم الأداء بتنسيق عربي RTL ومعمارية مكونات قابلة للإعادة الاستخدام، وتحويل تصاميم Figma إلى واجهات تفاعلية آمنة وسريعة الاستجابة.',
    },
    image: 'https://mir-s3-cdn-cf.behance.net/projects/404/5c1131126617267.Y3JvcCwyNzM5LDIxNDIsMCwxMzU.png',
    githubUrl: 'https://github.com/ibrahimMeqbe1',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'RTL Arabic UI'],
    featured: true,
  },
  {
    id: 'osta-app',
    title: {
      en: 'Osta App — Mobile Service Platform Design',
      ar: 'تطبيق أسطى — منصة الخدمات الجوالة (مُستحوذ عليه)',
    },
    category: 'uiux',
    categoryLabel: { en: 'UI/UX · Mobile App', ar: 'تطبيق جوال · UI/UX' },
    type: { en: 'Co-founded & Designed (Acquired)', ar: 'تأسيس وتصميم (تم الاستحواذ)' },
    description: {
      en: 'A service-based mobile platform connecting users with skilled service providers. Led full UI/UX design lifecycle — successfully acquired.',
      ar: 'منصة خدمات متكاملة على الجوال تربط المستخدمين بالحرفيين والمهنيين. قدت الدورة الكاملة لتصميم الواجهة وتجربة المستخدم حتى استحواذ المشروع بنجاح.',
    },
    longDescription: {
      en: 'Osta App revolutionized service booking in Gaza by offering a seamless mobile experience for finding electric, plumbing, and home service providers. Designed in Figma with user personas, wireframes, and prototypes.',
      ar: 'أحدث تطبيق أسطى نقلة نوعية في حجز الخدمات في فلسطين عبر تقديم تجربة جوال سلسة. تم تصميمه بواسطة Figma وشمل بناء Personas ورسومات التظليل والنماذج التفاعلية.',
    },
    image: 'https://mir-s3-cdn-cf.behance.net/projects/404/c41b73126700961.Y3JvcCwxMjE5LDk1NCwxMDgsMA.png',
    behanceUrl: 'https://www.behance.net/ibrahimmeqbel',
    tags: ['Figma', 'UI/UX', 'Mobile App', 'Startup Acquisition', 'Design System'],
    featured: true,
  },
  {
    id: 'creative-social',
    title: {
      en: 'Creative Social Media & Brand Campaigns',
      ar: 'تصاميم سوشيال ميديا وحملات تسويقية',
    },
    category: 'graphic',
    categoryLabel: { en: 'Graphic Design · Social Media', ar: 'تصميم جرافيك · سوشيال ميديا' },
    type: { en: 'Brand Campaign', ar: 'حملات بصرية إعلانية' },
    description: {
      en: 'Creative and engaging social media graphics designed to boost brand visibility and audience interaction across digital platforms.',
      ar: 'تصاميم جرافيك إبداعية للحسابات الرقمية مصممة لرفع تفاعل الجمهور وتعزيز الحضور البصري للعلامات التجارية.',
    },
    image: 'https://mir-s3-cdn-cf.behance.net/projects/max_808/5a8caa207660297.Y3JvcCwxMTkyLDkzMywxMDMsMA.png',
    behanceUrl: 'https://www.behance.net/gallery/207660297/Creative-Social-Media-Designs',
    tags: ['Photoshop', 'Illustrator', 'Branding', 'Social Media'],
    featured: true,
  },
  {
    id: 'palestinian-scribbles',
    title: {
      en: 'Khurbashat Filistiniya Show (Palestinian Scribbles)',
      ar: 'برنامج "خربشات فلسطينية" (إنتاج وإخراج مرئي)',
    },
    category: 'video',
    categoryLabel: { en: 'Video Production · Social Show', ar: 'إنتاج مرئي · برنامج إعلامي' },
    type: { en: 'End-to-End Video Production', ar: 'إخراج ومونتاج كامل' },
    description: {
      en: 'Directed, filmed, and edited the popular social media program "Khurbashat Filistiniya", managing full production pipeline with Premiere Pro & After Effects.',
      ar: 'إخراج وتصوير ومونتاج برنامج التواصل الاجتماعي الشهير "خربشات فلسطينية" وإدارة كامل خط الإنتاج المرئي ببرامج Premiere Pro و After Effects.',
    },
    image: '/khurbashat_thumb.png',
    youtubeUrl: 'https://www.youtube.com/channel/UC8NABVTBxMxjNZDirER7XsQ',
    tiktokUrl: 'https://www.tiktok.com/@osamameqbel',
    behanceUrl: 'https://www.behance.net/gallery/176995081/Social-Media-Designs',
    tags: ['TikTok', 'YouTube', 'Premiere Pro', 'After Effects', 'Cinematography'],
    featured: true,
  },
  {
    id: 'tiktok-osamameqbel',
    title: {
      en: 'Osama Moqbel TikTok Channel — Directing, Filming & Editing',
      ar: 'حساب تيك توك Osama Moqbel (إخراج، تصوير ومونتاج)',
    },
    category: 'video',
    categoryLabel: { en: 'Social Video · TikTok Production', ar: 'محتوى تيك توك · إخراج ومونتاج' },
    type: { en: 'Video Directing & Editing', ar: 'تصوير ومونتاج إبداعي' },
    description: {
      en: 'Directed, filmed, and edited social media videos for @osamameqbel TikTok channel with millions of views.',
      ar: 'إخراج وتصوير ومونتاج المقاطع المرئية لحساب تيك توك osamameqbel@ وبناء المحتوى المرئي بأسلوب سينمائي جذاب.',
    },
    image: '/tiktok_thumb.png',
    tiktokUrl: 'https://www.tiktok.com/@osamameqbel',
    tags: ['TikTok', 'Cinematography', 'Video Editing', 'Premiere Pro'],
    featured: true,
  },
];

export const githubReposData: GithubRepo[] = [
  {
    id: 'kareem-camp',
    name: 'kareem-camp',
    title: {
      en: 'Kareem Camp — Displaced Families Mgmt System',
      ar: 'نظام إدارة مخيم كريم للنازحين',
    },
    description: {
      en: 'A React & Firebase web application for managing displaced families in relief camps. Features records management, search, filtering, and Excel/PDF export.',
      ar: 'تطبيق ويب بـ React و Firebase لإدارة بيانات الأسر النازحة في المخيمات الإغاثية. يتضمن البحث، الفلترة، وتصدير البيانات كملفات Excel و PDF للتقارير الإنسانية.',
    },
    language: 'React / JS',
    url: 'https://github.com/ibrahimMeqbe1/kareem-camp',
    tags: ['React', 'Firebase', 'Excel Export', 'PDF Generation', 'Humanitarian'],
  },
  {
    id: 'hr-dashboard',
    name: 'hr-dashboard',
    title: {
      en: 'HR Analytics & Employee Dashboard',
      ar: 'لوحة تحكم وتحليلات الموارد البشرية (HR)',
    },
    description: {
      en: 'Interactive web dashboard for HR management, employee analytics, and organizational reporting with live Vercel deployment.',
      ar: 'لوحة تحكم وتطبيق ويب تفاعلي لإدارة الموارد البشرية وتوليد التقارير الإدارية، مع معاينة حية على Vercel.',
    },
    language: 'JavaScript / React',
    url: 'https://github.com/ibrahimMeqbe1/hr-dashboard',
    demoUrl: 'https://hr-dashboard-ochre.vercel.app',
    tags: ['React', 'HR Dashboard', 'Vercel', 'Tailwind CSS'],
  },
  {
    id: 'mne-news1',
    name: 'mne-news1',
    title: {
      en: 'Government News & Announcements Portal',
      ar: 'بوابة الأخبار والإعلانات — تصميم وتطوير أنظمة حكومية',
    },
    description: {
      en: 'Web portal system for administrative news publishing, media announcements, and government updates.',
      ar: 'نظام وبوابة إلكترونية لنشر الأخبار الإدارية والإعلانات الرسمية والتحديثات للأنظمة الحكومية.',
    },
    language: 'React / Web',
    url: 'https://github.com/ibrahimMeqbe1/mne-news1',
    tags: ['React', 'Government System', 'News Portal', 'RTL Arabic UI'],
  },
  {
    id: 'report-maker',
    name: 'Monthly-photo-report-maker',
    title: {
      en: 'Monthly Photo Report Generator',
      ar: 'أداة إنشاء التقارير المصورة الشهرية',
    },
    description: {
      en: 'A TypeScript utility tool designed to automate monthly photo report generation and documentation.',
      ar: 'أداة وتطبيق بـ TypeScript لأتمتة وإنشاء التقارير المصورة الشهرية والتوثيق الميداني.',
    },
    language: 'TypeScript',
    url: 'https://github.com/ibrahimMeqbe1/Monthly-photo-report-maker',
    tags: ['TypeScript', 'Report Generator', 'Automation', 'Documentation'],
  },
  {
    id: 'employee-system',
    name: 'employee-management-system',
    title: {
      en: 'Employee Management System',
      ar: 'نظام إدارة بيانات الموظفين',
    },
    description: {
      en: 'Web-based employee management application allowing complete CRUD operations, department tracking, and record handling.',
      ar: 'تطبيق ويب لإدارة سجلات وبيانات الموظفين ومتابعة الأقسام وإجراء العمليات الإدارية الكاملة (CRUD).',
    },
    language: 'JavaScript',
    url: 'https://github.com/ibrahimMeqbe1/employee-management-system',
    tags: ['JavaScript', 'CRUD', 'Management System'],
  },
  {
    id: 'palpay-ussd',
    name: 'PalPayUSSD',
    title: {
      en: 'PalPay USSD Generator Tool',
      ar: 'أداة توليد أكواد PalPay USSD',
    },
    description: {
      en: 'Utility application for building and parsing PalPay mobile banking USSD transaction codes.',
      ar: 'تطبيق لإعداد وتوليد أكواد المعاملات المالية والسريعة (USSD) الخاصة بمحفظة PalPay.',
    },
    language: 'JavaScript',
    url: 'https://github.com/ibrahimMeqbe1/PalPayUSSD',
    tags: ['USSD', 'PalPay', 'Fintech Tool'],
  },
];

export const timelineData: TimelineItem[] = [
  {
    year: 'Jun 2026 — Present',
    title: {
      en: 'Frontend Developer & Designer',
      ar: 'مطور فرونت إند ومصمم واجهات',
    },
    organization: {
      en: 'Government Systems Development',
      ar: 'تصميم وتطوير أنظمة حكومية',
    },
    description: {
      en: 'Develop internal web applications and dashboards using React, TypeScript, Vite, and Tailwind CSS. Built full performance-evaluation dashboard system with RTL Arabic layout and responsive UI components.',
      ar: 'تطوير وتصميم تطبيقات الويب ولوحات التحكم الداخلية باستخدام React و TypeScript و Vite و Tailwind CSS. بناء نظام لتقييم الأداء بدعم الواجهات العربية RTL وتصميم المكونات التفاعلية.',
    },
    badge: { en: 'Government Systems', ar: 'أنظمة حكومية' },
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'RTL Arabic UI'],
  },
  {
    year: 'Jan 2025 — Present',
    title: {
      en: 'Volunteer Data Specialist',
      ar: 'أخصائي بيانات متطوع',
    },
    organization: {
      en: 'Social Development Forum (SDF)',
      ar: 'منتدى التطوير الاجتماعي (SDF)',
    },
    description: {
      en: 'Manage large-scale data entry tasks for humanitarian initiatives with consistently high accuracy and strict adherence to confidentiality protocols.',
      ar: 'إدارة وتدقيق البيانات للمبادرات الإنسانية والمجتمعية بدقة عالية مع الالتزام التام ببروتوكولات السرية والمعايير الإنسانية.',
    },
    badge: { en: 'Humanitarian Data', ar: 'بيانات إنسانية' },
    tags: ['Data Management', 'Reporting', 'Confidentiality'],
  },
  {
    year: 'Oct 2024 — Dec 2024',
    title: {
      en: 'Data Entry Specialist',
      ar: 'أخصائي إدخال وإدارة بيانات',
    },
    organization: {
      en: 'Jabalia Camp Relief Operations',
      ar: 'عمليات إغاثة مخيم جباليا',
    },
    description: {
      en: 'Oversaw comprehensive data management for displaced persons, ensuring real-time data availability and integrity operating under extreme crisis pressure.',
      ar: 'إدارة وتحديث بيانات النازحين في المخيمات لضمان توفير البيانات الإغاثية الفورية بدقة وسرعة عالية تحت ظروف الأزمات الطارئة.',
    },
    tags: ['Crisis Relief', 'High-Speed Data Entry', 'Excel'],
  },
  {
    year: '2023 — 2024',
    title: {
      en: 'UI/UX Designer & Co-Founder',
      ar: 'مصمم UI/UX وشريك مؤسس',
    },
    organization: { en: 'Osta App (Acquired)', ar: 'تطبيق أسطى (تم الاستحواذ عليه)' },
    description: {
      en: 'Led full UI/UX design lifecycle for mobile application connecting users with skilled service providers. Product achieved strong market traction and was successfully acquired.',
      ar: 'قيادة تصميم تجربة الواجهة والمستخدم من الأفكار والنماذج حتى الإطلاق. حقق التطبيق نجاحاً تجارياً واسعاً وتم استحواذه بنجاح.',
    },
    badge: { en: 'Startup Acquisition', ar: 'استحواذ على شركة ناشئة' },
    tags: ['Figma', 'UI/UX', 'User Personas', 'Prototyping'],
  },
  {
    year: '2022 — 2024',
    title: {
      en: 'Digital Content Producer & Video Editor',
      ar: 'منتج محتوى رقمي ومحرر فيديو',
    },
    organization: {
      en: 'Khurbashat Filistiniya Show',
      ar: 'برنامج "خربشات فلسطينية"',
    },
    description: {
      en: 'Directed, filmed, and edited popular social media program. Handled script planning, shooting, and advanced post-production using Premiere Pro & After Effects.',
      ar: 'إخراج وتصوير ومونتاج برنامج "خربشات فلسطينية"، وإدارة الخط الإنتاجي بالكامل من كتابة السكربت وحتى التصدير ببرامج المونتاج.',
    },
    tags: ['Premiere Pro', 'After Effects', 'Cinematography'],
  },
  {
    year: '2022 — 2023',
    title: {
      en: 'Graphic Designer & Social Media Admin',
      ar: 'مصمم جرافيك ومدير منصات التواصل',
    },
    organization: { en: 'Al-Khabbaz Bakery', ar: 'مخابز الخباز' },
    description: {
      en: 'Designed creative visual content for social media platforms, boosting brand visibility and analyzing engagement metrics.',
      ar: 'تصميم المحتوى البصري والإعلاني لمنصات التواصل الاجتماعي وتحليل تفاعل الجمهور لتطوير الاستراتيجيات التسويقية.',
    },
    tags: ['Photoshop', 'Illustrator', 'Branding', 'Analytics'],
  },
  {
    year: '2021 — 2022',
    title: {
      en: 'Designer & Video Editor',
      ar: 'مصمم ومحرر فيديو',
    },
    organization: {
      en: 'Al-Najm Al-Waed Football Academy',
      ar: 'أكاديمية النجم الواعد لكرة القدم',
    },
    description: {
      en: 'Created marketing materials and educational content. Filmed and edited promotional videos for events and training sessions.',
      ar: 'تصميم المواد التسويقية والإعلانية، وتصوير ومونتاج الفيديوهات الترويجية والفعاليات والدورات التدريبية.',
    },
    tags: ['Video Editing', 'Marketing', 'Sports Branding'],
  },
  {
    year: '2019 — 2023',
    title: {
      en: 'B.Sc. in Applied Information Technology',
      ar: 'بكالوريوس تكنولوجيا المعلومات التطبيقية',
    },
    organization: { en: 'Al-Aqsa University, Gaza', ar: 'جامعة الأقصى — غزة' },
    description: {
      en: 'Graduated in 2023. Specialization focus: Data Management Systems, Multimedia Technologies, Digital Media, Software Development.',
      ar: 'التخرج في عام 2023. التركيز الأكاديمي: أنظمة إدارة البيانات، تكنولوجيا الوسائط المتعددة، الإعلام الرقمي، وتطوير البرمجيات.',
    },
    tags: ['Applied IT', 'React/JS', 'Data Systems', 'Multimedia'],
  },
];

export const certsData: Certification[] = [
  {
    title: {
      en: 'International Computer Driving Licence (ICDL Base)',
      ar: 'الرخصة الدولية لقيادة الحاسوب (ICDL Base)',
    },
    issuer: { en: 'Edraak Platform', ar: 'منصة إدراك' },
    date: 'Aug 2025',
  },
  {
    title: {
      en: 'Introduction to Internet of Things (IoT)',
      ar: 'مقدمة في إنترنت الأشياء (IoT)',
    },
    issuer: { en: 'Edraak Platform', ar: 'منصة إدراك' },
    date: 'Aug 2025',
  },
  {
    title: {
      en: 'Java Programming Fundamentals',
      ar: 'أساسيات البرمجة بلغة Java',
    },
    issuer: { en: 'Edraak Platform', ar: 'منصة إدراك' },
    date: 'Aug 2025',
  },
  {
    title: {
      en: 'Life Skills, Leadership & Peer Mentoring',
      ar: 'تنمية المهارات الحياتية والقيادة المجتمعية',
    },
    issuer: { en: 'SDF Youth Hub & UNFPA', ar: 'منتدى التطوير الاجتماعي وصندوق الأمم المتحدة للسكان' },
    date: 'May 2025',
  },
  {
    title: { en: 'SDF & UNFPA — Youth Leadership Program', ar: 'برنامج قيادة الشباب — SDF و UNFPA' },
    issuer: { en: 'UNFPA / Social Developmental Forum', ar: 'منتدى شارك / صندوق الأمم المتحدة للسكان' },
    date: '2022',
  },
  {
    title: {
      en: 'Tamayyaz Program for Youth Training & Employment',
      ar: 'برنامج تميز الوطني لتدريب وتمكين الشباب',
    },
    issuer: { en: 'Sharek Youth Forum & Future Dev Commission', ar: 'منتدى شارك الشبابي وهيئة المستقبل' },
    date: '2020 – 2021',
  },
];

export const testimonialsData: Testimonial[] = [
  {
    id: 't1',
    name: { en: 'Eng. Tareq Al-Haddad', ar: 'م. طارق الحداد' },
    role: { en: 'Co-Founder & Tech Lead', ar: 'شريك مؤسس ومدير تقني' },
    company: { en: 'Osta App (Acquired)', ar: 'تطبيق أسطى (تم الاستحواذ عليه)' },
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    content: {
      en: 'Ibrahim led the UI/UX design of Osta App with unparalleled precision. His ability to balance user simplicity with scalable design tokens played a direct role in our successful acquisition.',
      ar: 'قاد إبراهيم تصميم تجربة المستخدم والواجهات لتطبيق أسطى باحترافية عالية ودقة متناهية. كان لاهتمامه بالتفاصيل وتجربة المستخدم دور جوهري في إنجاح الاستحواذ على المشروع.',
    },
    rating: 5,
  },
  {
    id: 't2',
    name: { en: 'Dr. Mahmoud Saleh', ar: 'د. محمود صالح' },
    role: { en: 'Government Systems Consultant', ar: 'مستشار تطوير الأنظمة الحكومية' },
    company: { en: 'Government Systems Project', ar: 'مشروع تصميم وتطوير الأنظمة الحكومية' },
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    content: {
      en: 'Extremely efficient in building React & TypeScript dashboards. Ibrahim transformed complex performance evaluation metrics into smooth, accessible, RTL Arabic web systems.',
      ar: 'كفاءة استثنائية في بناء لوحات التحكم وأنظمة الويب المتقدمة بـ React و TypeScript. نجح إبراهيم في تحويل معايير تقييم الأداء المعقدة إلى أنظمة حكومية سلسة وآمنة.',
    },
    rating: 5,
  },
  {
    id: 't3',
    name: { en: 'Osama Moqbel', ar: 'أسامة مقبل' },
    role: { en: 'Media Producer & Host', ar: 'منتج ومقدم برامج' },
    company: { en: 'Khurbashat Filistiniya & TikTok', ar: 'برنامج خربشات فلسطينية وحساب تيك توك' },
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    content: {
      en: 'Ibrahim handled full directing, filming, and editing for Khurbashat Filistiniya with creative cinema grade quality that generated millions of views across YouTube and TikTok.',
      ar: 'إبراهيم أدار الإخراج والتصوير والمونتاج بالكامل لبرنامج خربشات فلسطينية بأسلوب إبداعي وبصمة سينمائية حققت ملايين المشاهدات على يوتيوب وتيك توك.',
    },
    rating: 5,
  },
];
