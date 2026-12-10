"""Tests for AcademicCV-Studio static assets, JS syntax, and security hygiene."""

import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


class TestAcademicCvStudio(unittest.TestCase):
    def test_required_docs_assets_exist(self) -> None:
        for rel in ("docs/index.html", "docs/styles.css", "docs/app.js"):
            self.assertTrue((ROOT / rel).is_file(), f"Missing {rel}")

    def test_app_js_syntax_bilingual_and_20_templates(self) -> None:
        js = (ROOT / "docs" / "app.js").read_text(encoding="utf-8")
        self.assertNotIn(".innerHTML", js)
        self.assertIn("UI_I18N", js)
        self.assertIn("PLACEHOLDERS_I18N", js)
        self.assertIn("TEXT_FIELDS", js)
        self.assertIn("applyUiLanguage", js)
        self.assertIn("buildLatexSource", js)
        self.assertIn("importFromGithub", js)
        self.assertIn("matchJobDescription", js)

        tpl_ids = re.findall(r"\{\s*id:\s*'([^']+)',\s*cat:", js)
        self.assertGreaterEqual(len(tpl_ids), 20, f"Expected >=20 templates, found {len(tpl_ids)}")

        proc = subprocess.run(["node", "--check", str(ROOT / "docs" / "app.js")], capture_output=True, text=True)
        self.assertEqual(proc.returncode, 0, proc.stderr)

    def test_html_includes_bilingual_and_gallery_containers(self) -> None:
        html = (ROOT / "docs" / "index.html").read_text(encoding="utf-8")
        for token in (
            "catPills",
            "tplGrid",
            "فارسی (RTL)",
            "btnUndo",
            "btnRedo",
            "btnImportOrcid",
            "btnImportDoi",
            "btnImportBib",
            "btnImportGh",
            "btnMatchJd",
            "btnCoverLetter",
            "btnExportDoc",
        ):
            self.assertIn(token, html)


if __name__ == "__main__":
    unittest.main()
