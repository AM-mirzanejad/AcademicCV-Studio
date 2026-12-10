<div align="center">
  <h1>🎓 AcademicCV Studio</h1>
  <p><strong>Zero-Server, 100% Bilingual (EN LTR / FA RTL) Academic CV &amp; Industry Resume Studio</strong></p>
  <p>
    <a href="https://am-mirzanejad.github.io/AcademicCV-Studio/"><img src="https://img.shields.io/badge/Live_Studio-Open_App-0EA5E9?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live Studio" /></a>
    <img src="https://img.shields.io/badge/Release-v1.0.0-6366F1?style=for-the-badge" alt="Release v1.0.0" />
    <img src="https://img.shields.io/badge/Bilingual-EN_LTR_%7C_FA_RTL-10B981?style=for-the-badge" alt="Bilingual" />
    <img src="https://img.shields.io/badge/Templates-20_Designs-38BDF8?style=for-the-badge" alt="20 Templates" />
    <img src="https://img.shields.io/badge/Export-PDF_%7C_LaTeX_%7C_Word_%7C_JSON-F59E0B?style=for-the-badge" alt="Exports" />
    <img src="https://img.shields.io/badge/License-MIT-0F294A?style=for-the-badge" alt="MIT" />
  </p>
  <p>
    <a href="#-english-documentation">🇺🇸 English Documentation</a> •
    <a href="#-مستندات-فارسی">🇮🇷 مستندات فارسی</a>
  </p>
</div>

<p align="center">
  <img src="./assets/studio-preview.svg" alt="AcademicCV Studio Preview — 5-tab editor, bilingual UI, smart importers, and live A4 CV preview" width="100%" />
</p>

<p align="center">
  <img src="./assets/templates-showcase.svg" alt="20 Distinct CV Templates across 5 Categories" width="100%" />
</p>

---

## 🇺🇸 English Documentation

### ✨ Key Features

- 🌐 **100% Bilingual UI (`EN LTR` ↔ `FA RTL`):** Switch the entire Studio interface (tabs, headings, buttons, placeholders, `<select>` options, Cover Letter modal, and page direction) and the A4 CV sheet seamlessly between English and Persian (powered by `Vazirmatn`).
- 🎨 **20 Distinct Templates across 5 Categories:** Filterable gallery (`#catPills` + `#tplGrid`) with custom accent color swatches, font families (`Auto`, `LaTeX Serif`, `Modern Sans`, `Tech Mono`), spacing density (`Compact`, `Balanced`, `Spacious`), and live preview zoom (`75%`, `90%`, `100%`).
- ✍️ **Inline A4 Editing + 40-Step Undo/Redo:** Click any text directly on the live A4 preview (`contenteditable`) to edit inline with automatic `localStorage` persistence and Undo/Redo history.
- 🗂️ **Complete Academic & Career Sections:** Personal/Contact/Citizenship, Research Interests, Test Scores (`IELTS`, `GRE`), Education, Research & Experience, Publications, Projects, Teaching & Mentoring, Honors & Certifications, Volunteering & Leadership, References, Languages, and Technical Skills — with visibility toggles and reordering.
- ⚡ **4 Smart Importers & JD Keyword Matcher:**
  - **GitHub:** Fetch profile metadata and top updated repositories (`api.github.com`).
  - **ORCID:** Import published works (`pub.orcid.org`).
  - **Crossref DOI:** Resolve citation metadata from DOI (`api.crossref.org`).
  - **BibTeX (`.bib`):** Parse BibTeX entries directly into Publications.
  - **Job Description Matcher & ATS Score:** Live `0–100` readiness meter and keyword gap analysis.
- ✉️ **Cover Letter / SOP Companion:** Generates tailored academic cover letters with 1-click copy and `.tex` export.
- 📄 **4 Zero-Server Exports:** **PDF** (`@media print` A4), **LaTeX (`.tex`)**, **Word (`.doc`)**, and **JSON** import/export backups.

### 🎨 20 Templates Overview

| Category | Templates |
| --- | --- |
| **Academic & Research (4)** | `Academic Classic` • `Harvard / Ivy League` • `Oxford Fellowship` • `IEEE Researcher` |
| **AI & Tech (4)** | `Modern AI (Left)` • `Modern Split (Right)` • `Dev Terminal` • `Silicon Valley Compact` |
| **Executive & Finance (4)** | `Executive Clean` • `Wall Street Finance` • `McKinsey Consulting` • `Swiss Grid` |
| **Creative & Portfolio (4)** | `Gradient Hero` • `Career Timeline` • `Editorial Magazine` • `Nordic Minimal` |
| **ATS & International (4)** | `Europass Academic` • `Strict Minimal ATS` • `Global Grad / Visa` • `Mono Compact 1-Page` |

### 🏗️ Architecture

```mermaid
flowchart LR
  UI["5-Tab Studio UI (EN/FA)"] --> State["Local State + 40-Step Undo/Redo + localStorage"]
  Importers["GitHub / ORCID / DOI / BibTeX"] --> State
  State --> Preview["Live A4 Preview (20 Templates + Inline Edit)"]
  State --> Export["PDF Print | LaTeX .tex | Word .doc | JSON"]
```

### 🧪 Running Tests

```bash
python3 -m unittest discover -s tests -v
```

---

<div dir="rtl">

## 🇮🇷 مستندات فارسی

**AcademicCV Studio** یک استودیوی کاملاً رایگان، بدون نیاز به سرور و **۱۰۰٪ دوزبانه (انگلیسی LTR و فارسی RTL)** برای ساخت رزومه‌های حرفه‌ای و آکادمیک با پیش‌نمایش زندهٔ A4 و خروجی استاندارد PDF و LaTeX است.

### ✨ ویژگی‌های کلیدی

- 🌐 **رابط کاربری تمام‌فارسی و انگلیسی (`FA RTL` ↔ `EN LTR`):** با تغییر زبان، کل محیط برنامه (تب‌ها، دکمه‌ها، تیترها، متن‌های راهنما/Placeholderها، منوهای کشویی و مودال انگیزه‌نامه) همراه با برگهٔ رزومه به فارسی (با فونت `Vazirmatn`) و جهت راست‌به‌چپ تغییر می‌کند.
- 🎨 **۲۰ قالب کاملاً متفاوت در ۵ دسته‌بندی:**
  - **آکادمیک (۴ قالب):** `Academic Classic`، `Harvard / Ivy League`، `Oxford Fellowship`، `IEEE Researcher`
  - **فنی و هوش مصنوعی (۴ قالب):** `Modern AI (Left)`، `Modern Split (Right)`، `Dev Terminal`، `Silicon Valley Compact`
  - **مدیریتی و مالی (۴ قالب):** `Executive Clean`، `Wall Street Finance`، `McKinsey Consulting`، `Swiss Grid`
  - **خلاقانه (۴ قالب):** `Gradient Hero`، `Career Timeline`، `Editorial Magazine`، `Nordic Minimal`
  - **بین‌المللی و ATS (۴ قالب):** `Europass Academic`، `Strict Minimal ATS`، `Global Grad / Visa`، `Mono Compact 1-Page`
- ✍️ **ویرایش مستقیم روی برگه A4 + بازگشت/تکرار (Undo/Redo):** روی هر بخش از پیش‌نمایش رزومه کلیک کنید تا مستقیماً ویرایش شود؛ همراه با ۴۰ مرحله Undo/Redo و ذخیرهٔ خودکار در مرورگر.
- 🗂️ **پوشش کامل فیلدهای اپلای و صنعت:** ملیت/اقامت، علایق پژوهشی، نمرات آزمون‌ها (`IELTS` / `GRE`)، تحصیلات، سوابق کاری و پژوهشی، مقالات، پروژه‌ها، تدریس، افتخارات، فعالیت‌های داوطلبانه، معرف‌ها، زبان‌ها و مهارت‌ها با قابلیت جابه‌جایی و مخفی‌سازی هر بخش.
- ⚡ **ورود خودکار اطلاعات و تطبیق شغلی:** دریافت خودکار از **GitHub**، **ORCID**، **DOI** و **BibTeX (`.bib`)** + تحلیل امتیاز آمادگی **ATS** و تطبیق کلیدواژه‌ها با شرح شغل (**JD Matcher**).
- ✉️ **سازنده انگیزه‌نامه (Cover Letter / SOP):** تولید سریع انگیزه‌نامه با امکان کپی و دانلود فایل `.tex`.
- 📄 **۴ نوع خروجی بدون سرور:** **PDF** (چاپ استاندارد A4)، **LaTeX (`.tex`)**، **Word (`.doc`)** و **JSON**.

### 🔗 لینک نسخهٔ زنده
[ورود به استودیوی آنلاین AcademicCV Studio](https://am-mirzanejad.github.io/AcademicCV-Studio/)

</div>
