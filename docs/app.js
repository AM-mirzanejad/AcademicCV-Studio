const SAMPLES = {
  en: {
    name: 'Amirhosein Mirzanejad',
    headline: 'AI Engineer • Machine Learning & Full-Stack Systems (University of Tehran)',
    email: 'AM.mirzanejad@gmail.com',
    location: 'Tehran, Iran',
    github: 'https://github.com/AM-mirzanejad',
    linkedin: 'https://www.linkedin.com/in/am-mirzanejad',
    summary:
      'AI & Software Engineer focused on Machine Learning, Deep Learning, and building production-grade open-source academic and developer tools.',
    education:
      'B.Sc. / Graduate Studies in Software & AI Engineering | University of Tehran | 2022 – Present | Focus: ML, NLP & Systems',
    experience:
      'Open-Source Maintainer & AI Engineer | Tehran Thesis & RepoPulse | 2024 – Present | Built zero-server A4 LaTeX studio & Python AST security auditor\nML Researcher | Clinical & Tabular ML Benchmarks | 2023 – Present | Developed predictive pipelines for cardiovascular & stroke risk',
    publications:
      'Automated Multi-Faculty LaTeX & A4 Document Synthesis for Persian Academic Theses | Preprint / Technical Report | 2026 | https://github.com/AM-mirzanejad/university-of-tehran-thesis-generator',
    projects:
      'Tehran Thesis | TypeScript, React, LaTeX | Automated thesis platform for 29 University of Tehran faculties | https://am-mirzanejad.github.io/university-of-tehran-thesis-generator/\nRepoPulse | Python, AST, SARIF | Zero-dependency repository health & PR review engine | https://am-mirzanejad.github.io/RepoPulse/\nAI Research Radar | Python, HF & arXiv APIs | Daily trending paper aggregator with BibTeX & RSS | https://am-mirzanejad.github.io/ai-research-radar/',
    skills: 'Python, PyTorch, TensorFlow, Scikit-Learn, TypeScript, React, LaTeX, Git, GitHub Actions, Docker',
  },
  fa: {
    name: 'امیرحسین میرزانژاد',
    headline: 'مهندس هوش مصنوعی و نرم‌افزار • دانشگاه تهران',
    email: 'AM.mirzanejad@gmail.com',
    location: 'تهران، ایران',
    github: 'https://github.com/AM-mirzanejad',
    linkedin: 'https://www.linkedin.com/in/am-mirzanejad',
    summary:
      'پژوهشگر و توسعه‌دهنده سیستم‌های یادگیری ماشین، یادگیری عمیق و ابزارهای متن‌باز دانشگاهی و مهندسی نرم‌افزار.',
    education:
      'مهندسی نرم‌افزار و هوش مصنوعی | دانشگاه تهران | ۱۴۰۱ تا کنون | تمرکز بر یادگیری ماشین و سیستم‌های هوشمند',
    experience:
      'توسعه‌دهنده و نگه‌دارنده متن‌باز | سامانه تهران تز و RepoPulse | ۱۴۰۳ تا کنون | طراحی استودیوی آنلاین پایان‌نامه و ابزار تحلیل امنیت کد\nپژوهشگر یادگیری ماشین | پروژه‌های پیش‌بینی بالینی | ۱۴۰۲ تا کنون | مدل‌سازی ریسک بیماری‌های قلبی و سکته با Scikit-Learn',
    publications:
      'سامانه خودکار تولید و ویرایش استاندارد پایان‌نامه‌های دانشگاهی در مرورگر | گزارش فنی | ۱۴۰۵ | https://github.com/AM-mirzanejad/university-of-tehran-thesis-generator',
    projects:
      'تهران تز (Tehran Thesis) | TypeScript, React, LaTeX | سامانه جامع ساخت پایان‌نامه برای ۲۹ دانشکده دانشگاه تهران | https://am-mirzanejad.github.io/university-of-tehran-thesis-generator/\nRepoPulse | Python, AST, SARIF | ابزار ممیزی سلامت، امنیت و ریویوی خودکار Pull Request | https://am-mirzanejad.github.io/RepoPulse/',
    skills: 'Python, PyTorch, TensorFlow, Scikit-Learn, TypeScript, React, LaTeX, Git, GitHub Actions',
  },
};

const LABELS = {
  en: {
    summary: 'Research & Professional Summary',
    education: 'Education',
    experience: 'Research & Experience',
    publications: 'Publications',
    projects: 'Selected Projects',
    skills: 'Technical Skills',
  },
  fa: {
    summary: 'خلاصه پژوهشی و حرفه‌ای',
    education: 'تحصیلات',
    experience: 'سوابق پژوهشی و کاری',
    publications: 'انتشارات و مقالات',
    projects: 'پروژه‌های منتخب',
    skills: 'مهارت‌های فنی',
  },
};

const fields = ['Name', 'Headline', 'Email', 'Location', 'Github', 'Linkedin', 'Summary', 'Education', 'Experience', 'Publications', 'Projects', 'Skills'];

function getState() {
  const s = {
    lang: document.getElementById('langSelect').value,
    template: document.getElementById('templateSelect').value,
  };
  fields.forEach((f) => {
    s[f.toLowerCase()] = document.getElementById('f' + f).value;
  });
  return s;
}

function setState(data) {
  fields.forEach((f) => {
    const key = f.toLowerCase();
    if (typeof data[key] === 'string') {
      document.getElementById('f' + f).value = data[key];
    }
  });
  renderCv();
}

function parsePipeLines(raw) {
  return raw
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => l.split('|').map((p) => p.trim()));
}

function makeEl(tag, cls, text) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text !== undefined) el.textContent = text;
  return el;
}

function buildSection(title, childNodes) {
  const sec = makeEl('section', 'cv-section');
  sec.appendChild(makeEl('h3', '', title));
  childNodes.forEach((n) => sec.appendChild(n));
  return sec;
}

function renderCv() {
  const s = getState();
  const L = LABELS[s.lang] || LABELS.en;
  const sheet = document.getElementById('cvSheet');
  sheet.dir = s.lang === 'fa' ? 'rtl' : 'ltr';
  sheet.className = `cv-sheet template-${s.template}`;

  const header = makeEl('div', 'cv-header');
  header.appendChild(makeEl('h2', '', s.name || 'Your Name'));
  if (s.headline) header.appendChild(makeEl('div', 'cv-headline', s.headline));
  const contact = makeEl('div', 'cv-contact');
  [s.email, s.location, s.github, s.linkedin].filter(Boolean).forEach((c) => {
    contact.appendChild(makeEl('span', '', c));
  });
  header.appendChild(contact);

  const nodes = [header];

  if (s.summary.trim()) {
    nodes.push(buildSection(L.summary, [makeEl('p', 'cv-item-desc', s.summary.trim())]));
  }

  const edu = parsePipeLines(s.education);
  if (edu.length) {
    nodes.push(
      buildSection(
        L.education,
        edu.map(([deg, inst, yrs, note]) => {
          const item = makeEl('div', 'cv-item');
          const head = makeEl('div', 'cv-item-head');
          head.append(makeEl('span', '', deg || ''), makeEl('span', '', yrs || ''));
          item.appendChild(head);
          if (inst) item.appendChild(makeEl('div', 'cv-item-sub', inst));
          if (note) item.appendChild(makeEl('div', 'cv-item-desc', note));
          return item;
        }),
      ),
    );
  }

  const exp = parsePipeLines(s.experience);
  if (exp.length) {
    nodes.push(
      buildSection(
        L.experience,
        exp.map(([role, org, yrs, desc]) => {
          const item = makeEl('div', 'cv-item');
          const head = makeEl('div', 'cv-item-head');
          head.append(makeEl('span', '', role || ''), makeEl('span', '', yrs || ''));
          item.appendChild(head);
          if (org) item.appendChild(makeEl('div', 'cv-item-sub', org));
          if (desc) item.appendChild(makeEl('div', 'cv-item-desc', desc));
          return item;
        }),
      ),
    );
  }

  const pubs = parsePipeLines(s.publications);
  if (pubs.length) {
    nodes.push(
      buildSection(
        L.publications,
        pubs.map(([title, venue, yr, url]) => {
          const item = makeEl('div', 'cv-item');
          const head = makeEl('div', 'cv-item-head');
          head.append(makeEl('span', '', title || ''), makeEl('span', '', yr || ''));
          item.appendChild(head);
          if (venue || url) item.appendChild(makeEl('div', 'cv-item-desc', [venue, url].filter(Boolean).join(' • ')));
          return item;
        }),
      ),
    );
  }

  const projs = parsePipeLines(s.projects);
  if (projs.length) {
    nodes.push(
      buildSection(
        L.projects,
        projs.map(([name, stack, desc, url]) => {
          const item = makeEl('div', 'cv-item');
          const head = makeEl('div', 'cv-item-head');
          head.append(makeEl('span', '', name || ''), makeEl('span', '', stack || ''));
          item.appendChild(head);
          if (desc) item.appendChild(makeEl('div', 'cv-item-desc', desc));
          if (url) item.appendChild(makeEl('div', 'cv-item-desc', url));
          return item;
        }),
      ),
    );
  }

  const skills = s.skills.split(',').map((x) => x.trim()).filter(Boolean);
  if (skills.length) {
    const wrap = makeEl('div', 'cv-skills');
    skills.forEach((sk) => wrap.appendChild(makeEl('span', 'cv-skill', sk)));
    nodes.push(buildSection(L.skills, [wrap]));
  }

  sheet.replaceChildren(...nodes);
}

function escapeLatex(str) {
  return String(str || '').replace(/([#$%&_{}])/g, '\\$1');
}

function buildLatexSource(s) {
  const L = LABELS[s.lang] || LABELS.en;
  const isFa = s.lang === 'fa';
  const lines = [
    '\\documentclass[11pt,a4paper]{article}',
    '\\usepackage[margin=1.6cm]{geometry}',
    '\\usepackage[hidelinks]{hyperref}',
    ...(isFa ? ['\\usepackage{xepersian}', '\\settextfont{XB Niloofar}'] : []),
    '\\pagestyle{empty}',
    '\\begin{document}',
    `\\begin{center}\\textbf{\\LARGE ${escapeLatex(s.name)}}\\\\[4pt]`,
    `${escapeLatex(s.headline)}\\\\[4pt]`,
    `\\small ${[s.email, s.location, s.github].filter(Boolean).map(escapeLatex).join(' $\\cdot$ ')}\\end{center}`,
  ];
  if (s.summary.trim()) {
    lines.push(`\\section*{${escapeLatex(L.summary)}}`, escapeLatex(s.summary.trim()));
  }
  const addItems = (title, raw) => {
    const rows = parsePipeLines(raw);
    if (!rows.length) return;
    lines.push(`\\section*{${escapeLatex(title)}}`, '\\begin{itemize}');
    rows.forEach((r) => lines.push(`  \\item \\textbf{${escapeLatex(r[0])}} — ${r.slice(1).map(escapeLatex).join(', ')}`));
    lines.push('\\end{itemize}');
  };
  addItems(L.education, s.education);
  addItems(L.experience, s.experience);
  addItems(L.publications, s.publications);
  addItems(L.projects, s.projects);
  if (s.skills.trim()) {
    lines.push(`\\section*{${escapeLatex(L.skills)}}`, escapeLatex(s.skills));
  }
  lines.push('\\end{document}');
  return lines.join('\n');
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
}

async function importFromGithub() {
  const user = document.getElementById('ghUser').value.trim();
  const status = document.getElementById('ghStatus');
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
    const topRepos = repos
      .filter((r) => !r.fork && r.name !== user)
      .slice(0, 4)
      .map((r) => `${r.name} | ${r.language || 'Code'} | ${r.description || 'Open-source repository'} | ${r.html_url}`);
    const langs = [...new Set(repos.map((r) => r.language).filter(Boolean))];
    setState({
      name: u.name || u.login,
      location: u.location || '',
      github: u.html_url,
      summary: u.bio || document.getElementById('fSummary').value,
      projects: topRepos.join('\n') || document.getElementById('fProjects').value,
      skills: langs.length ? langs.join(', ') : document.getElementById('fSkills').value,
    });
    status.textContent = `Imported ${topRepos.length} repositories from @${u.login}.`;
  } catch (err) {
    status.textContent = err.message;
  }
}

document.getElementById('langSelect').addEventListener('change', (e) => {
  setState(SAMPLES[e.target.value] || SAMPLES.en);
});
document.getElementById('templateSelect').addEventListener('change', renderCv);
document.getElementById('btnSample').addEventListener('click', () => {
  const lang = document.getElementById('langSelect').value;
  setState(SAMPLES[lang] || SAMPLES.en);
});
document.getElementById('btnImportGh').addEventListener('click', importFromGithub);
document.getElementById('btnPrintPdf').addEventListener('click', () => window.print());
document.getElementById('btnExportTex').addEventListener('click', () => {
  downloadFile('academic-cv.tex', buildLatexSource(getState()), 'text/plain;charset=utf-8');
});
document.getElementById('btnExportJson').addEventListener('click', () => {
  downloadFile('academic-cv.json', JSON.stringify(getState(), null, 2), 'application/json');
});
document.getElementById('importJsonInput').addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const data = JSON.parse(await file.text());
  if (data.lang) document.getElementById('langSelect').value = data.lang;
  if (data.template) document.getElementById('templateSelect').value = data.template;
  setState(data);
});

fields.forEach((f) => {
  document.getElementById('f' + f).addEventListener('input', renderCv);
});

setState(SAMPLES.en);
