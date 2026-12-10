<div align="center">
  <h1>🎓 AcademicCV Studio</h1>
  <p><strong>Zero-Server Bilingual (EN / FA) Academic CV &amp; Industry Resume Studio with GitHub Auto-Import, Instant A4 PDF &amp; LaTeX Export</strong></p>
  <p>
    <a href="https://am-mirzanejad.github.io/AcademicCV-Studio/"><img src="https://img.shields.io/badge/Live_Studio-Open_App-0EA5E9?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live Studio" /></a>
    <img src="https://img.shields.io/badge/Bilingual-EN_LTR_%7C_FA_RTL-10B981?style=for-the-badge" alt="Bilingual" />
    <img src="https://img.shields.io/badge/Export-PDF_%7C_LaTeX_%7C_JSON-F59E0B?style=for-the-badge" alt="Exports" />
    <img src="https://img.shields.io/badge/License-MIT-0F294A?style=for-the-badge" alt="MIT" />
  </p>
</div>

---

## ✨ Features

- 🌐 **100% Bilingual UI (`EN LTR` & `FA RTL`)**: Both the entire Studio interface (tabs, buttons, headings, modals, RTL layout) and the A4 CV sheet switch seamlessly between English and Persian (powered by `Vazirmatn`).
- 🎨 **20 Distinct Templates across 5 Categories**:
  - **Academic & Research (4)**: `Academic Classic`, `Harvard / Ivy League`, `Oxford Fellowship`, `IEEE Researcher`
  - **AI & Tech (4)**: `Modern AI (Left)`, `Modern Split (Right)`, `Dev Terminal`, `Silicon Valley Compact`
  - **Executive & Finance (4)**: `Executive Clean`, `Wall Street Finance`, `McKinsey Consulting`, `Swiss Grid`
  - **Creative & Portfolio (4)**: `Gradient Hero`, `Career Timeline`, `Editorial Magazine`, `Nordic Minimal`
  - **ATS & International (4)**: `Europass Academic`, `Strict Minimal ATS`, `Global Grad / Visa`, `Mono Compact 1-Page`
  - Font family selector (`LaTeX Serif`, `Modern Sans`, `Tech Mono`, `Vazirmatn`), spacing density (`Compact`, `Balanced`, `Spacious`), zoom (`75%–100%`), and A4 page-1 boundary guide.
- ✍️ **Inline A4 Editing + Undo/Redo**: Click any text directly on the live A4 preview to edit inline (`contenteditable`), with 40-step Undo/Redo history.
- 🗂️ **Full Academic & Career Sections**: Education, Research & Experience, Publications, Projects, Teaching & Mentoring, Honors & Certifications, Volunteering & Leadership, References, Languages, and Skills — with visibility toggles and reordering.
- ⚡ **5 Smart Importers + JD Keyword Matcher**: **GitHub**, **LinkedIn text parser**, **ORCID** (`pub.orcid.org`), **DOI** (`api.crossref.org`), **BibTeX (`.bib`)**, and a real-time **Job Description Keyword Matcher**.
- ✉️ **Cover Letter / SOP Companion**: Generates tailored academic Cover Letters / Professor outreach emails with 1-click `.tex` export.
- 👥 **Multi-Profile Switcher + Auto-Save**: Switch between **PhD / Academic CV**, **AI / Software Industry**, and **Persian CV** with `localStorage` persistence.
- 📊 **Live ATS & Academic Readiness Score**: Real-time `0–100` meter checking completeness, links, and quantified metrics.
- 📄 **4 Instant Exports (Zero Server)**: **PDF** (`@media print` A4), **LaTeX `.tex`** (with `xepersian` for RTL), **Word `.doc`**, and **`.json`** backups.

---

## 🧪 Running Tests

```bash
python3 -m unittest discover -s tests -v
```
