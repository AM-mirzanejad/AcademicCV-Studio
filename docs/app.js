const STORAGE_KEY = 'academiccv_studio_pro_v2';

const SAMPLES = {
  en: {
    lang: 'en',
    template: 'academic',
    density: 'balanced',
    accent: '#0f294a',
    showPhoto: false,
    photoData: '',
    name: 'Amirhosein Mirzanejad',
    headline: 'AI Engineer • Machine Learning & Full-Stack Systems (University of Tehran)',
    email: 'AM.mirzanejad@gmail.com',
    phone: '',
    location: 'Tehran, Iran',
    website: 'https://am-mirzanejad.github.io/university-of-tehran-thesis-generator/',
    github: 'https://github.com/AM-mirzanejad',
    linkedin: 'https://www.linkedin.com/in/am-mirzanejad',
    summary:
      'AI & Software Engineer specializing in Machine Learning, Deep Learning, and building production-grade open-source academic and developer platforms.',
    education: [
      { title: 'B.Sc. / Graduate Studies in Software & AI Engineering', sub: 'University of Tehran', date: '2022 – Present', desc: 'Focus: Machine Learning, NLP, Automated Systems' },
    ],
    experience: [
      { title: 'Open-Source Maintainer & AI Engineer', sub: 'Tehran Thesis & RepoPulse', date: '2024 – Present', desc: 'Built browser-native A4 LaTeX studio for 29 faculties & zero-dependency Python AST security auditor (98/100 A+)' },
      { title: 'ML Researcher', sub: 'Clinical & Tabular ML Benchmarks', date: '2023 – Present', desc: 'Engineered stratified cross-validation pipelines achieving >0.82 ROC-AUC on cardiovascular risk datasets' },
    ],
    publications: [
      { title: 'Automated Multi-Faculty LaTeX & A4 Document Synthesis for Persian Academic Theses', sub: 'Technical Report / Open-Source', date: '2026', desc: 'https://github.com/AM-mirzanejad/university-of-tehran-thesis-generator' },
    ],
    projects: [
      { title: 'Tehran Thesis', sub: 'TypeScript • React • LaTeX', date: '2026', desc: 'Automated thesis studio for 29 University of Tehran faculties | https://am-mirzanejad.github.io/university-of-tehran-thesis-generator/' },
      { title: 'RepoPulse', sub: 'Python • AST • SARIF 2.1.0', date: '2026', desc: 'Zero-dependency repository health & PR review engine | https://am-mirzanejad.github.io/RepoPulse/' },
      { title: 'ClinML Studio', sub: 'Python • NumPy • Scikit-Learn', date: '2026', desc: 'Clinical tabular ML benchmark & permutation explainability | https://github.com/AM-mirzanejad/ClinML-Studio' },
    ],
    awards: [
      { title: 'Open-Source Portfolio — 4+ Production Web & CLI Platforms', sub: 'GitHub Community', date: '2026', desc: 'Deployed live developer & academic tools with automated CI/CD' },
    ],
    languages: 'Persian (Native), English (Fluent — Technical & Academic)',
    skills: 'Python, PyTorch, TensorFlow, Scikit-Learn, TypeScript, React, LaTeX, Git, GitHub Actions, Docker',
  },
  fa: {
    lang: 'fa',
    template: 'academic',
    density: 'balanced',
    accent: '#0f294a',
    showPhoto: false,
    photoData: '',
    name: 'امیرحسین میرزانژاد',
    headline: 'مهندس هوش مصنوعی و نرم‌افزار • دانشگاه تهران',
    email: 'AM.mirzanejad@gmail.com',
    phone: '',
    location: 'تهران، ایران',
    website: 'https://am-mirzanejad.github.io/university-of-tehran-thesis-generator/',
    github: 'https://github.com/AM-mirzanejad',
    linkedin: 'https://www.linkedin.com/in/am-mirzanejad',
    summary:
      'پژوهشگر و مهندس یادگیری ماشین، یادگیری عمیق و توسعه‌دهندهٔ سامانه‌های متن‌باز دانشگاهی و ابزارهای تحلیل کد.',
    education: [
      { title: 'مهندسی نرم‌افزار و هوش مصنوعی', sub: 'دانشگاه تهران', date: '۱۴۰۱ – اکنون', desc: 'تمرکز: یادگیری ماشین، پردازش زبان طبیعی و مهندسی سیستم‌ها' },
    ],
    experience: [
      { title: 'توسعه‌دهنده و نگه‌دارنده متن‌باز', sub: 'سامانه تهران تز و RepoPulse', date: '۱۴۰۳ – اکنون', desc: 'طراحی استودیوی آنلاین پایان‌نامه برای ۲۹ دانشکده و ابزار تحلیل امنیت کد بدون وابستگی' },
      { title: 'پژوهشگر یادگیری ماشین', sub: 'بنچمارک‌های بالینی ClinML', date: '۱۴۰۲ – اکنون', desc: 'طراحی پایپ‌لاین اعتبارسنجی متقاطع روی داده‌های قلبی و سکته با دقت بالا' },
    ],
    publications: [
      { title: 'سامانه خودکار تولید و ویرایش استاندارد پایان‌نامه‌های دانشگاهی در مرورگر', sub: 'گزارش فنی', date: '۱۴۰۵', desc: 'https://github.com/AM-mirzanejad/university-of-tehran-thesis-generator' },
    ],
    projects: [
      { title: 'تهران تز (Tehran Thesis)', sub: 'TypeScript • React • LaTeX', date: '۱۴۰۵', desc: 'سامانه جامع ساخت پایان‌نامه برای ۲۹ دانشکده دانشگاه تهران | https://am-mirzanejad.github.io/university-of-tehran-thesis-generator/' },
      { title: 'RepoPulse', sub: 'Python • AST • SARIF', date: '۱۴۰۵', desc: 'ابزار ممیزی سلامت، امنیت و ریویوی خودکار Pull Request | https://am-mirzanejad.github.io/RepoPulse/' },
    ],
    awards: [
      { title: 'توسعه ۴+ پلتفرم متن‌باز فعال با استقرار خودکار CI/CD', sub: 'گیت‌هاب', date: '۱۴۰۵', desc: 'ابزارهای دانشگاهی و مهندسی نرم‌افزار' },
    ],
    languages: 'فارسی (زبان مادری)، انگلیسی (مسلط — نگارش علمی و فنی)',
    skills: 'Python, PyTorch, TensorFlow, Scikit-Learn, TypeScript, React, LaTeX, Git, GitHub Actions',
  },
};

const LABELS = {
  en: { summary: 'Summary', education: 'Education', experience: 'Research & Experience', publications: 'Publications', projects: 'Selected Projects', awards: 'Honors & Certifications', languages: 'Languages', skills: 'Technical Skills', contact: 'Contact' },
  fa: { summary: 'خلاصه پژوهشی و حرفه‌ای', education: 'تحصیلات', experience: 'سوابق پژوهشی و کاری', publications: 'انتشارات و مقالات', projects: 'پروژه‌های منتخب', awards: 'افتخارات و گواهینامه‌ها', languages: 'زبان‌ها', skills: 'مهارت‌های فنی', contact: 'اطلاعات تماس' },
};

const SECTION_KEYS = ['education', 'experience', 'publications', 'projects', 'awards'];
const LIST_IDS = { education: 'listEducation', experience: 'listExperience', publications: 'listPublications', projects: 'listProjects', awards: 'listAwards' };
const TEXT_IDS = ['Name', 'Headline', 'Email', 'Phone', 'Location', 'Website', 'Github', 'Linkedin', 'Summary', 'Languages', 'Skills'];

let state = structuredClone(SAMPLES.en);

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

function saveLocal() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}

function syncControlsFromState() {
  document.getElementById('langSelect').value = state.lang || 'en';
  document.getElementById('templateSelect').value = state.template || 'academic';
  document.getElementById('densitySelect').value = state.density || 'balanced';
  document.getElementById('accentPicker').value = state.accent || '#0f294a';
  document.getElementById('showPhoto').checked = Boolean(state.showPhoto);
  TEXT_IDS.forEach((f) => {
    document.getElementById('f' + f).value = state[f.toLowerCase()] || '';
  });
  SECTION_KEYS.forEach(renderEditorList);
  renderAll();
}

function renderEditorList(secKey) {
  const container = document.getElementById(LIST_IDS[secKey]);
  const items = state[secKey] || [];
  container.replaceChildren(
    ...items.map((item, idx) => {
      const card = el('div', 'item-card');
      const actions = el('div', 'item-actions');
      const up = el('button', 'mini-btn', '▲');
      up.type = 'button';
      up.onclick = () => {
        if (idx === 0) return;
        [items[idx - 1], items[idx]] = [items[idx], items[idx - 1]];
        renderEditorList(secKey);
        renderAll();
      };
      const down = el('button', 'mini-btn', '▼');
      down.type = 'button';
      down.onclick = () => {
        if (idx === items.length - 1) return;
        [items[idx + 1], items[idx]] = [items[idx], items[idx + 1]];
        renderEditorList(secKey);
        renderAll();
      };
      const del = el('button', 'mini-btn del', '✕');
      del.type = 'button';
      del.onclick = () => {
        items.splice(idx, 1);
        renderEditorList(secKey);
        renderAll();
      };
      actions.append(up, down, del);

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

function buildSectionBlock(title, items) {
  const sec = el('section', 'cv-section');
  sec.appendChild(el('h3', '', title));
  items.forEach((it) => {
    const box = el('div', 'cv-item');
    const head = el('div', 'cv-item-head');
    head.append(el('span', '', it.title || ''), el('span', '', it.date || ''));
    box.appendChild(head);
    if (it.sub) box.appendChild(el('div', 'cv-item-sub', it.sub));
    if (it.desc) box.appendChild(el('div', 'cv-item-desc', it.desc));
    sec.appendChild(box);
  });
  return sec;
}

function computeAtsScore() {
  let score = 0;
  const tips = [];
  if (state.name && state.email) score += 20; else tips.push('Add your full name and email.');
  if (state.github || state.linkedin || state.website) score += 15; else tips.push('Add GitHub, LinkedIn, or website link.');
  if ((state.summary || '').length >= 40) score += 15; else tips.push('Write a concise 2-3 line summary.');
  if ((state.education || []).length >= 1) score += 15; else tips.push('Add at least one Education entry.');
  if ((state.experience || []).length + (state.projects || []).length >= 3) score += 20; else tips.push('Add 3+ Experience/Project items.');
  const allText = JSON.stringify(state);
  if (/\d+%|\d+\+|ROC-AUC|0\.\d+|\d{2,}/.test(allText)) score += 15; else tips.push('Quantify achievements with numbers/metrics (e.g. +25%, 0.85 AUC).');

  const pill = document.getElementById('atsScoreBadge');
  const fill = document.getElementById('atsMeterFill');
  pill.textContent = `${score}/100`;
  fill.style.width = `${score}%`;
  fill.style.background = score >= 85 ? '#22c55e' : score >= 65 ? '#f59e0b' : '#ef4444';

  const tipsEl = document.getElementById('atsTips');
  if (tips.length) {
    tipsEl.replaceChildren(...tips.map((t) => el('li', '', t)));
  } else {
    tipsEl.replaceChildren(el('li', '', '✅ Strong academic & ATS readiness!'));
  }
}

function renderCv() {
  const L = LABELS[state.lang] || LABELS.en;
  const sheet = document.getElementById('cvSheet');
  sheet.dir = state.lang === 'fa' ? 'rtl' : 'ltr';
  sheet.style.setProperty('--cv-accent', state.accent || '#0f294a');
  sheet.className = `cv-sheet template-${state.template} density-${state.density}`;

  const skillsArr = (state.skills || '').split(',').map((x) => x.trim()).filter(Boolean);
  const contacts = [state.email, state.phone, state.location, state.website, state.github, state.linkedin].filter(Boolean);

  if (state.template === 'sidebar') {
    const side = el('aside', 'cv-sidebar');
    if (state.showPhoto && state.photoData) {
      const img = el('img', 'cv-photo'); img.src = state.photoData; img.alt = state.name;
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
    if (state.languages) {
      const lSec = el('div'); lSec.appendChild(el('h3', '', L.languages));
      lSec.appendChild(el('p', '', state.languages));
      side.appendChild(lSec);
    }

    const mainCol = el('div', 'cv-main');
    const hdr = el('div', 'cv-header');
    const hText = el('div');
    hText.append(el('h2', '', state.name || 'Your Name'));
    if (state.headline) hText.appendChild(el('div', 'cv-headline', state.headline));
    hdr.appendChild(hText);
    mainCol.appendChild(hdr);

    if ((state.summary || '').trim()) {
      const sumSec = el('section', 'cv-section');
      sumSec.append(el('h3', '', L.summary), el('p', 'cv-item-desc', state.summary.trim()));
      mainCol.appendChild(sumSec);
    }
    if (state.education.length) mainCol.appendChild(buildSectionBlock(L.education, state.education));
    if (state.experience.length) mainCol.appendChild(buildSectionBlock(L.experience, state.experience));
    if (state.publications.length) mainCol.appendChild(buildSectionBlock(L.publications, state.publications));
    if (state.projects.length) mainCol.appendChild(buildSectionBlock(L.projects, state.projects));
    if (state.awards.length) mainCol.appendChild(buildSectionBlock(L.awards, state.awards));

    sheet.replaceChildren(side, mainCol);
    return;
  }

  const hdr = el('div', 'cv-header');
  const leftHdr = el('div');
  leftHdr.appendChild(el('h2', '', state.name || 'Your Name'));
  if (state.headline) leftHdr.appendChild(el('div', 'cv-headline', state.headline));
  const cRow = el('div', 'cv-contact');
  contacts.forEach((c) => cRow.appendChild(el('span', '', c)));
  leftHdr.appendChild(cRow);
  hdr.appendChild(leftHdr);
  if (state.showPhoto && state.photoData) {
    const img = el('img', 'cv-photo'); img.src = state.photoData; img.alt = state.name;
    hdr.appendChild(img);
  }

  const blocks = [hdr];
  if ((state.summary || '').trim()) {
    const sumSec = el('section', 'cv-section');
    sumSec.append(el('h3', '', L.summary), el('p', 'cv-item-desc', state.summary.trim()));
    blocks.push(sumSec);
  }
  if (state.education.length) blocks.push(buildSectionBlock(L.education, state.education));
  if (state.experience.length) blocks.push(buildSectionBlock(L.experience, state.experience));
  if (state.publications.length) blocks.push(buildSectionBlock(L.publications, state.publications));
  if (state.projects.length) blocks.push(buildSectionBlock(L.projects, state.projects));
  if (state.awards.length) blocks.push(buildSectionBlock(L.awards, state.awards));

  if (skillsArr.length) {
    const skSec = el('section', 'cv-section');
    skSec.appendChild(el('h3', '', L.skills));
    const wrap = el('div', 'cv-skills');
    skillsArr.forEach((sk) => wrap.appendChild(el('span', 'cv-skill', sk)));
    skSec.appendChild(wrap);
    blocks.push(skSec);
  }
  if (state.languages) {
    const lSec = el('section', 'cv-section');
    lSec.append(el('h3', '', L.languages), el('p', 'cv-item-desc', state.languages));
    blocks.push(lSec);
  }

  sheet.replaceChildren(...blocks);
}

function renderAll() {
  renderCv();
  computeAtsScore();
  saveLocal();
}

function escapeLatex(str) {
  return String(str || '').replace(/([#$%&_{}])/g, '\\$1');
}

function buildLatexSource() {
  const L = LABELS[state.lang] || LABELS.en;
  const isFa = state.lang === 'fa';
  const lines = [
    '\\documentclass[11pt,a4paper]{article}',
    '\\usepackage[margin=1.5cm]{geometry}',
    '\\usepackage[hidelinks]{hyperref}',
    ...(isFa ? ['\\usepackage{xepersian}', '\\settextfont{XB Niloofar}'] : []),
    '\\pagestyle{empty}',
    '\\begin{document}',
    `\\begin{center}\\textbf{\\LARGE ${escapeLatex(state.name)}}\\\\[4pt]`,
    `${escapeLatex(state.headline)}\\\\[4pt]`,
    `\\small ${[state.email, state.location, state.github, state.linkedin].filter(Boolean).map(escapeLatex).join(' $\\cdot$ ')}\\end{center}`,
  ];
  if ((state.summary || '').trim()) {
    lines.push(`\\section*{${escapeLatex(L.summary)}}`, escapeLatex(state.summary.trim()));
  }
  const addItems = (title, arr) => {
    if (!arr.length) return;
    lines.push(`\\section*{${escapeLatex(title)}}`, '\\begin{itemize}');
    arr.forEach((it) => lines.push(`  \\item \\textbf{${escapeLatex(it.title)}} (${escapeLatex(it.date)}) — ${escapeLatex(it.sub)}: ${escapeLatex(it.desc)}`));
    lines.push('\\end{itemize}');
  };
  addItems(L.education, state.education);
  addItems(L.experience, state.experience);
  addItems(L.publications, state.publications);
  addItems(L.projects, state.projects);
  addItems(L.awards, state.awards);
  if (state.skills) lines.push(`\\section*{${escapeLatex(L.skills)}}`, escapeLatex(state.skills));
  if (state.languages) lines.push(`\\section*{${escapeLatex(L.languages)}}`, escapeLatex(state.languages));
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
    const topRepos = repos
      .filter((r) => !r.fork && r.name !== user)
      .slice(0, 4)
      .map((r) => ({
        title: r.name,
        sub: r.language || 'Open-Source',
        date: String(r.updated_at || '').slice(0, 4),
        desc: `${r.description || 'Repository'} | ${r.html_url}`,
      }));
    const langs = [...new Set(repos.map((r) => r.language).filter(Boolean))];
    state.name = u.name || u.login;
    if (u.location) state.location = u.location;
    state.github = u.html_url;
    if (u.bio) state.summary = u.bio;
    if (topRepos.length) state.projects = topRepos;
    if (langs.length) state.skills = langs.join(', ');
    syncControlsFromState();
    status.textContent = `Imported ${topRepos.length} repositories from @${u.login}.`;
  } catch (err) {
    status.textContent = err.message;
  }
}

async function importFromDoi() {
  const doi = document.getElementById('doiInput').value.trim().replace(/^https?:\/\/doi\.org\//i, '');
  const status = document.getElementById('importStatus');
  if (!doi) return;
  status.textContent = 'Resolving DOI via Crossref...';
  try {
    const res = await fetch(`https://api.crossref.org/works/${encodeURIComponent(doi)}`);
    if (!res.ok) throw new Error('DOI not found on Crossref.');
    const data = await res.json();
    const w = data.message || {};
    const title = (w.title && w.title[0]) || doi;
    const venue = (w['container-title'] && w['container-title'][0]) || w.publisher || 'Publication';
    const year = String((w.issued && w.issued['date-parts'] && w.issued['date-parts'][0][0]) || '');
    state.publications.unshift({ title, sub: venue, date: year, desc: `https://doi.org/${doi}` });
    document.getElementById('doiInput').value = '';
    syncControlsFromState();
    status.textContent = `Added publication: ${title.slice(0, 48)}...`;
  } catch (err) {
    status.textContent = err.message;
  }
}

function importFromBibtex() {
  const raw = document.getElementById('bibInput').value.trim();
  const status = document.getElementById('importStatus');
  if (!raw) return;
  const grab = (field) => {
    const m = raw.match(new RegExp(`${field}\\s*=\\s*[{\"']([^}\"']+)[}\"']`, 'i'));
    return m ? m[1].trim() : '';
  };
  const title = grab('title');
  if (!title) {
    status.textContent = 'Could not find a title={...} field in BibTeX.';
    return;
  }
  const venue = grab('journal') || grab('booktitle') || 'Preprint';
  const year = grab('year');
  const url = grab('url');
  state.publications.unshift({ title, sub: venue, date: year, desc: url });
  document.getElementById('bibInput').value = '';
  syncControlsFromState();
  status.textContent = `Parsed BibTeX entry: ${title.slice(0, 48)}...`;
}

// Wire toolbar & inputs
document.getElementById('langSelect').addEventListener('change', (e) => {
  state = structuredClone(SAMPLES[e.target.value] || SAMPLES.en);
  syncControlsFromState();
});
document.getElementById('templateSelect').addEventListener('change', (e) => { state.template = e.target.value; renderAll(); });
document.getElementById('densitySelect').addEventListener('change', (e) => { state.density = e.target.value; renderAll(); });
document.getElementById('accentPicker').addEventListener('input', (e) => { state.accent = e.target.value; renderAll(); });
document.getElementById('showPhoto').addEventListener('change', (e) => { state.showPhoto = e.target.checked; renderAll(); });
document.getElementById('photoInput').addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => { state.photoData = String(reader.result || ''); state.showPhoto = true; syncControlsFromState(); };
  reader.readAsDataURL(file);
});

document.getElementById('btnSample').addEventListener('click', () => {
  state = structuredClone(SAMPLES[state.lang] || SAMPLES.en);
  syncControlsFromState();
});
document.getElementById('btnImportGh').addEventListener('click', importFromGithub);
document.getElementById('btnImportDoi').addEventListener('click', importFromDoi);
document.getElementById('btnImportBib').addEventListener('click', importFromBibtex);
document.getElementById('btnPrintPdf').addEventListener('click', () => window.print());
document.getElementById('btnExportTex').addEventListener('click', () => downloadFile('academic-cv.tex', buildLatexSource(), 'text/plain;charset=utf-8'));
document.getElementById('btnExportDoc').addEventListener('click', () => {
  const htmlDoc = `<!doctype html><html><head><meta charset="utf-8"></head><body>${document.getElementById('cvSheet').outerHTML}</body></html>`;
  downloadFile('academic-cv.doc', htmlDoc, 'application/msword');
});
document.getElementById('btnExportJson').addEventListener('click', () => downloadFile('academic-cv.json', JSON.stringify(state, null, 2), 'application/json'));
document.getElementById('importJsonInput').addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  state = JSON.parse(await file.text());
  syncControlsFromState();
});

document.querySelectorAll('[data-add]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const sec = btn.dataset.add;
    state[sec].push({ title: 'New Item', sub: 'Organization / Venue', date: '2026', desc: '' });
    renderEditorList(sec);
    renderAll();
  });
});

TEXT_IDS.forEach((f) => {
  document.getElementById('f' + f).addEventListener('input', (e) => {
    state[f.toLowerCase()] = e.target.value;
    renderAll();
  });
});

// Load saved state or default sample
try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) state = JSON.parse(saved);
} catch {}
syncControlsFromState();
