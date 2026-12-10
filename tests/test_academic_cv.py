"""Tests for AcademicCV-Studio static assets, JS syntax, and security hygiene."""

import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


class TestAcademicCvStudio(unittest.TestCase):
    def test_required_docs_assets_exist(self) -> None:
        for rel in ("docs/index.html", "docs/styles.css", "docs/app.js"):
            self.assertTrue((ROOT / rel).is_file(), f"Missing {rel}")

    def test_app_js_syntax_and_no_innerhtml(self) -> None:
        js = (ROOT / "docs" / "app.js").read_text(encoding="utf-8")
        self.assertNotIn(".innerHTML", js)
        self.assertIn("buildLatexSource", js)
        self.assertIn("importFromGithub", js)
        proc = subprocess.run(["node", "--check", str(ROOT / "docs" / "app.js")], capture_output=True, text=True)
        self.assertEqual(proc.returncode, 0, proc.stderr)

    def test_html_includes_bilingual_and_templates(self) -> None:
        html = (ROOT / "docs" / "index.html").read_text(encoding="utf-8")
        for tpl in (
            "Academic Classic",
            "Harvard / Ivy League CV",
            "Modern AI (Left Sidebar)",
            "Modern Split (Right Sidebar)",
            "Executive Clean",
            "Europass / European Academic",
            "Silicon Valley Tech Compact",
            "Strict Minimal ATS",
        ):
            self.assertIn(tpl, html)
        self.assertIn("فارسی (RTL)", html)
        self.assertIn("btnImportOrcid", html)
        self.assertIn("btnImportDoi", html)
        self.assertIn("btnImportBib", html)
        self.assertIn("btnCoverLetter", html)
        self.assertIn("btnExportDoc", html)
        self.assertIn("btnUndo", html)
        self.assertIn("btnParseLinkedIn", html)
        self.assertIn("btnMatchJd", html)
        self.assertIn("listVolunteering", html)


if __name__ == "__main__":
    unittest.main()
