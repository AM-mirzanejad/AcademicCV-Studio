const STORAGE_KEY = 'academiccv_studio_profiles_v5';
const DEFAULT_ORDER = ['education', 'experience', 'publications', 'projects', 'teaching', 'awards', 'volunteering', 'references'];

const TEMPLATES = [
  { id: 'academic', cat: 'academic', nameEn: 'Academic Classic', nameFa: 'آکادمیک کلاسیک', descEn: 'Traditional serif CV for faculty & PhD', descFa: 'رزومه کلاسیک دانشگاهی و دکتری', layout: 'top' },
  { id: 'harvard', cat: 'academic', nameEn: 'Harvard / Ivy League', nameFa: 'هاروارد / آیوی لیگ', descEn: 'Centered header, crisp rule dividers', descFa: 'سربرگ وسط‌چین و خطوط تفکیک دقیق', layout: 'top' },
  { id: 'oxford', cat: 'academic', nameEn: 'Oxford Fellowship', nameFa: 'آکسفورد پژوهشی', descEn: 'Refined academic serif with subtle accent', descFa: 'ساختار پژوهشی با فونت کلاسیک', layout: 'top' },
  { id: 'ieee', cat: 'academic', nameEn: 'IEEE Researcher', nameFa: 'پژوهشگر IEEE', descEn: 'Dense technical & publication focus', descFa: 'متمرکز بر مقالات و پژوهش‌های فنی', layout: 'top' },
  { id: 'sidebar', cat: 'tech', nameEn: 'Modern AI (Left)', nameFa: 'مدرن هوش مصنوعی (چپ)', descEn: '2-column dark/accent left sidebar', descFa: 'دوستونه با سایدبار رنگی سمت چپ', layout: 'sidebar-left' },
  { id: 'sidebar-right', cat: 'tech', nameEn: 'Modern Split (Right)', nameFa: 'مدرن اسپلیت (راست)', descEn: 'Main narrative + right skill rail', descFa: 'متن اصلی + ستون مهارت سمت راست', layout: 'sidebar-right' },
  { id: 'dev-terminal', cat: 'tech', nameEn: 'Dev Terminal', nameFa: 'ترمینال برنامه‌نویس', descEn: 'Monospace accents for software engineers', descFa: 'طراحی مهندسی با تاکید کد و گیت‌هاب', layout: 'top' },
  { id: 'minimal-tech', cat: 'tech', nameEn: 'Silicon Valley Compact', nameFa: 'سیلیکون ولی فشرده', descEn: 'High-signal 1-page engineering layout', descFa: 'چیدمان تک‌صفحه‌ای و پرقدرت فنی', layout: 'top' },
  { id: 'executive', cat: 'executive', nameEn: 'Executive Clean', nameFa: 'مدیریتی لوکس', descEn: 'Leadership summary & bold section bars', descFa: 'مناسب مدیران ارشد و رهبران تیم', layout: 'top' },
  { id: 'wallstreet', cat: 'executive', nameEn: 'Wall Street Finance', nameFa: 'مالی وال‌استریت', descEn: 'Ultra-crisp monochrome financial style', descFa: 'قالب رسمی مالی، تحلیل و سرمایه‌گذاری', layout: 'top' },
  { id: 'consulting', cat: 'executive', nameEn: 'McKinsey Consulting', nameFa: 'مشاوره مک‌کینزی', descEn: 'Impact-first structured bullet layout', descFa: 'ساختار نتیجه‌محور برای مشاوران مدیریت', layout: 'top' },
  { id: 'swiss', cat: 'executive', nameEn: 'Swiss Grid', nameFa: 'گرید سوئیسی', descEn: 'Asymmetric Swiss typographic precision', descFa: 'تایپوگرافی دقیق و مدرن سوئیسی', layout: 'sidebar-left' },
  { id: 'gradient-hero', cat: 'creative', nameEn: 'Gradient Hero', nameFa: 'هدر گرادیانت مدرن', descEn: 'Bold gradient banner header', descFa: 'بنر گرادیانت چشم‌نواز در بالای صفحه', layout: 'top' },
  { id: 'timeline', cat: 'creative', nameEn: 'Career Timeline', nameFa: 'خط زمانی (Timeline)', descEn: 'Vertical milestone timeline markers', descFa: 'نمایش سوابق روی خط زمانی عمودی', layout: 'top' },
  { id: 'editorial', cat: 'creative', nameEn: 'Editorial Magazine', nameFa: 'ادیتوریال مجله‌ای', descEn: 'Clean magazine typography & whitespace', descFa: 'صفحه‌آرایی مجله‌ای با فضای تنفس بالا', layout: 'top' },
  { id: 'nordic', cat: 'creative', nameEn: 'Nordic Minimal', nameFa: 'نوردیک مینیمال', descEn: 'Soft Scandinavian muted palette', descFa: 'پالت ملایم و مینیمال اسکاندیناوی', layout: 'sidebar-left' },
  { id: 'europass', cat: 'ats', nameEn: 'Europass Academic', nameFa: 'یوروپس اروپایی', descEn: 'EU-standard structured academic CV', descFa: 'استاندارد رسمی اتحادیه اروپا', layout: 'top' },
  { id: 'ats', cat: 'ats', nameEn: 'Strict Minimal ATS', nameFa: 'استاندارد خالص ATS', descEn: '100% parser-safe single column', descFa: 'تک‌ستونه بدون گرافیک برای ربات‌های ATS', layout: 'top' },
  { id: 'canopy', cat: 'ats', nameEn: 'Global Grad / Visa', nameFa: 'اپلای و ویزای تحصیلی', descEn: 'Balanced layout for scholarships & visas', descFa: 'مناسب اپلای تحصیلی، فاند و سفارت', layout: 'top' },
  { id: 'mono-compact', cat: 'ats', nameEn: 'Mono Compact 1-Page', nameFa: 'تک‌صفحه‌ای مونو', descEn: 'Maximum content density in 1 A4 page', descFa: 'حداکثر اطلاعات در یک صفحه A4', layout: 'top' },
];

const CATEGORIES = [
  { id: 'all', en: 'All (20)', fa: 'همه (۲۰)' },
  { id: 'academic', en: 'Academic (4)', fa: 'آکادمیک (۴)' },
  { id: 'tech', en: 'AI & Tech (4)', fa: 'فنی و هوش مصنوعی (۴)' },
  { id: 'executive', en: 'Executive (4)', fa: 'مدیریتی و مالی (۴)' },
  { id: 'creative', en: 'Creative (4)', fa: 'خلاقانه (۴)' },
  { id: 'ats', en: 'ATS & Intl (4)', fa: 'بین‌المللی و ATS (۴)' },
];

const UI_I18N = {
  en: {
    uiSubtitle: 'Bilingual A4 CV & Academic Resume Studio — Inline Edit • 20 Templates • Zero-Server',
    tabBasics: 'Basics',
    tabCareer: 'Career',
    tabAcademic: 'Academic',
    tabDesign: 'Design (20)',
    tabImport: 'Import & JD',
    hPersonal: 'Personal Information & Photo',
    uiUploadPhoto: 'Upload Photo',
    uiShowPhoto: 'Show photo on CV',
    hSkillsPanel: 'Skills & Languages',
    hEdu: 'Education',
    hExp: 'Experience & Research',
    hProj: 'Selected Projects',
    hPubs: 'Publications',
    hTeach: 'Teaching & Mentoring',
    hAwards: 'Honors & Certifications',
    hVol: 'Volunteering & Leadership',
    hRefs: 'References',
    hTemplates: 'Template Gallery (20 Distinct Designs)',
    hTypo: 'Typography, Accent & Layout',
    hOrder: 'Section Order & Visibility',
    hAts: 'ATS Readiness Score',
    hImporters: 'Auto-Import (GitHub / ORCID / DOI / BibTeX)',
    hJd: 'Job Description Keyword Matcher',
    uiPreviewHint: 'Live A4 Preview — Click any text on the CV to edit inline',
    hCoverModal: 'Cover Letter / Statement of Purpose Generator',
    uiLoadJson: 'Load JSON',
    btnUndo: '↩',
    btnRedo: '↪',
    undoTitle: 'Undo',
    redoTitle: 'Redo',
    btnCoverLetter: 'Cover Letter',
    btnPrintPdf: 'PDF / Print',
    btnExportTex: '.tex (LaTeX)',
    btnExportDoc: '.doc (Word)',
    btnExportJson: '.json',
    btnImportGh: 'Import GitHub',
    btnImportOrcid: 'Import ORCID',
    btnImportDoi: 'Add DOI',
    btnImportBib: 'Parse BibTeX',
    btnMatchJd: 'Analyze Match',
    btnCopyCover: 'Copy Text',
    btnExportCoverTex: 'Export .tex',
    btnCloseCover: 'Close',
    mobEditBtn: '✏️ Editor',
    mobPreviewBtn: '📄 Live A4 Preview',
    addItem: '+ Add Item',
    up: 'Up',
    down: 'Down',
    show: 'Show',
    del: 'Remove',
  },
  fa: {
    uiSubtitle: 'استودیوی دوزبانه ساخت رزومه حرفه‌ای و آکادمیک — ویرایش مستقیم • ۲۰ قالب • بدون سرور',
    tabBasics: 'پایه',
    tabCareer: 'سوابق',
    tabAcademic: 'آکادمیک',
    tabDesign: 'قالب‌ها (۲۰)',
    tabImport: 'ایمپورت و تطبیق',
    hPersonal: 'اطلاعات فردی و تصویر',
    uiUploadPhoto: 'آپلود عکس',
    uiShowPhoto: 'نمایش عکس در رزومه',
    hSkillsPanel: 'مهارت‌ها و زبان‌ها',
    hEdu: 'تحصیلات',
    hExp: 'سوابق کاری و پژوهشی',
    hProj: 'پروژه‌های منتخب',
    hPubs: 'مقالات و انتشارات',
    hTeach: 'تدریس و منتورینگ',
    hAwards: 'افتخارات و گواهینامه‌ها',
    hVol: 'فعالیت‌های داوطلبانه و رهبری',
    hRefs: 'معرف‌ها',
    hTemplates: 'گالری قالب‌ها (۲۰ طراحی کاملاً متفاوت)',
    hTypo: 'فونت، رنگ و چیدمان',
    hOrder: 'ترتیب و نمایش بخش‌ها',
    hAts: 'امتیاز آمادگی ATS',
    hImporters: 'ورود خودکار اطلاعات (GitHub / ORCID / DOI / BibTeX)',
    hJd: 'تطبیق هوشمند با شرح شغل (Job Description)',
    uiPreviewHint: 'پیش‌نمایش زنده A4 — روی هر متن در رزومه کلیک کنید تا مستقیماً ویرایش شود',
    hCoverModal: 'سازنده انگیزه‌نامه و کاورلتر (Cover Letter / SOP)',
    uiLoadJson: 'باز کردن JSON',
    btnUndo: '↩',
    btnRedo: '↪',
    undoTitle: 'بازگشت',
    redoTitle: 'تکرار',
    btnCoverLetter: 'انگیزه‌نامه',
    btnPrintPdf: 'خروجی PDF / چاپ',
    btnExportTex: 'خروجی LaTeX',
    btnExportDoc: 'خروجی Word',
    btnExportJson: 'ذخیره JSON',
    btnImportGh: 'دریافت از گیت‌هاب',
    btnImportOrcid: 'دریافت از ORCID',
    btnImportDoi: 'افزودن DOI',
    btnImportBib: 'تجزیه BibTeX',
    btnMatchJd: 'تحلیل تطابق شغلی',
    btnCopyCover: 'کپی متن',
    btnExportCoverTex: 'دانلود .tex',
    btnCloseCover: 'بستن',
    mobEditBtn: '✏️ ویرایشگر',
    mobPreviewBtn: '📄 پیش‌نمایش رزومه',
    addItem: '+ افزودن مورد',
    up: 'بالا',
    down: 'پایین',
    show: 'نمایش',
    del: 'حذف',
  },
};

const PLACEHOLDERS_I18N = {
  en: {
    fName: 'Full Name', fHeadline: 'Headline / Role', fEmail: 'Email', fPhone: 'Phone',
    fLocation: 'Location', fCitizenship: 'Nationality / Work Auth', fGithub: 'GitHub URL',
    fLinkedin: 'LinkedIn URL', fWebsite: 'Website / Google Scholar URL',
    fSummary: 'Research Interests / Professional Summary...',
    fResearchInterests: 'Research Interests (comma-separated)',
    fTestScores: 'Test Scores (e.g. IELTS 7.5 • GRE 324)',
    fLanguages: 'Languages (e.g. Persian, English)',
    fSkills: 'Technical Skills (comma-separated)',
    ghUser: 'GitHub username', orcidInput: 'ORCID iD',
    doiInput: 'DOI (e.g. 10.1109/5.771073)', bibInput: 'Paste BibTeX (@article{...})...',
    jdInput: 'Paste target Job Description or PhD Call...',
    itemTitle: 'Title / Degree / Role', itemSub: 'Institution / Venue / Stack',
    itemDate: 'Date / Year', itemDesc: 'Description / Impact / Link',
  },
  fa: {
    fName: 'نام و نام خانوادگی', fHeadline: 'عنوان شغلی یا پژوهشی', fEmail: 'ایمیل', fPhone: 'شماره تماس',
    fLocation: 'شهر و کشور', fCitizenship: 'ملیت / وضعیت اقامت', fGithub: 'آدرس گیت‌هاب',
    fLinkedin: 'آدرس لینکدین', fWebsite: 'وب‌سایت یا گوگل اسکالر',
    fSummary: 'خلاصه حرفه‌ای یا علایق پژوهشی...',
    fResearchInterests: 'علایق پژوهشی (با ویرگول جدا کنید)',
    fTestScores: 'نمرات آزمون‌ها (مثلاً IELTS 7.5 • GRE 324)',
    fLanguages: 'زبان‌ها (مثلاً فارسی، انگلیسی)',
    fSkills: 'مهارت‌های فنی (با ویرگول جدا کنید)',
    ghUser: 'نام کاربری گیت‌هاب', orcidInput: 'شناسه ORCID',
    doiInput: 'شناسه DOI (مثلاً 10.1109/5.771073)', bibInput: 'متن BibTeX را پیست کنید...',
    jdInput: 'متن شرح شغل یا پوزیشن دکتری را پیست کنید...',
    itemTitle: 'عنوان / مدرک / نقش', itemSub: 'دانشگاه / شرکت / فناوری‌ها',
    itemDate: 'تاریخ / سال', itemDesc: 'توضیحات / دستاورد / لینک',
  },
};

const LABELS = {
  en: { summary: 'Summary', researchInterests: 'Research Interests', testScores: 'Test Scores', education: 'Education', experience: 'Research & Experience', publications: 'Publications', projects: 'Selected Projects', teaching: 'Teaching & Mentoring', awards: 'Honors & Certifications', volunteering: 'Volunteering & Leadership', references: 'References', languages: 'Languages', skills: 'Technical Skills', contact: 'Contact' },
  fa: { summary: 'خلاصه پژوهشی و حرفه‌ای', researchInterests: 'علایق پژوهشی', testScores: 'نمرات آزمون‌های بین‌المللی', education: 'تحصیلات', experience: 'سوابق پژوهشی و کاری', publications: 'انتشارات و مقالات', projects: 'پروژه‌های منتخب', teaching: 'سوابق تدریس و منتورینگ', awards: 'افتخارات و گواهینامه‌ها', volunteering: 'فعالیت‌های داوطلبانه و رهبری', references: 'معرف‌ها', languages: 'زبان‌ها', skills: 'مهارت‌های فنی', contact: 'اطلاعات تماس' },
};

const PROFILES = {
  phd: {
    lang: 'en', template: 'harvard', font: 'serif', density: 'balanced', accent: '#0f294a', zoom: '1', showPhoto: false, photoData: '',
    sectionOrder: [...DEFAULT_ORDER], hiddenSections: ['volunteering'],
    name: 'Amirhosein Mirzanejad',
    headline: 'AI Engineer & Researcher • Machine Learning & NLP (University of Tehran)',
    email: 'AM.mirzanejad@gmail.com', phone: '', location: 'Tehran, Iran', citizenship: 'Iranian',
    website: 'https://am-mirzanejad.github.io/university-of-tehran-thesis-generator/',
    github: 'https://github.com/AM-mirzanejad', linkedin: 'https://www.linkedin.com/in/am-mirzanejad',
    summary: 'AI & Software Engineer focused on Machine Learning, Deep Learning, and automated scientific & developer tooling.',
    researchInterests: 'Machine Learning, NLP, Automated Scientific Tooling, Clinical AI',
    testScores: '',
    education: [{ title: 'B.Sc. / Graduate Studies in Software & AI Engineering', sub: 'University of Tehran', date: '2022 – Present', desc: 'Focus: Machine Learning, NLP, Automated Systems' }],
    experience: [
      { title: 'Open-Source Maintainer & AI Engineer', sub: 'Tehran Thesis & RepoPulse', date: '2024 – Present', desc: 'Built zero-server A4 LaTeX studio for 29 faculties & Python AST security auditor (98/100 A+)' },
      { title: 'ML Researcher', sub: 'Clinical & Tabular ML Benchmarks', date: '2023 – Present', desc: 'Engineered stratified cross-validation pipelines achieving >0.82 ROC-AUC on cardiovascular risk datasets' },
    ],
    publications: [{ title: 'Automated Multi-Faculty LaTeX & A4 Document Synthesis for Persian Academic Theses', sub: 'Technical Report / Open-Source', date: '2026', desc: 'https://github.com/AM-mirzanejad/university-of-tehran-thesis-generator' }],
    projects: [
      { title: 'Tehran Thesis', sub: 'TypeScript • React • LaTeX', date: '2026', desc: 'Automated thesis platform for 29 University of Tehran faculties | https://am-mirzanejad.github.io/university-of-tehran-thesis-generator/' },
      { title: 'RepoPulse', sub: 'Python • AST • SARIF 2.1.0', date: '2026', desc: 'OpenSSF-inspired repository health & PR review engine | https://am-mirzanejad.github.io/RepoPulse/' },
      { title: 'ClinML Studio', sub: 'Python • NumPy • Scikit-Learn', date: '2026', desc: 'Clinical tabular ML benchmark & permutation explainability | https://github.com/AM-mirzanejad/ClinML-Studio' },
    ],
    teaching: [{ title: 'Teaching Assistant — Machine Learning & Python Programming', sub: 'University of Tehran', date: '2024 – 2025', desc: 'Led weekly lab sessions, code reviews, and automated grading pipelines' }],
    awards: [{ title: 'Open-Source Portfolio — 4+ Production Web & CLI Platforms', sub: 'GitHub Community', date: '2026', desc: 'Automated CI/CD, GitHub Pages deployments, and zero-dependency tooling' }],
    volunteering: [{ title: 'Open-Source AI Community Mentor', sub: 'University Tech Circle', date: '2024 – Present', desc: 'Mentored undergraduate students on Git, reproducible ML, and academic writing' }],
    references: [{ title: 'Available upon request', sub: 'Academic & Industry References', date: '—', desc: 'University of Tehran Faculty & Open-Source Collaborators' }],
    languages: 'Persian (Native), English (Fluent — Technical & Academic)',
    skills: 'Python, PyTorch, TensorFlow, Scikit-Learn, TypeScript, React, LaTeX, Git, GitHub Actions, Docker',
  },
  industry: {
    lang: 'en', template: 'sidebar', font: 'sans', density: 'compact', accent: '#0369a1', zoom: '1', showPhoto: false, photoData: '',
    sectionOrder: ['experience', 'projects', 'education', 'awards', 'publications', 'teaching', 'volunteering', 'references'],
    hiddenSections: ['teaching', 'references', 'volunteering'],
    name: 'Amirhosein Mirzanejad',
    headline: 'AI & Full-Stack Software Engineer • Python / TypeScript / ML',
    email: 'AM.mirzanejad@gmail.com', phone: '', location: 'Tehran, Iran', citizenship: '',
    website: 'https://am-mirzanejad.github.io/RepoPulse/',
    github: 'https://github.com/AM-mirzanejad', linkedin: 'https://www.linkedin.com/in/am-mirzanejad',
    summary: 'Software & AI Engineer shipping production ML pipelines, AST static-analysis CLIs, and interactive TypeScript web applications.',
    researchInterests: '',
    testScores: '',
    education: [{ title: 'Software & AI Engineering', sub: 'University of Tehran', date: '2022 – Present', desc: 'Machine Learning & Distributed Systems' }],
    experience: [{ title: 'Lead Creator — Tehran Thesis & RepoPulse', sub: 'Open-Source', date: '2024 – Present', desc: 'Shipped 4 live web platforms, Python CLI tools, and automated GitHub Actions pipelines' }],
    publications: [],
    projects: [
      { title: 'RepoPulse', sub: 'Python • CLI • GitHub Actions', date: '2026', desc: 'Zero-dependency security & AST complexity auditor (98/100 A+)' },
      { title: 'ClinML Studio', sub: 'Python • NumPy • Pandas', date: '2026', desc: 'Stratified 5-fold clinical ML benchmarking & ROC-AUC explainability' },
      { title: 'AI Research Radar', sub: 'Python • HF & arXiv APIs', date: '2026', desc: 'Automated daily ML paper tracker with BibTeX & RSS' },
    ],
    teaching: [], awards: [], volunteering: [], references: [],
    languages: 'Persian (Native), English (Fluent)',
    skills: 'Python, TypeScript, React, PyTorch, Scikit-Learn, FastAPI, GitHub Actions, LaTeX, Docker',
  },
  persian: {
    lang: 'fa', template: 'academic', font: 'auto', density: 'balanced', accent: '#0f294a', zoom: '1', showPhoto: false, photoData: '',
    sectionOrder: [...DEFAULT_ORDER], hiddenSections: ['volunteering'],
    name: 'امیرحسین میرزانژاد',
    headline: 'مهندس هوش مصنوعی و نرم‌افزار • دانشگاه تهران',
    email: 'AM.mirzanejad@gmail.com', phone: '', location: 'تهران، ایران', citizenship: 'ایران',
    website: 'https://am-mirzanejad.github.io/university-of-tehran-thesis-generator/',
    github: 'https://github.com/AM-mirzanejad', linkedin: 'https://www.linkedin.com/in/am-mirzanejad',
    summary: 'پژوهشگر و مهندس یادگیری ماشین، یادگیری عمیق و توسعه‌دهندهٔ سامانه‌های متن‌باز دانشگاهی و ابزارهای تحلیل کد.',
    researchInterests: 'یادگیری ماشین، پردازش زبان طبیعی، مهندسی نرم‌افزار خودکار',
    testScores: '',
    education: [{ title: 'مهندسی نرم‌افزار و هوش مصنوعی', sub: 'دانشگاه تهران', date: '۱۴۰۱ – اکنون', desc: 'تمرکز: یادگیری ماشین، پردازش زبان طبیعی و مهندسی سیستم‌ها' }],
    experience: [{ title: 'توسعه‌دهنده و نگه‌دارنده متن‌باز', sub: 'تهران تز و RepoPulse', date: '۱۴۰۳ – اکنون', desc: 'طراحی استودیوی آنلاین پایان‌نامه برای ۲۹ دانشکده و ابزار تحلیل امنیت کد' }],
    publications: [{ title: 'سامانه خودکار تولید و ویرایش استاندارد پایان‌نامه‌های دانشگاهی در مرورگر', sub: 'گزارش فنی', date: '۱۴۰۵', desc: 'https://github.com/AM-mirzanejad/university-of-tehran-thesis-generator' }],
    projects: [
      { title: 'تهران تز (Tehran Thesis)', sub: 'TypeScript • React • LaTeX', date: '۱۴۰۵', desc: 'سامانه جامع ساخت پایان‌نامه برای ۲۹ دانشکده دانشگاه تهران' },
      { title: 'RepoPulse', sub: 'Python • AST • SARIF', date: '۱۴۰۵', desc: 'ابزار ممیزی سلامت، امنیت و ریویوی خودکار Pull Request' },
    ],
    teaching: [{ title: 'دستیار آموزشی یادگیری ماشین و پایتون', sub: 'دانشگاه تهران', date: '۱۴۰۳ – ۱۴۰۴', desc: 'برگزاری حل‌تمرین و راهنمایی پروژه‌های دانشجویی' }],
    awards: [{ title: 'توسعه ۴+ پلتفرم متن‌باز فعال با استقرار خودکار CI/CD', sub: 'گیت‌هاب', date: '۱۴۰۵', desc: 'ابزارهای دانشگاهی و مهندسی نرم‌افزار' }],
    volunteering: [],
    references: [{ title: 'در صورت درخواست ارائه می‌شود', sub: 'اساتید و همکاران پژوهشی', date: '—', desc: 'دانشگاه تهران' }],
    languages: 'فارسی (زبان مادری)، انگلیسی (مسلط — نگارش علمی و فنی)',
    skills: 'Python, PyTorch, TensorFlow, Scikit-Learn, TypeScript, React, LaTeX, Git, GitHub Actions',
  },
};

const LIST_IDS = {
  education: 'listEducation',
  experience: 'listExperience',
  publications: 'listPublications',
  projects: 'listProjects',
  teaching: 'listTeaching',
  awards: 'listAwards',
  volunteering: 'listVolunteering',
  references: 'listReferences',
};
const TEXT_FIELDS = {
  fName: 'name',
  fHeadline: 'headline',
  fEmail: 'email',
  fPhone: 'phone',
  fLocation: 'location',
  fCitizenship: 'citizenship',
  fWebsite: 'website',
  fGithub: 'github',
  fLinkedin: 'linkedin',
  fSummary: 'summary',
  fResearchInterests: 'researchInterests',
  fTestScores: 'testScores',
  fLanguages: 'languages',
  fSkills: 'skills',
};

let activeProfile = 'phd';
let activeCategory = 'all';
let store = structuredClone(PROFILES);
const undoStack = [];
const redoStack = [];

const el = (id) => document.getElementById(id);
const state = () => store[activeProfile];

function pushHistory() {
  undoStack.push(JSON.stringify({ activeProfile, store }));
  if (undoStack.length > 40) undoStack.shift();
  redoStack.length = 0;
  updateHistoryButtons();
}

function updateHistoryButtons() {
  if (el('btnUndo')) el('btnUndo').disabled = undoStack.length === 0;
  if (el('btnRedo')) el('btnRedo').disabled = redoStack.length === 0;
}

function undo() {
  if (!undoStack.length) return;
  redoStack.push(JSON.stringify({ activeProfile, store }));
  const prev = JSON.parse(undoStack.pop());
  activeProfile = prev.activeProfile;
  store = prev.store;
  syncControlsFromState();
}

function redo() {
  if (!redoStack.length) return;
  undoStack.push(JSON.stringify({ activeProfile, store }));
  const next = JSON.parse(redoStack.pop());
  activeProfile = next.activeProfile;
  store = next.store;
  syncControlsFromState();
}

function saveStore() {
  if (el('mobEditBtn') && el('mobPreviewBtn')) {
  const setMobView = (mode) => {
    document.body.dataset.mobileView = mode;
    el('mobEditBtn').classList.toggle('active', mode === 'edit');
    el('mobPreviewBtn').classList.toggle('active', mode === 'preview');
    if (mode === 'preview') requestAnimationFrame(applyPreviewScale);
  };
  document.body.dataset.mobileView = 'edit';
  el('mobEditBtn').addEventListener('click', () => setMobView('edit'));
  el('mobPreviewBtn').addEventListener('click', () => setMobView('preview'));
}
window.addEventListener('resize', applyPreviewScale);

try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ activeProfile, store }));
  } catch {}
}

function node(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

function makeEditable(element, onCommit) {
  element.contentEditable = 'true';
  element.spellcheck = false;
  element.addEventListener('blur', () => {
    const val = element.textContent.trim();
    pushHistory();
    onCommit(val);
    saveStore();
  });
}

function applyUiLanguage() {
  const lang = state().lang === 'fa' ? 'fa' : 'en';
  const dir = lang === 'fa' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
  document.body.dir = dir;

  const dict = UI_I18N[lang];
  Object.keys(dict).forEach((id) => {
    if (id === 'undoTitle' || id === 'redoTitle') return;
    const target = el(id);
    if (target) target.textContent = dict[id];
  });
  if (el('btnUndo')) el('btnUndo').title = dict.undoTitle;
  if (el('btnRedo')) el('btnRedo').title = dict.redoTitle;

  const ph = PLACEHOLDERS_I18N[lang];
  Object.keys(ph).forEach((id) => {
    const inp = el(id);
    if (inp && 'placeholder' in inp) inp.placeholder = ph[id];
  });

  const optMap = {
    fontSelect: lang === 'fa' ? ['فونت: خودکار', 'سریـف (LaTeX)', 'مدرن (Sans)', 'تایپ‌رایتری (Mono)'] : ['Font: Auto', 'LaTeX Serif', 'Modern Sans', 'Tech Mono'],
    densitySelect: lang === 'fa' ? ['متعادل', 'فشرده (تک‌صفحه‌ای)', 'باز و خوانا'] : ['Balanced', 'Compact (1-Page)', 'Spacious'],
  };
  Object.keys(optMap).forEach((selId) => {
    const sel = el(selId);
    if (!sel) return;
    optMap[selId].forEach((txt, i) => { if (sel.options[i]) sel.options[i].textContent = txt; });
  });

  document.querySelectorAll('[data-add]').forEach((btn) => {
    btn.textContent = dict.addItem;
  });
}

function renderTemplateGallery() {
  const pillsWrap = el('catPills');
  const grid = el('tplGrid');
  if (!pillsWrap || !grid) return;

  const lang = state().lang === 'fa' ? 'fa' : 'en';
  pillsWrap.replaceChildren();
  CATEGORIES.forEach((cat) => {
    const pill = node('button', `cat-pill${activeCategory === cat.id ? ' active' : ''}`, cat[lang]);
    pill.type = 'button';
    pill.addEventListener('click', () => {
      activeCategory = cat.id;
      renderTemplateGallery();
    });
    pillsWrap.appendChild(pill);
  });

  grid.replaceChildren();
  const filtered = activeCategory === 'all' ? TEMPLATES : TEMPLATES.filter((t) => t.cat === activeCategory);
  filtered.forEach((tpl) => {
    const card = node('button', `tpl-card${state().template === tpl.id ? ' active' : ''}`);
    card.type = 'button';
    card.dataset.tpl = tpl.id;
    const thumb = node('div', `tpl-thumb tpl-thumb-${tpl.layout}`);
    const title = node('b', '', lang === 'fa' ? tpl.nameFa : tpl.nameEn);
    const desc = node('span', '', lang === 'fa' ? tpl.descFa : tpl.descEn);
    card.append(thumb, title, desc);
    card.addEventListener('click', () => {
      pushHistory();
      state().template = tpl.id;
      renderTemplateGallery();
      renderAll();
    });
    grid.appendChild(card);
  });
}

function renderSectionOrder() {
  const wrap = el('sectionOrderList');
  if (!wrap) return;
  wrap.replaceChildren();
  const s = state();
  const lang = s.lang === 'fa' ? 'fa' : 'en';
  const labels = LABELS[lang];
  const ui = UI_I18N[lang];

  s.sectionOrder.forEach((sec, idx) => {
    const row = node('div', 'order-row');
    row.appendChild(node('span', 'order-name', labels[sec] || sec));
    const ctrls = node('div', 'order-ctrls');

    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.checked = !s.hiddenSections.includes(sec);
    chk.title = ui.show;
    chk.addEventListener('change', () => {
      pushHistory();
      if (chk.checked) s.hiddenSections = s.hiddenSections.filter((x) => x !== sec);
      else if (!s.hiddenSections.includes(sec)) s.hiddenSections.push(sec);
      renderAll();
    });

    const up = node('button', 'btn btn-ghost btn-xs', ui.up);
    up.type = 'button';
    up.disabled = idx === 0;
    up.addEventListener('click', () => {
      pushHistory();
      [s.sectionOrder[idx - 1], s.sectionOrder[idx]] = [s.sectionOrder[idx], s.sectionOrder[idx - 1]];
      renderSectionOrder();
      renderAll();
    });

    const dn = node('button', 'btn btn-ghost btn-xs', ui.down);
    dn.type = 'button';
    dn.disabled = idx === s.sectionOrder.length - 1;
    dn.addEventListener('click', () => {
      pushHistory();
      [s.sectionOrder[idx + 1], s.sectionOrder[idx]] = [s.sectionOrder[idx], s.sectionOrder[idx + 1]];
      renderSectionOrder();
      renderAll();
    });

    ctrls.append(chk, up, dn);
    row.appendChild(ctrls);
    wrap.appendChild(row);
  });
}

function renderEditorList(section) {
  const wrap = el(LIST_IDS[section]);
  if (!wrap) return;
  wrap.replaceChildren();
  const items = state()[section] || [];
  const lang = state().lang === 'fa' ? 'fa' : 'en';
  const ui = UI_I18N[lang];
  const ph = PLACEHOLDERS_I18N[lang];

  items.forEach((item, idx) => {
    const card = node('div', 'item-card');
    const row1 = node('div', 'grid2');

    const inTitle = document.createElement('input');
    inTitle.value = item.title || '';
    inTitle.placeholder = ph.itemTitle;
    inTitle.addEventListener('input', (e) => { item.title = e.target.value; renderAll(); });

    const inSub = document.createElement('input');
    inSub.value = item.sub || '';
    inSub.placeholder = ph.itemSub;
    inSub.addEventListener('input', (e) => { item.sub = e.target.value; renderAll(); });
    row1.append(inTitle, inSub);

    const row2 = node('div', 'grid2');
    const inDate = document.createElement('input');
    inDate.value = item.date || '';
    inDate.placeholder = ph.itemDate;
    inDate.addEventListener('input', (e) => { item.date = e.target.value; renderAll(); });

    const del = node('button', 'mini-btn del', ui.del);
    del.type = 'button';
    del.addEventListener('click', () => {
      pushHistory();
      items.splice(idx, 1);
      renderEditorList(section);
      renderAll();
    });
    row2.append(inDate, del);

    const inDesc = document.createElement('textarea');
    inDesc.rows = 2;
    inDesc.value = item.desc || '';
    inDesc.placeholder = ph.itemDesc;
    inDesc.addEventListener('input', (e) => { item.desc = e.target.value; renderAll(); });

    card.append(row1, row2, inDesc);
    wrap.appendChild(card);
  });
}

function renderSectionBlock(sec, labels) {
  const s = state();
  const items = s[sec] || [];
  if (!items.length || s.hiddenSections.includes(sec)) return null;

  const box = node('section', 'cv-section');
  box.appendChild(node('h3', '', labels[sec] || sec));

  items.forEach((item) => {
    const entry = node('div', 'cv-item');
    const head = node('div', 'cv-item-head');
    const t = node('span', '', item.title || '');
    makeEditable(t, (v) => { item.title = v; renderEditorList(sec); });
    const d = node('span', '', item.date || '');
    makeEditable(d, (v) => { item.date = v; renderEditorList(sec); });
    head.append(t, d);
    entry.appendChild(head);

    if (item.sub) {
      const sub = node('div', 'cv-item-sub', item.sub);
      makeEditable(sub, (v) => { item.sub = v; renderEditorList(sec); });
      entry.appendChild(sub);
    }
    if (item.desc) {
      const desc = node('p', 'cv-item-desc', item.desc);
      makeEditable(desc, (v) => { item.desc = v; renderEditorList(sec); });
      entry.appendChild(desc);
    }
    box.appendChild(entry);
  });
  return box;
}

function applyPreviewScale() {
  const stage = el('zoomStage');
  const sheet = el('cvSheet');
  const wrap = document.querySelector('.preview-wrap');
  if (!stage || !sheet || !wrap) return;
  const s = state();
  if (window.innerWidth <= 960) {
    const avail = Math.max(260, wrap.clientWidth - 8);
    const sheetW = sheet.offsetWidth || 794;
    const fit = Math.min(1, avail / sheetW);
    stage.style.transformOrigin = document.body.dir === 'rtl' ? 'top right' : 'top left';
    stage.style.transform = `scale(${fit.toFixed(4)})`;
    stage.style.height = `${Math.ceil((sheet.offsetHeight || 1123) * fit)}px`;
  } else {
    const z = Number(s.zoom || 1);
    stage.style.transformOrigin = 'top center';
    stage.style.transform = `scale(${z})`;
    stage.style.height = z < 1 ? `${Math.ceil((sheet.offsetHeight || 1123) * z)}px` : 'auto';
  }
}

function renderCv() {
  const s = state();
  const sheet = el('cvSheet');
  if (!sheet) return;
  const lang = s.lang === 'fa' ? 'fa' : 'en';
  const labels = LABELS[lang];
  const fontClass = s.font === 'auto' ? (lang === 'fa' ? 'font-fa' : 'font-serif') : `font-${s.font}`;

  sheet.className = `cv-sheet template-${s.template} ${fontClass} density-${s.density}`;
  sheet.dir = lang === 'fa' ? 'rtl' : 'ltr';
  sheet.style.setProperty('--cv-accent', s.accent || '#0f294a');
  sheet.replaceChildren();

  const contactBits = [s.email, s.phone, s.location, s.citizenship, s.website, s.github, s.linkedin].filter(Boolean);
  const tplMeta = TEMPLATES.find((t) => t.id === s.template) || TEMPLATES[0];
  const isTwoCol = tplMeta.layout === 'sidebar-left' || tplMeta.layout === 'sidebar-right';

  const makeSkillsChips = () => {
    const chips = node('div', 'cv-skills');
    (s.skills || '').split(',').map((x) => x.trim()).filter(Boolean).forEach((skill) => {
      chips.appendChild(node('span', 'cv-skill', skill));
    });
    return chips;
  };

  const mainCol = node('div', isTwoCol ? 'cv-main' : '');
  if (s.summary) {
    const sumSec = node('section', 'cv-section');
    sumSec.appendChild(node('h3', '', labels.summary));
    const sumP = node('p', 'cv-summary', s.summary);
    makeEditable(sumP, (v) => { s.summary = v; if (el('fSummary')) el('fSummary').value = v; });
    sumSec.appendChild(sumP);
    mainCol.appendChild(sumSec);
  }
  if (s.researchInterests) {
    const riSec = node('section', 'cv-section');
    riSec.appendChild(node('h3', '', labels.researchInterests));
    const riP = node('p', 'cv-item-desc', s.researchInterests);
    makeEditable(riP, (v) => { s.researchInterests = v; if (el('fResearchInterests')) el('fResearchInterests').value = v; });
    riSec.appendChild(riP);
    mainCol.appendChild(riSec);
  }
  s.sectionOrder.forEach((sec) => {
    const blk = renderSectionBlock(sec, labels);
    if (blk) mainCol.appendChild(blk);
  });

  if (!isTwoCol) {
    const header = node('header', 'cv-header');
    const hText = node('div', '');
    const nameEl = node('h2', '', s.name || '');
    makeEditable(nameEl, (v) => { s.name = v; if (el('fName')) el('fName').value = v; });
    const headEl = node('p', 'cv-headline', s.headline || '');
    makeEditable(headEl, (v) => { s.headline = v; if (el('fHeadline')) el('fHeadline').value = v; });
    hText.append(nameEl, headEl);
    if (contactBits.length) {
      const cWrap = node('div', 'cv-contact');
      contactBits.forEach((b) => cWrap.appendChild(node('span', '', b)));
      hText.appendChild(cWrap);
    }
    header.appendChild(hText);
    if (s.showPhoto && s.photoData) {
      const img = document.createElement('img');
      img.className = 'cv-photo';
      img.src = s.photoData;
      img.alt = s.name || 'Profile Photo';
      header.appendChild(img);
    }

    if (s.skills) {
      const skSec = node('section', 'cv-section');
      skSec.appendChild(node('h3', '', labels.skills));
      skSec.appendChild(makeSkillsChips());
      mainCol.appendChild(skSec);
    }
    if (s.testScores) {
      const tsSec = node('section', 'cv-section');
      tsSec.appendChild(node('h3', '', labels.testScores));
      const p = node('p', 'cv-item-desc', s.testScores);
      makeEditable(p, (v) => { s.testScores = v; if (el('fTestScores')) el('fTestScores').value = v; });
      tsSec.appendChild(p);
      mainCol.appendChild(tsSec);
    }
    if (s.languages) {
      const lSec = node('section', 'cv-section');
      lSec.appendChild(node('h3', '', labels.languages));
      const p = node('p', 'cv-item-desc', s.languages);
      makeEditable(p, (v) => { s.languages = v; if (el('fLanguages')) el('fLanguages').value = v; });
      lSec.appendChild(p);
      mainCol.appendChild(lSec);
    }
    sheet.append(header, mainCol);
  } else {
    const sidebar = node('aside', 'cv-sidebar');
    if (s.showPhoto && s.photoData) {
      const img = document.createElement('img');
      img.className = 'cv-photo';
      img.src = s.photoData;
      img.alt = s.name || 'Profile Photo';
      sidebar.appendChild(img);
    }
    const nameEl = node('h2', '', s.name || '');
    makeEditable(nameEl, (v) => { s.name = v; if (el('fName')) el('fName').value = v; });
    const headEl = node('p', '', s.headline || '');
    makeEditable(headEl, (v) => { s.headline = v; if (el('fHeadline')) el('fHeadline').value = v; });
    sidebar.append(nameEl, headEl);

    if (contactBits.length) {
      const cSec = node('div', '');
      cSec.appendChild(node('h3', '', labels.contact));
      contactBits.forEach((b) => cSec.appendChild(node('p', '', b)));
      sidebar.appendChild(cSec);
    }
    if (s.skills) {
      const skSec = node('div', '');
      skSec.appendChild(node('h3', '', labels.skills));
      skSec.appendChild(makeSkillsChips());
      sidebar.appendChild(skSec);
    }
    if (s.testScores) {
      const tsSec = node('div', '');
      tsSec.appendChild(node('h3', '', labels.testScores));
      tsSec.appendChild(node('p', '', s.testScores));
      sidebar.appendChild(tsSec);
    }
    if (s.languages) {
      const lSec = node('div', '');
      lSec.appendChild(node('h3', '', labels.languages));
      const p = node('p', '', s.languages);
      makeEditable(p, (v) => { s.languages = v; if (el('fLanguages')) el('fLanguages').value = v; });
      lSec.appendChild(p);
      sidebar.appendChild(lSec);
    }
    if (tplMeta.layout === 'sidebar-right') sheet.append(mainCol, sidebar);
    else sheet.append(sidebar, mainCol);
  }
  requestAnimationFrame(applyPreviewScale);
}

function computeAtsScore() {
  const s = state();
  let score = 0;
  const tips = [];
  if (s.name && s.email) score += 20; else tips.push('Add full name and email.');
  if (s.summary && s.summary.length >= 40) score += 15; else tips.push('Write a 40+ char summary.');
  if ((s.education || []).length > 0) score += 15; else tips.push('Add at least 1 education entry.');
  if ((s.experience || []).length > 0 || (s.projects || []).length > 0) score += 20; else tips.push('Add experience or projects.');
  if (s.skills && s.skills.split(',').length >= 5) score += 15; else tips.push('List 5+ technical skills.');
  if (s.github || s.linkedin || s.website) score += 15; else tips.push('Add GitHub, LinkedIn, or portfolio URL.');

  if (el('atsScoreBadge')) el('atsScoreBadge').textContent = `${score}/100`;
  if (el('atsMeterFill')) el('atsMeterFill').style.width = `${score}%`;
  const tipsEl = el('atsTips');
  if (tipsEl) {
    tipsEl.replaceChildren();
    (tips.length ? tips : ['Excellent ATS completeness!']).forEach((tip) => {
      tipsEl.appendChild(node('li', '', tip));
    });
  }
}

function escapeLatex(str) {
  return String(str || '').replace(/([#$%&_{}])/g, '\\$1').replace(/~/g, '\\textasciitilde{}').replace(/\^/g, '\\textasciicircum{}');
}

function buildLatexSource() {
  const s = state();
  const lines = [
    '\\documentclass[11pt,a4paper]{article}',
    '\\usepackage[utf8]{inputenc}',
    '\\usepackage[margin=1.6cm]{geometry}',
    '\\usepackage[hidelinks]{hyperref}',
    '\\begin{document}',
    `{\\LARGE \\textbf{${escapeLatex(s.name)}}}\\\\`,
    `${escapeLatex(s.headline)}\\\\`,
    `${escapeLatex([s.email, s.location, s.github, s.linkedin].filter(Boolean).join(' | '))}`,
    '\\section*{Summary}',
    escapeLatex(s.summary),
  ];
  s.sectionOrder.forEach((sec) => {
    if (s.hiddenSections.includes(sec) || !(s[sec] || []).length) return;
    lines.push(`\\section*{${escapeLatex(LABELS.en[sec] || sec)}}`);
    s[sec].forEach((item) => {
      lines.push(`\\textbf{${escapeLatex(item.title)}} -- ${escapeLatex(item.sub)} (${escapeLatex(item.date)})\\\\`);
      if (item.desc) lines.push(`${escapeLatex(item.desc)}\\\\[4pt]`);
    });
  });
  if (s.researchInterests) lines.push('\\section*{Research Interests}', escapeLatex(s.researchInterests));
  if (s.testScores) lines.push('\\section*{Test Scores}', escapeLatex(s.testScores));
  if (s.skills) lines.push('\\section*{Technical Skills}', escapeLatex(s.skills));
  if (s.languages) lines.push('\\section*{Languages}', escapeLatex(s.languages));
  lines.push('\\end{document}');
  return lines.join('\n');
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function importFromGithub() {
  const input = el('ghUser');
  const status = el('importStatus');
  if (!input || !status) return;
  const user = input.value.trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\/.*$/, '');
  if (!user) return;
  status.textContent = 'Fetching GitHub profile & repositories...';
  if (el('mobEditBtn') && el('mobPreviewBtn')) {
  const setMobView = (mode) => {
    document.body.dataset.mobileView = mode;
    el('mobEditBtn').classList.toggle('active', mode === 'edit');
    el('mobPreviewBtn').classList.toggle('active', mode === 'preview');
    if (mode === 'preview') requestAnimationFrame(applyPreviewScale);
  };
  document.body.dataset.mobileView = 'edit';
  el('mobEditBtn').addEventListener('click', () => setMobView('edit'));
  el('mobPreviewBtn').addEventListener('click', () => setMobView('preview'));
}
window.addEventListener('resize', applyPreviewScale);

try {
    const [uRes, rRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(user)}`),
      fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?sort=updated&per_page=5`),
    ]);
    if (!uRes.ok) throw new Error(`GitHub user not found (${uRes.status})`);
    const u = await uRes.json();
    const repos = rRes.ok ? await rRes.json() : [];
    pushHistory();
    const s = state();
    if (u.name) s.name = u.name;
    if (u.bio && !s.summary) s.summary = u.bio;
    if (u.location) s.location = u.location;
    if (u.blog) s.website = u.blog;
    s.github = u.html_url || `https://github.com/${user}`;
    if (Array.isArray(repos) && repos.length) {
      s.projects = repos.map((r) => ({
        title: r.name,
        sub: [r.language, r.stargazers_count ? `${r.stargazers_count} stars` : ''].filter(Boolean).join(' • '),
        date: (r.updated_at || '').slice(0, 4),
        desc: [r.description, r.html_url].filter(Boolean).join(' | '),
      }));
    }
    syncControlsFromState();
    status.textContent = `Imported GitHub profile & ${repos.length} repositories for ${user}.`;
  } catch (err) {
    status.textContent = err.message;
  }
}

async function importFromOrcid() {
  const input = el('orcidInput');
  const status = el('importStatus');
  if (!input || !status) return;
  const oid = input.value.trim();
  if (!oid) return;
  status.textContent = 'Querying ORCID...';
  if (el('mobEditBtn') && el('mobPreviewBtn')) {
  const setMobView = (mode) => {
    document.body.dataset.mobileView = mode;
    el('mobEditBtn').classList.toggle('active', mode === 'edit');
    el('mobPreviewBtn').classList.toggle('active', mode === 'preview');
    if (mode === 'preview') requestAnimationFrame(applyPreviewScale);
  };
  document.body.dataset.mobileView = 'edit';
  el('mobEditBtn').addEventListener('click', () => setMobView('edit'));
  el('mobPreviewBtn').addEventListener('click', () => setMobView('preview'));
}
window.addEventListener('resize', applyPreviewScale);

try {
    const res = await fetch(`https://pub.orcid.org/v3.0/${encodeURIComponent(oid)}/works`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error(`ORCID lookup failed (${res.status})`);
    const data = await res.json();
    const groups = (data.group || []).slice(0, 5);
    pushHistory();
    groups.forEach((g) => {
      const ws = (g['work-summary'] || [])[0];
      if (!ws) return;
      state().publications.push({
        title: ws.title?.title?.value || 'Untitled Work',
        sub: ws['journal-title']?.value || ws.type || 'ORCID Work',
        date: ws['publication-date']?.year?.value || '',
        desc: '',
      });
    });
    syncControlsFromState();
    status.textContent = `Imported ${groups.length} works from ORCID ${oid}.`;
  } catch (err) {
    status.textContent = err.message;
  }
}

async function importFromDoi() {
  const input = el('doiInput');
  const status = el('importStatus');
  if (!input || !status) return;
  const doi = input.value.trim().replace(/^https?:\/\/doi\.org\//i, '');
  if (!doi) return;
  status.textContent = 'Resolving DOI via Crossref...';
  if (el('mobEditBtn') && el('mobPreviewBtn')) {
  const setMobView = (mode) => {
    document.body.dataset.mobileView = mode;
    el('mobEditBtn').classList.toggle('active', mode === 'edit');
    el('mobPreviewBtn').classList.toggle('active', mode === 'preview');
    if (mode === 'preview') requestAnimationFrame(applyPreviewScale);
  };
  document.body.dataset.mobileView = 'edit';
  el('mobEditBtn').addEventListener('click', () => setMobView('edit'));
  el('mobPreviewBtn').addEventListener('click', () => setMobView('preview'));
}
window.addEventListener('resize', applyPreviewScale);

try {
    const res = await fetch(`https://api.crossref.org/works/${encodeURIComponent(doi)}`);
    if (!res.ok) throw new Error(`DOI not found (${res.status})`);
    const { message: m } = await res.json();
    const title = (m.title && m.title[0]) || doi;
    const venue = (m['container-title'] && m['container-title'][0]) || m.publisher || 'Journal';
    const year = m.issued?.['date-parts']?.[0]?.[0] || '';
    pushHistory();
    state().publications.unshift({ title, sub: venue, date: String(year), desc: `https://doi.org/${doi}` });
    input.value = '';
    syncControlsFromState();
    status.textContent = `Added publication: ${title.slice(0, 48)}...`;
  } catch (err) {
    status.textContent = err.message;
  }
}

function importFromBibtex() {
  const input = el('bibInput');
  const status = el('importStatus');
  if (!input || !status) return;
  const raw = input.value.trim();
  if (!raw) return;
  const grab = (field) => {
    const m = raw.match(new RegExp(`${field}\\s*=\\s*[{\"']([^}\"']+)[}\"']`, 'i'));
    return m ? m[1].trim() : '';
  };
  const title = grab('title');
  if (!title) { status.textContent = 'Could not find a title={...} field in BibTeX.'; return; }
  pushHistory();
  state().publications.unshift({ title, sub: grab('journal') || grab('booktitle') || 'Preprint', date: grab('year'), desc: grab('url') });
  input.value = '';
  syncControlsFromState();
  status.textContent = `Parsed BibTeX entry: ${title.slice(0, 48)}...`;
}

function matchJobDescription() {
  const jdBox = el('jdInput');
  const out = el('jdScore');
  const chips = el('jdChips');
  if (!jdBox || !out) return;
  const jd = jdBox.value.toLowerCase();
  if (!jd.trim()) return;
  const s = state();
  const cvText = [s.headline, s.summary, s.skills, ...(s.experience || []).map((x) => x.title + ' ' + x.desc), ...(s.projects || []).map((x) => x.title + ' ' + x.desc)].join(' ').toLowerCase();
  const tokens = Array.from(new Set(jd.match(/[a-z][a-z0-9+#.-]{2,}/g) || [])).filter((w) => !['with', 'that', 'this', 'from', 'have', 'will', 'your', 'team', 'work', 'experience', 'and', 'the', 'for'].includes(w));
  const matched = tokens.filter((t) => cvText.includes(t));
  const missing = tokens.filter((t) => !cvText.includes(t)).slice(0, 12);
  const pct = tokens.length ? Math.round((matched.length / tokens.length) * 100) : 0;
  out.textContent = `Match: ${pct}% (${matched.length}/${tokens.length})`;
  if (chips) {
    chips.replaceChildren();
    matched.slice(0, 8).forEach((m) => chips.appendChild(node('span', 'jd-chip hit', `✓ ${m}`)));
    missing.forEach((m) => chips.appendChild(node('span', 'jd-chip miss', `+ ${m}`)));
  }
}

function updateCoverLetterPreview() {
  const s = state();
  const rec = (el('clRecipient')?.value || 'Hiring Committee').trim();
  const org = (el('clOrg')?.value || 'Your Organization').trim();
  const role = (el('clRole')?.value || 'Researcher / Engineer').trim();
  const topProj = (s.projects[0] && s.projects[0].title) || 'my open-source research';
  if (el('clPreview')) {
    el('clPreview').value =
      `Dear ${rec},\n\n` +
      `I am writing to express my strong interest in the ${role} at ${org}. ` +
      `${s.summary}\n\n` +
      `Through my work on ${topProj} and related engineering projects, I have developed deep expertise in ${s.skills.split(',').slice(0, 5).join(', ')}. ` +
      `I would welcome the opportunity to contribute to your group and discuss how my background aligns with your goals.\n\n` +
      `Sincerely,\n${s.name}\n${s.email} | ${s.github}`;
  }
}

function renderAll() {
  applyUiLanguage();
  renderCv();
  computeAtsScore();
  saveStore();
  updateHistoryButtons();
}

function syncControlsFromState() {
  const s = state();
  if (el('profileSelect')) el('profileSelect').value = activeProfile;
  if (el('langSelect')) el('langSelect').value = s.lang;
  if (el('fontSelect')) el('fontSelect').value = s.font;
  if (el('densitySelect')) el('densitySelect').value = s.density;
  if (el('zoomSelect')) el('zoomSelect').value = s.zoom;
  if (el('accentPicker')) el('accentPicker').value = s.accent;
  if (el('showPhoto')) el('showPhoto').checked = !!s.showPhoto;

  Object.keys(TEXT_FIELDS).forEach((id) => {
    const inp = el(id);
    if (inp) inp.value = s[TEXT_FIELDS[id]] || '';
  });

  Object.keys(LIST_IDS).forEach(renderEditorList);
  renderTemplateGallery();
  renderSectionOrder();
  renderAll();
}

// Tab switching
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
    document.querySelectorAll('.tab-pane').forEach((p) => p.classList.toggle('active', p.dataset.pane === target));
  });
});

// Event Wiring
if (el('profileSelect')) el('profileSelect').addEventListener('change', (e) => { activeProfile = e.target.value; syncControlsFromState(); });
if (el('langSelect')) el('langSelect').addEventListener('change', (e) => { pushHistory(); state().lang = e.target.value; syncControlsFromState(); });
if (el('fontSelect')) el('fontSelect').addEventListener('change', (e) => { pushHistory(); state().font = e.target.value; renderAll(); });
if (el('densitySelect')) el('densitySelect').addEventListener('change', (e) => { pushHistory(); state().density = e.target.value; renderAll(); });
if (el('zoomSelect')) el('zoomSelect').addEventListener('change', (e) => { state().zoom = e.target.value; renderAll(); });
if (el('accentPicker')) el('accentPicker').addEventListener('input', (e) => { state().accent = e.target.value; renderAll(); });
if (el('swatches')) {
  el('swatches').addEventListener('click', (e) => {
    const btn = e.target.closest('.swatch');
    if (!btn) return;
    pushHistory();
    state().accent = btn.dataset.color;
    if (el('accentPicker')) el('accentPicker').value = btn.dataset.color;
    renderAll();
  });
}
if (el('showPhoto')) el('showPhoto').addEventListener('change', (e) => { pushHistory(); state().showPhoto = e.target.checked; renderAll(); });
if (el('photoInput')) {
  el('photoInput').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => { pushHistory(); state().photoData = String(reader.result || ''); state().showPhoto = true; syncControlsFromState(); };
    reader.readAsDataURL(file);
  });
}

if (el('btnUndo')) el('btnUndo').addEventListener('click', undo);
if (el('btnRedo')) el('btnRedo').addEventListener('click', redo);
if (el('btnImportGh')) el('btnImportGh').addEventListener('click', importFromGithub);
if (el('btnImportOrcid')) el('btnImportOrcid').addEventListener('click', importFromOrcid);
if (el('btnImportDoi')) el('btnImportDoi').addEventListener('click', importFromDoi);
if (el('btnImportBib')) el('btnImportBib').addEventListener('click', importFromBibtex);
if (el('btnMatchJd')) el('btnMatchJd').addEventListener('click', matchJobDescription);
if (el('btnPrintPdf')) el('btnPrintPdf').addEventListener('click', () => window.print());
if (el('btnExportTex')) el('btnExportTex').addEventListener('click', () => downloadFile('academic-cv.tex', buildLatexSource(), 'text/plain;charset=utf-8'));
if (el('btnExportDoc')) el('btnExportDoc').addEventListener('click', () => downloadFile('academic-cv.doc', `<!doctype html><html><head><meta charset="utf-8"></head><body>${el('cvSheet').outerHTML}</body></html>`, 'application/msword'));
if (el('btnExportJson')) el('btnExportJson').addEventListener('click', () => downloadFile('academic-cv.json', JSON.stringify(state(), null, 2), 'application/json'));
if (el('importJsonInput')) {
  el('importJsonInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    pushHistory();
    store[activeProfile] = JSON.parse(await file.text());
    syncControlsFromState();
  });
}

if (el('btnCoverLetter')) el('btnCoverLetter').addEventListener('click', () => { updateCoverLetterPreview(); if (el('coverModal')) el('coverModal').hidden = false; });
if (el('btnCloseCover')) el('btnCloseCover').addEventListener('click', () => { if (el('coverModal')) el('coverModal').hidden = true; });
['clRecipient', 'clOrg', 'clRole'].forEach((id) => { if (el(id)) el(id).addEventListener('input', updateCoverLetterPreview); });
if (el('btnCopyCover')) el('btnCopyCover').addEventListener('click', () => navigator.clipboard.writeText(el('clPreview')?.value || ''));
if (el('btnExportCoverTex')) {
  el('btnExportCoverTex').addEventListener('click', () => {
    const body = escapeLatex(el('clPreview')?.value || '').replace(/\n/g, '\\\\\n');
    downloadFile('cover-letter.tex', `\\documentclass[11pt,a4paper]{article}\n\\usepackage[margin=2cm]{geometry}\n\\begin{document}\n${body}\n\\end{document}`, 'text/plain;charset=utf-8');
  });
}

document.querySelectorAll('[data-add]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const sec = btn.dataset.add;
    pushHistory();
    if (!state()[sec]) state()[sec] = [];
    state()[sec].push({ title: 'New Item', sub: 'Organization / Venue', date: '2026', desc: '' });
    renderEditorList(sec);
    renderAll();
  });
});

Object.keys(TEXT_FIELDS).forEach((id) => {
  const inp = el(id);
  if (inp) inp.addEventListener('input', (e) => { state()[TEXT_FIELDS[id]] = e.target.value; renderAll(); });
});

if (el('mobEditBtn') && el('mobPreviewBtn')) {
  const setMobView = (mode) => {
    document.body.dataset.mobileView = mode;
    el('mobEditBtn').classList.toggle('active', mode === 'edit');
    el('mobPreviewBtn').classList.toggle('active', mode === 'preview');
    if (mode === 'preview') requestAnimationFrame(applyPreviewScale);
  };
  document.body.dataset.mobileView = 'edit';
  el('mobEditBtn').addEventListener('click', () => setMobView('edit'));
  el('mobPreviewBtn').addEventListener('click', () => setMobView('preview'));
}
window.addEventListener('resize', applyPreviewScale);

try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    const parsed = JSON.parse(saved);
    if (parsed.store) store = parsed.store;
    if (parsed.activeProfile) activeProfile = parsed.activeProfile;
  }
} catch {}
syncControlsFromState();
