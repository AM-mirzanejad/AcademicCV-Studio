const STORAGE_KEY = 'academiccv_studio_profiles_v3';

const DEFAULT_ORDER = ['education', 'experience', 'publications', 'projects', 'teaching', 'awards', 'references'];

const PROFILES = {
  phd: {
    lang: 'en', template: 'harvard', font: 'serif', density: 'balanced', accent: '#0f294a', zoom: '1', showPhoto: false, photoData: '',
    sectionOrder: [...DEFAULT_ORDER], hiddenSections: [],
    name: 'Amirhosein Mirzanejad',
    headline: 'AI Engineer & Researcher • Machine Learning & NLP (University of Tehran)',
    email: 'AM.mirzanejad@gmail.com', phone: '', location: 'Tehran, Iran',
    website: 'https://am-mirzanejad.github.io/university-of-tehran-thesis-generator/',
    github: 'https://github.com/AM-mirzanejad', linkedin: 'https://www.linkedin.com/in/am-mirzanejad',
    summary: 'AI & Software Engineer focused on Machine Learning, Deep Learning, and automated scientific & developer tooling.',
    education: [
      { title: 'B.Sc. / Graduate Studies in Software & AI Engineering', sub: 'University of Tehran', date: '2022 – Present', desc: 'Focus: Machine Learning, NLP, Automated Systems' },
    ],
    experience: [
      { title: 'Open-Source Maintainer & AI Engineer', sub: 'Tehran Thesis & RepoPulse', date: '2024 – Present', desc: 'Built zero-server A4 LaTeX studio for 29 faculties & Python AST security auditor (98/100 A+)' },
      { title: 'ML Researcher', sub: 'Clinical & Tabular ML Benchmarks', date: '2023 – Present', desc: 'Engineered stratified cross-validation pipelines achieving >0.82 ROC-AUC on cardiovascular risk datasets' },
    ],
    publications: [
      { title: 'Automated Multi-Faculty LaTeX & A4 Document Synthesis for Persian Academic Theses', sub: 'Technical Report / Open-Source', date: '2026', desc: 'https://github.com/AM-mirzanejad/university-of-tehran-thesis-generator' },
    ],
    projects: [
      { title: 'Tehran Thesis', sub: 'TypeScript • React • LaTeX', date: '2026', desc: 'Automated thesis platform for 29 University of Tehran faculties | https://am-mirzanejad.github.io/university-of-tehran-thesis-generator/' },
      { title: 'RepoPulse', sub: 'Python • AST • SARIF 2.1.0', date: '2026', desc: 'OpenSSF-inspired repository health & PR review engine | https://am-mirzanejad.github.io/RepoPulse/' },
      { title: 'ClinML Studio', sub: 'Python • NumPy • Scikit-Learn', date: '2026', desc: 'Clinical tabular ML benchmark & permutation explainability | https://github.com/AM-mirzanejad/ClinML-Studio' },
    ],
    teaching: [
      { title: 'Teaching Assistant — Machine Learning & Python Programming', sub: 'University of Tehran', date: '2024 – 2025', desc: 'Led weekly lab sessions, code reviews, and automated grading pipelines' },
    ],
    awards: [
      { title: 'Open-Source Portfolio — 4+ Production Web & CLI Platforms', sub: 'GitHub Community', date: '2026', desc: 'Automated CI/CD, GitHub Pages deployments, and zero-dependency tooling' },
    ],
    references: [
      { title: 'Available upon request', sub: 'Academic & Industry References', date: '—', desc: 'University of Tehran Faculty & Open-Source Collaborators' },
    ],
    languages: 'Persian (Native), English (Fluent — Technical & Academic)',
    skills: 'Python, PyTorch, TensorFlow, Scikit-Learn, TypeScript, React, LaTeX, Git, GitHub Actions, Docker',
  },
  industry: {
    lang: 'en', template: 'sidebar', font: 'sans', density: 'compact', accent: '#0369a1', zoom: '1', showPhoto: false, photoData: '',
    sectionOrder: ['experience', 'projects', 'skills', 'education', 'awards', 'publications', 'teaching', 'references'].filter((k) => DEFAULT_ORDER.includes(k)),
    hiddenSections: ['teaching', 'references'],
    name: 'Amirhosein Mirzanejad',
    headline: 'AI & Full-Stack Software Engineer • Python / TypeScript / ML',
    email: 'AM.mirzanejad@gmail.com', phone: '', location: 'Tehran, Iran',
    website: 'https://am-mirzanejad.github.io/RepoPulse/',
    github: 'https://github.com/AM-mirzanejad', linkedin: 'https://www.linkedin.com/in/am-mirzanejad',
    summary: 'Software & AI Engineer shipping production ML pipelines, AST static-analysis CLIs, and interactive TypeScript web applications.',
    education: [{ title: 'Software & AI Engineering', sub: 'University of Tehran', date: '2022 – Present', desc: 'Machine Learning & Distributed Systems' }],
    experience: [
      { title: 'Lead Creator — Tehran Thesis & RepoPulse', sub: 'Open-Source', date: '2024 – Present', desc: 'Shipped 4 live web platforms, Python CLI tools, and automated GitHub Actions pipelines' },
    ],
    publications: [],
    projects: [
      { title: 'RepoPulse', sub: 'Python • CLI • GitHub Actions', date: '2026', desc: 'Zero-dependency security & AST complexity auditor (98/100 A+)' },
      { title: 'ClinML Studio', sub: 'Python • NumPy • Pandas', date: '2026', desc: 'Stratified 5-fold clinical ML benchmarking & ROC-AUC explainability' },
      { title: 'AI Research Radar', sub: 'Python • HF & arXiv APIs', date: '2026', desc: 'Automated daily ML paper tracker with BibTeX & RSS' },
    ],
    teaching: [],
    awards: [],
    references: [],
    languages: 'Persian (Native), English (Fluent)',
    skills: 'Python, TypeScript, React, PyTorch, Scikit-Learn, FastAPI, GitHub Actions, LaTeX, Docker',
  },
  persian: {
    lang: 'fa', template: 'academic', font: 'auto', density: 'balanced', accent: '#0f294a', zoom: '1', showPhoto: false, photoData: '',
    sectionOrder: [...DEFAULT_ORDER], hiddenSections: [],
    name: 'امیرحسین میرزانژاد',
    headline: 'مهندس هوش مصنوعی و نرم‌افزار • دانشگاه تهران',
    email: 'AM.mirzanejad@gmail.com', phone: '', location: 'تهران، ایران',
    website: 'https://am-mirzanejad.github.io/university-of-tehran-thesis-generator/',
    github: 'https://github.com/AM-mirzanejad', linkedin: 'https://www.linkedin.com/in/am-mirzanejad',
    summary: 'پژوهشگر و مهندس یادگیری ماشین، یادگیری عمیق و توسعه‌دهندهٔ سامانه‌های متن‌باز دانشگاهی و ابزارهای تحلیل کد.',
    education: [{ title: 'مهندسی نرم‌افزار و هوش مصنوعی', sub: 'دانشگاه تهران', date: '۱۴۰۱ – اکنون', desc: 'تمرکز: یادگیری ماشین، پردازش زبان طبیعی و مهندسی سیستم‌ها' }],
    experience: [
      { title: 'توسعه‌دهنده و نگه‌دارنده متن‌باز', sub: 'تهران تز و RepoPulse', date: '۱۴۰۳ – اکنون', desc: 'طراحی استودیوی آنلاین پایان‌نامه برای ۲۹ دانشکده و ابزار تحلیل امنیت کد' },
    ],
    publications: [{ title: 'سامانه خودکار تولید و ویرایش استاندارد پایان‌نامه‌های دانشگاهی در مرورگر', sub: 'گزارش فنی', date: '۱۴۰۵', desc: 'https://github.com/AM-mirzanejad/university-of-tehran-thesis-generator' }],
    projects: [
      { title: 'تهران تز (Tehran Thesis)', sub: 'TypeScript • React • LaTeX', date: '۱۴۰۵', desc: 'سامانه جامع ساخت پایان‌نامه برای ۲۹ دانشکده دانشگاه تهران' },
      { title: 'RepoPulse', sub: 'Python • AST • SARIF', date: '۱۴۰۵', desc: 'ابزار ممیزی سلامت، امنیت و ریویوی خودکار Pull Request' },
    ],
    teaching: [{ title: 'دستیار آموزشی یادگیری ماشین و پایتون', sub: 'دانشگاه تهران', date: '۱۴۰۳ – ۱۴۰۴', desc: 'برگزاری حل‌تمرین و راهنمایی پروژه‌های دانشجویی' }],
    awards: [{ title: 'توسعه ۴+ پلتفرم متن‌باز فعال با استقرار خودکار CI/CD', sub: 'گیت‌هاب', date: '۱۴۰۵', desc: 'ابزارهای دانشگاهی و مهندسی نرم‌افزار' }],
    references: [{ title: 'در صورت درخواست ارائه می‌شود', sub: 'اساتید و همکاران پژوهشی', date: '—', desc: 'دانشگاه تهران' }],
    languages: 'فارسی (زبان مادری)، انگلیسی (مسلط — نگارش علمی و فنی)',
    skills: 'Python, PyTorch, TensorFlow, Scikit-Learn, TypeScript, React, LaTeX, Git, GitHub Actions',
  },
};

const LABELS = {
  en: { summary: 'Summary', education: 'Education', experience: 'Research & Experience', publications: 'Publications', projects: 'Selected Projects', teaching: 'Teaching & Mentoring', awards: 'Honors & Certifications', references: 'References', languages: 'Languages', skills: 'Technical Skills', contact: 'Contact' },
  fa: { summary: 'خلاصه پژوهشی و حرفه‌ای', education: 'تحصیلات', experience: 'سوابق پژوهشی و کاری', publications: 'انتشارات و مقالات', projects: 'پروژه‌های منتخب', teaching: 'سوابق تدریس و منتورینگ', awards: 'افتخارات و گواهینامه‌ها', references: 'معرف‌ها', languages: 'زبان‌ها', skills: 'مهارت‌های فنی', contact: 'اطلاعات تماس' },
};

const LIST_IDS = { education: 'listEducation', experience: 'listExperience', publications: 'listPublications', projects: 'listProjects', teaching: 'listTeaching', awards: 'listAwards', references: 'listReferences' };
const TEXT_IDS = ['Name', 'Headline', 'Email', 'Phone', 'Location', 'Website', 'Github', 'Linkedin', 'Summary', 'Languages', 'Skills'];

let activeProfile = 'phd';
let store = structuredClone(PROFILES);

function state() { return store[activeProfile]; }
function el(tag, cls, text) { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; }
function saveLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ activeProfile, store })); } catch {} }

function renderSectionOrder() {
  const s = state();
  const L = LABELS[s.lang] || LABELS.en;
  const wrap = document.getElementById('sectionOrderList');
  wrap.replaceChildren(
    ...s.sectionOrder.map((key, idx) => {
      const row = el('div', 'order-row');
      const hidden = s.hiddenSections.includes(key);
      const left = el('label', 'toggle-lbl');
      const chk = el('input'); chk.type = 'checkbox'; chk.checked = !hidden;
      chk.onchange = () => {
        if (chk.checked) s.hiddenSections = s.hiddenSections.filter((x) => x !== key);
        else s.hiddenSections.push(key);
        renderAll();
      };
      left.append(chk, el('span', '', L[key] || key));
      const btns = el('div', 'item-actions');
      const up = el('button', 'mini-btn', '▲'); up.type = 'button';
      up.onclick = () => { if (idx > 0) { [s.sectionOrder[idx - 1], s.sectionOrder[idx]] = [s.sectionOrder[idx], s.sectionOrder[idx - 1]]; renderSectionOrder(); renderAll(); } };
      const dn = el('button', 'mini-btn', '▼'); dn.type = 'button';
      dn.onclick = () => { if (idx < s.sectionOrder.length - 1) { [s.sectionOrder[idx + 1], s.sectionOrder[idx]] = [s.sectionOrder[idx], s.sectionOrder[idx + 1]]; renderSectionOrder(); renderAll(); } };
      btns.append(up, dn);
      row.append(left, btns);
      return row;
    }),
  );
}

function renderEditorList(secKey) {
  const s = state();
  const container = document.getElementById(LIST_IDS[secKey]);
  const items = s[secKey] || [];
  container.replaceChildren(
    ...items.map((item, idx) => {
      const card = el('div', 'item-card');
      const actions = el('div', 'item-actions');
      const up = el('button', 'mini-btn', '▲'); up.type = 'button';
      up.onclick = () => { if (idx > 0) { [items[idx - 1], items[idx]] = [items[idx], items[idx - 1]]; renderEditorList(secKey); renderAll(); } };
      const dn = el('button', 'mini-btn', '▼'); dn.type = 'button';
      dn.onclick = () => { if (idx < items.length - 1) { [items[idx + 1], items[idx]] = [items[idx], items[idx + 1]]; renderEditorList(secKey); renderAll(); } };
      const del = el('button', 'mini-btn del', '✕'); del.type = 'button';
      del.onclick = () => { items.splice(idx, 1); renderEditorList(secKey); renderAll(); };
      actions.append(up, dn, del);

      const tIn = el('input'); tIn.type = 'text'; tIn.placeholder = 'Title / Role / Degree'; tIn.value = item.title || '';
      tIn.oninput = (e) => { item.title = e.target.value; renderAll(); };
      const row = el('div', 'grid2');
      const sIn = el('input'); sIn.type = 'text'; sIn.placeholder = 'Org / Venue / Stack'; sIn.value = item.sub || '';
      sIn.oninput = (e) => { item.sub = e.target.value; renderAll(); };
      const dIn = el('input'); dIn.type = 'text'; dIn.placeholder = 'Year(s)'; dIn.value = item.date || '';
      dIn.oninput = (e) => { item.date = e.target.value; renderAll(); };
      row.append(sIn, dIn);
      const descIn = el('textarea'); descIn.rows = 2; descIn.placeholder = 'Details / Impact / URL'; descIn.value = item.desc || '';
      descIn.oninput = (e) => { item.desc = e.target.value; renderAll(); };
      card.append(actions, tIn, row, descIn);
      return card;
    }),
  );
}

function syncControlsFromState() {
  const s = state();
  document.getElementById('profileSelect').value = activeProfile;
  document.getElementById('langSelect').value = s.lang || 'en';
  document.getElementById('templateSelect').value = s.template || 'academic';
  document.getElementById('fontSelect').value = s.font || 'auto';
  document.getElementById('densitySelect').value = s.density || 'balanced';
  document.getElementById('zoomSelect').value = s.zoom || '1';
  document.getElementById('accentPicker').value = s.accent || '#0f294a';
  document.getElementById('showPhoto').checked = Boolean(s.showPhoto);
  TEXT_IDS.forEach((f) => { document.getElementById('f' + f).value = s[f.toLowerCase()] || ''; });
  renderSectionOrder();
  Object.keys(LIST_IDS).forEach(renderEditorList);
  renderAll();
}

function buildSectionBlock(title, items) {
  const sec = el('section', 'cv-section');
  sec.appendChild(el('h3', '', title));
  const bodyWrap = el('div');
  items.forEach((it) => {
    const box = el('div', 'cv-item');
    const head = el('div', 'cv-item-head');
    head.append(el('span', '', it.title || ''), el('span', '', it.date || ''));
    box.appendChild(head);
    if (it.sub) box.appendChild(el('div', 'cv-item-sub', it.sub));
    if (it.desc) box.appendChild(el('div', 'cv-item-desc', it.desc));
    bodyWrap.appendChild(box);
  });
  sec.appendChild(bodyWrap);
  return sec;
}

function computeAtsScore() {
  const s = state();
  let score = 0;
  const tips = [];
  if (s.name && s.email) score += 20; else tips.push('Add your full name and email.');
  if (s.github || s.linkedin || s.website) score += 15; else tips.push('Add GitHub, LinkedIn, or website link.');
  if ((s.summary || '').length >= 40) score += 15; else tips.push('Write a concise 2-3 line summary.');
  if ((s.education || []).length >= 1) score += 15; else tips.push('Add at least one Education entry.');
  if ((s.experience || []).length + (s.projects || []).length >= 3) score += 20; else tips.push('Add 3+ Experience/Project items.');
  if (/\d+%|\d+\+|ROC-AUC|0\.\d+|\d{2,}/.test(JSON.stringify(s))) score += 15; else tips.push('Quantify achievements with numbers/metrics.');

  const pill = document.getElementById('atsScoreBadge');
  const fill = document.getElementById('atsMeterFill');
  pill.textContent = `${score}/100`;
  fill.style.width = `${score}%`;
  fill.style.background = score >= 85 ? '#22c55e' : score >= 65 ? '#f59e0b' : '#ef4444';
  const tipsEl = document.getElementById('atsTips');
  tipsEl.replaceChildren(...(tips.length ? tips.map((t) => el('li', '', t)) : [el('li', '', '✅ Strong academic & ATS readiness!')]));
}

function renderCv() {
  const s = state();
  const L = LABELS[s.lang] || LABELS.en;
  const sheet = document.getElementById('cvSheet');
  sheet.dir = s.lang === 'fa' ? 'rtl' : 'ltr';
  sheet.style.setProperty('--cv-accent', s.accent || '#0f294a');
  const fontCls = s.font && s.font !== 'auto' ? `font-${s.font}` : '';
  sheet.className = `cv-sheet template-${s.template} density-${s.density} ${fontCls}`;
  document.getElementById('zoomStage').style.transform = `scale(${s.zoom || '1'})`;

  const skillsArr = (s.skills || '').split(',').map((x) => x.trim()).filter(Boolean);
  const contacts = [s.email, s.phone, s.location, s.website, s.github, s.linkedin].filter(Boolean);

  const visibleSections = s.sectionOrder
    .filter((k) => !s.hiddenSections.includes(k) && (s[k] || []).length > 0)
    .map((k) => buildSectionBlock(L[k], s[k]));

  if (s.template === 'sidebar' || s.template === 'sidebar-right') {
    const side = el('aside', 'cv-sidebar');
    if (s.showPhoto && s.photoData) {
      const img = el('img', 'cv-photo'); img.src = s.photoData; img.alt = s.name;
      side.appendChild(img);
    }
    const cSec = el('div'); cSec.appendChild(el('h3', '', L.contact));
    contacts.forEach((c) => cSec.appendChild(el('p', '', c)));
    side.appendChild(cSec);

    if (skillsArr.length) {
      const sSec = el('div'); sSec.appendChild(el('h3', '', L.skills));
      const wrap = el('div', 'cv-skills');
      skillsArr.forEach((sk) => wrap.appendChild(el('span', 'cv-skill', sk)));
      sSec.appendChild(wrap);
      side.appendChild(sSec);
    }
    if (s.languages) {
      const lSec = el('div'); lSec.appendChild(el('h3', '', L.languages));
      lSec.appendChild(el('p', '', s.languages));
      side.appendChild(lSec);
    }

    const mainCol = el('div', 'cv-main');
    const hdr = el('div', 'cv-header');
    const hText = el('div');
    hText.append(el('h2', '', s.name || 'Your Name'));
    if (s.headline) hText.appendChild(el('div', 'cv-headline', s.headline));
    hdr.appendChild(hText);
    mainCol.appendChild(hdr);
    if ((s.summary || '').trim()) {
      const sumSec = el('section', 'cv-section');
      sumSec.append(el('h3', '', L.summary), el('p', 'cv-item-desc', s.summary.trim()));
      mainCol.appendChild(sumSec);
    }
    visibleSections.forEach((sec) => mainCol.appendChild(sec));
    sheet.replaceChildren(...(s.template === 'sidebar-right' ? [mainCol, side] : [side, mainCol]));
    return;
  }

  const hdr = el('div', 'cv-header');
  const leftHdr = el('div');
  leftHdr.appendChild(el('h2', '', s.name || 'Your Name'));
  if (s.headline) leftHdr.appendChild(el('div', 'cv-headline', s.headline));
  const cRow = el('div', 'cv-contact');
  contacts.forEach((c) => cRow.appendChild(el('span', '', c)));
  leftHdr.appendChild(cRow);
  hdr.appendChild(leftHdr);
  if (s.showPhoto && s.photoData) {
    const img = el('img', 'cv-photo'); img.src = s.photoData; img.alt = s.name;
    hdr.appendChild(img);
  }

  const blocks = [hdr];
  if ((s.summary || '').trim()) {
    const sumSec = el('section', 'cv-section');
    sumSec.append(el('h3', '', L.summary), el('p', 'cv-item-desc', s.summary.trim()));
    blocks.push(sumSec);
  }
  blocks.push(...visibleSections);

  if (skillsArr.length) {
    const skSec = el('section', 'cv-section');
    skSec.appendChild(el('h3', '', L.skills));
    const wrap = el('div', 'cv-skills');
    skillsArr.forEach((sk) => wrap.appendChild(el('span', 'cv-skill', sk)));
    skSec.appendChild(wrap);
    blocks.push(skSec);
  }
  if (s.languages) {
    const lSec = el('section', 'cv-section');
    lSec.append(el('h3', '', L.languages), el('p', 'cv-item-desc', s.languages));
    blocks.push(lSec);
  }
  sheet.replaceChildren(...blocks);
}

function renderAll() { renderCv(); computeAtsScore(); saveLocal(); }
function escapeLatex(str) { return String(str || '').replace(/([#$%&_{}])/g, '\\$1'); }

function buildLatexSource() {
  const s = state();
  const L = LABELS[s.lang] || LABELS.en;
  const isFa = s.lang === 'fa';
  const lines = [
    '\\documentclass[11pt,a4paper]{article}',
    '\\usepackage[margin=1.5cm]{geometry}',
    '\\usepackage[hidelinks]{hyperref}',
    ...(isFa ? ['\\usepackage{xepersian}', '\\settextfont{XB Niloofar}'] : []),
    '\\pagestyle{empty}',
    '\\begin{document}',
    `\\begin{center}\\textbf{\\LARGE ${escapeLatex(s.name)}}\\\\[4pt]`,
    `${escapeLatex(s.headline)}\\\\[4pt]`,
    `\\small ${[s.email, s.location, s.github, s.linkedin].filter(Boolean).map(escapeLatex).join(' $\\cdot$ ')}\\end{center}`,
  ];
  if ((s.summary || '').trim()) lines.push(`\\section*{${escapeLatex(L.summary)}}`, escapeLatex(s.summary.trim()));
  s.sectionOrder.filter((k) => !s.hiddenSections.includes(k)).forEach((k) => {
    const arr = s[k] || [];
    if (!arr.length) return;
    lines.push(`\\section*{${escapeLatex(L[k])}}`, '\\begin{itemize}');
    arr.forEach((it) => lines.push(`  \\item \\textbf{${escapeLatex(it.title)}} (${escapeLatex(it.date)}) — ${escapeLatex(it.sub)}: ${escapeLatex(it.desc)}`));
    lines.push('\\end{itemize}');
  });
  if (s.skills) lines.push(`\\section*{${escapeLatex(L.skills)}}`, escapeLatex(s.skills));
  if (s.languages) lines.push(`\\section*{${escapeLatex(L.languages)}}`, escapeLatex(s.languages));
  lines.push('\\end{document}');
  return lines.join('\n');
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; a.click();
}

async function importFromGithub() {
  const user = document.getElementById('ghUser').value.trim();
  const status = document.getElementById('importStatus');
  if (!user) return;
  status.textContent = 'Fetching GitHub profile & repositories...';
  try {
    const [uRes, rRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(user)}`),
      fetch(`https://api.github.com/users/${encodeURIComponent(user)}/repos?sort=stars&per_page=8`),
    ]);
    if (!uRes.ok) throw new Error('GitHub user not found or API rate-limited.');
    const u = await uRes.json();
    const repos = rRes.ok ? await rRes.json() : [];
    const topRepos = repos.filter((r) => !r.fork && r.name !== user).slice(0, 4).map((r) => ({
      title: r.name, sub: r.language || 'Open-Source', date: String(r.updated_at || '').slice(0, 4), desc: `${r.description || 'Repository'} | ${r.html_url}`,
    }));
    const langs = [...new Set(repos.map((r) => r.language).filter(Boolean))];
    const s = state();
    s.name = u.name || u.login;
    if (u.location) s.location = u.location;
    s.github = u.html_url;
    if (u.bio) s.summary = u.bio;
    if (topRepos.length) s.projects = topRepos;
    if (langs.length) s.skills = langs.join(', ');
    syncControlsFromState();
    status.textContent = `Imported ${topRepos.length} repositories from @${u.login}.`;
  } catch (err) { status.textContent = err.message; }
}

async function importFromOrcid() {
  const orcid = document.getElementById('orcidInput').value.trim();
  const status = document.getElementById('importStatus');
  if (!orcid) return;
  status.textContent = 'Fetching ORCID works...';
  try {
    const res = await fetch(`https://pub.orcid.org/v3.0/${encodeURIComponent(orcid)}/works`, { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error('ORCID record not found.');
    const data = await res.json();
    const groups = (data.group || []).slice(0, 5);
    let added = 0;
    groups.forEach((g) => {
      const ws = g['work-summary'] && g['work-summary'][0];
      const title = ws && ws.title && ws.title.title && ws.title.title.value;
      const year = (ws && ws['publication-date'] && ws['publication-date'].year && ws['publication-date'].year.value) || '';
      const venue = (ws && ws['journal-title'] && ws['journal-title'].value) || 'ORCID Work';
      if (title) { state().publications.unshift({ title, sub: venue, date: year, desc: `https://orcid.org/${orcid}` }); added += 1; }
    });
    syncControlsFromState();
    status.textContent = `Imported ${added} publication(s) from ORCID.`;
  } catch (err) { status.textContent = err.message; }
}

async function importFromDoi() {
  const doi = document.getElementById('doiInput').value.trim().replace(/^https?:\/\/doi\.org\//i, '');
  const status = document.getElementById('importStatus');
  if (!doi) return;
  status.textContent = 'Resolving DOI via Crossref...';
  try {
    const res = await fetch(`https://api.crossref.org/works/${encodeURIComponent(doi)}`);
    if (!res.ok) throw new Error('DOI not found on Crossref.');
    const w = (await res.json()).message || {};
    const title = (w.title && w.title[0]) || doi;
    const venue = (w['container-title'] && w['container-title'][0]) || w.publisher || 'Publication';
    const year = String((w.issued && w.issued['date-parts'] && w.issued['date-parts'][0][0]) || '');
    state().publications.unshift({ title, sub: venue, date: year, desc: `https://doi.org/${doi}` });
    document.getElementById('doiInput').value = '';
    syncControlsFromState();
    status.textContent = `Added publication: ${title.slice(0, 48)}...`;
  } catch (err) { status.textContent = err.message; }
}

function importFromBibtex() {
  const raw = document.getElementById('bibInput').value.trim();
  const status = document.getElementById('importStatus');
  if (!raw) return;
  const grab = (field) => { const m = raw.match(new RegExp(`${field}\\s*=\\s*[{\"']([^}\"']+)[}\"']`, 'i')); return m ? m[1].trim() : ''; };
  const title = grab('title');
  if (!title) { status.textContent = 'Could not find a title={...} field in BibTeX.'; return; }
  state().publications.unshift({ title, sub: grab('journal') || grab('booktitle') || 'Preprint', date: grab('year'), desc: grab('url') });
  document.getElementById('bibInput').value = '';
  syncControlsFromState();
  status.textContent = `Parsed BibTeX entry: ${title.slice(0, 48)}...`;
}

function updateCoverLetterPreview() {
  const s = state();
  const rec = document.getElementById('clRecipient').value.trim();
  const org = document.getElementById('clOrg').value.trim();
  const role = document.getElementById('clRole').value.trim();
  const topProj = (s.projects[0] && s.projects[0].title) || 'my open-source research';
  document.getElementById('clPreview').value =
    `Dear ${rec},\n\n` +
    `I am writing to express my strong interest in the ${role} at ${org}. ` +
    `${s.summary}\n\n` +
    `Through my work on ${topProj} and related engineering projects, I have developed deep expertise in ${s.skills.split(',').slice(0, 5).join(', ')}. ` +
    `I would welcome the opportunity to contribute to your group and discuss how my background aligns with your research goals.\n\n` +
    `Sincerely,\n${s.name}\n${s.email} | ${s.github}`;
}

// Event Wiring
document.getElementById('profileSelect').addEventListener('change', (e) => { activeProfile = e.target.value; syncControlsFromState(); });
document.getElementById('langSelect').addEventListener('change', (e) => { state().lang = e.target.value; renderSectionOrder(); renderAll(); });
document.getElementById('templateSelect').addEventListener('change', (e) => { state().template = e.target.value; renderAll(); });
document.getElementById('fontSelect').addEventListener('change', (e) => { state().font = e.target.value; renderAll(); });
document.getElementById('densitySelect').addEventListener('change', (e) => { state().density = e.target.value; renderAll(); });
document.getElementById('zoomSelect').addEventListener('change', (e) => { state().zoom = e.target.value; renderAll(); });
document.getElementById('accentPicker').addEventListener('input', (e) => { state().accent = e.target.value; renderAll(); });
document.getElementById('swatches').addEventListener('click', (e) => {
  const btn = e.target.closest('.swatch');
  if (!btn) return;
  state().accent = btn.dataset.color;
  document.getElementById('accentPicker').value = btn.dataset.color;
  renderAll();
});
document.getElementById('showPhoto').addEventListener('change', (e) => { state().showPhoto = e.target.checked; renderAll(); });
document.getElementById('photoInput').addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => { state().photoData = String(reader.result || ''); state().showPhoto = true; syncControlsFromState(); };
  reader.readAsDataURL(file);
});

document.getElementById('btnImportGh').addEventListener('click', importFromGithub);
document.getElementById('btnImportOrcid').addEventListener('click', importFromOrcid);
document.getElementById('btnImportDoi').addEventListener('click', importFromDoi);
document.getElementById('btnImportBib').addEventListener('click', importFromBibtex);
document.getElementById('btnPrintPdf').addEventListener('click', () => window.print());
document.getElementById('btnExportTex').addEventListener('click', () => downloadFile('academic-cv.tex', buildLatexSource(), 'text/plain;charset=utf-8'));
document.getElementById('btnExportDoc').addEventListener('click', () => downloadFile('academic-cv.doc', `<!doctype html><html><head><meta charset="utf-8"></head><body>${document.getElementById('cvSheet').outerHTML}</body></html>`, 'application/msword'));
document.getElementById('btnExportJson').addEventListener('click', () => downloadFile('academic-cv.json', JSON.stringify(state(), null, 2), 'application/json'));
document.getElementById('importJsonInput').addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  store[activeProfile] = JSON.parse(await file.text());
  syncControlsFromState();
});

document.getElementById('btnCoverLetter').addEventListener('click', () => { updateCoverLetterPreview(); document.getElementById('coverModal').hidden = false; });
document.getElementById('btnCloseCover').addEventListener('click', () => { document.getElementById('coverModal').hidden = true; });
['clRecipient', 'clOrg', 'clRole'].forEach((id) => document.getElementById(id).addEventListener('input', updateCoverLetterPreview));
document.getElementById('btnCopyCover').addEventListener('click', () => navigator.clipboard.writeText(document.getElementById('clPreview').value));
document.getElementById('btnExportCoverTex').addEventListener('click', () => {
  const body = escapeLatex(document.getElementById('clPreview').value).replace(/\n/g, '\\\\\n');
  downloadFile('cover-letter.tex', `\\documentclass[11pt,a4paper]{article}\n\\usepackage[margin=2cm]{geometry}\n\\begin{document}\n${body}\n\\end{document}`, 'text/plain;charset=utf-8');
});

document.querySelectorAll('[data-add]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const sec = btn.dataset.add;
    state()[sec].push({ title: 'New Item', sub: 'Organization / Venue', date: '2026', desc: '' });
    renderEditorList(sec);
    renderAll();
  });
});

TEXT_IDS.forEach((f) => {
  document.getElementById('f' + f).addEventListener('input', (e) => { state()[f.toLowerCase()] = e.target.value; renderAll(); });
});

try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    const parsed = JSON.parse(saved);
    if (parsed.store) store = parsed.store;
    if (parsed.activeProfile) activeProfile = parsed.activeProfile;
  }
} catch {}
syncControlsFromState();
