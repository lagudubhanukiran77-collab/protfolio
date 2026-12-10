"""Comprehensive Playwright E2E functional + visual verification for Bhanu Kiran's Portfolio."""

from __future__ import annotations

import sys
import tempfile
import threading
import time
from pathlib import Path
from werkzeug.serving import make_server
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from backend.app import create_app  # noqa: E402

SCREENSHOT_DIR = Path(
    r"C:\Users\lagud\.gemini\antigravity\brain\8667f87a-65c0-4d12-8c07-67f7d4be5cb6\scratch"
)
SCREENSHOT_DIR.mkdir(parents=True, exist_ok=True)


def run_verification():
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmpdir:
        app = create_app(
            {
                "TESTING": False,
                "DB_PATH": str(Path(tmpdir) / "e2e_portfolio.db"),
                "ADMIN_STUDIO_PASSWORD": "verify-admin-password-2026",
                "MIN_FORM_FILL_MS": 900,
            }
        )
        server = make_server("127.0.0.1", 5055, app)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        base_url = "http://127.0.0.1:5055"

        try:
            with sync_playwright() as p:
                browser = p.chromium.launch()

                # 1. DESKTOP VERIFICATION (1440x900)
                context = browser.new_context(
                    viewport={"width": 1440, "height": 900},
                    accept_downloads=True,
                )
                page = context.new_page()
                console_errors: list[str] = []
                page_errors: list[str] = []
                bad_responses: list[str] = []

                page.on(
                    "console",
                    lambda msg: console_errors.append(msg.text)
                    if msg.type == "error"
                    else None,
                )
                page.on("pageerror", lambda err: page_errors.append(str(err)))
                page.on(
                    "response",
                    lambda res: bad_responses.append(f"{res.status} {res.url}")
                    if res.status >= 400 and "/api/contact" not in res.url
                    else None,
                )

                page.goto(base_url, wait_until="networkidle")
                page.wait_for_timeout(900)  # Let preloader dismiss

                # Check horizontal overflow
                overflow_desktop = page.evaluate(
                    "document.documentElement.scrollWidth > window.innerWidth + 1"
                )
                assert not overflow_desktop, "Desktop has horizontal overflow!"

                # Verify all required sections exist
                for sec_id in [
                    "hero",
                    "about",
                    "skills",
                    "projects",
                    "innovation",
                    "leadership",
                    "education",
                    "resume",
                    "contact",
                ]:
                    assert page.locator(f"#{sec_id}").is_visible(), f"Missing section #{sec_id}"

                # Verify portrait & hero media immediately, then scroll through page so lazy images load and decode
                hero_img = page.locator("#hero img").first
                assert hero_img.evaluate("el => el.complete && el.naturalWidth > 0"), "Hero portrait failed to decode"

                # Capture Hero Screenshot
                page.screenshot(path=str(SCREENSHOT_DIR / "hero-desktop.png"))

                # Scroll to About
                page.locator("#about").scroll_into_view_if_needed()
                page.wait_for_timeout(450)
                page.screenshot(path=str(SCREENSHOT_DIR / "about-desktop.png"))

                # Test interactive skill filters
                page.locator("#skills").scroll_into_view_if_needed()
                page.wait_for_timeout(350)
                page.get_by_role("tab", name="Data & Analytics").click()
                assert page.locator("#skills").get_by_text("Power BI", exact=True).is_visible()
                assert page.locator("#skills").get_by_text("React.js", exact=True).count() == 0
                page.get_by_role("tab", name="All Skills").click()
                assert page.locator("#skills").get_by_text("React.js", exact=True).is_visible()

                # Scroll to Projects & capture screenshot
                page.locator("#projects").scroll_into_view_if_needed()
                page.wait_for_timeout(500)
                page.screenshot(path=str(SCREENSHOT_DIR / "projects-desktop.png"))

                # Scroll to Innovation & Leadership
                page.locator("#innovation").scroll_into_view_if_needed()
                page.wait_for_timeout(600)
                page.screenshot(path=str(SCREENSHOT_DIR / "innovation-desktop.png"))

                # Scroll to Education & Resume
                page.locator("#resume").scroll_into_view_if_needed()
                page.wait_for_timeout(450)
                page.screenshot(path=str(SCREENSHOT_DIR / "resume-desktop.png"))

                # Verify ALL visible images across the page decoded cleanly after scrolling
                img_stats = page.evaluate(
                    """() => Array.from(document.images)
                        .filter(i => i.offsetParent !== null)
                        .map(i => ({src: i.currentSrc || i.src, complete: i.complete, w: i.naturalWidth}))"""
                )
                assert len(img_stats) >= 5, f"Expected >=5 visible images, got {len(img_stats)}"
                for im in img_stats:
                    assert im["complete"] and im["w"] > 0, f"Broken image: {im}"

                # Test Resume Downloads (PDF & DOCX)
                with page.expect_download() as pdf_dl:
                    page.locator("#resume a[href='/api/resume/pdf']").click()
                pdf_path = pdf_dl.value.path()
                assert Path(pdf_path).read_bytes().startswith(b"%PDF")

                with page.expect_download() as docx_dl:
                    page.locator("#resume a[href='/api/resume/docx']").click()
                docx_path = docx_dl.value.path()
                assert Path(docx_path).read_bytes()[:2] == b"PK"

                # Test Contact Form validation & real backend submission
                page.locator("#contact").scroll_into_view_if_needed()
                page.wait_for_timeout(1100)  # Satisfy MIN_FORM_FILL_MS anti-bot threshold

                # Submit empty form first -> expect inline validation errors
                page.get_by_role("button", name="Send Message").click()
                assert page.get_by_text("Please enter your name").is_visible()

                # Fill valid contact form
                page.fill("#contact-name", "Ananya Sharma")
                page.fill("#contact-email", "ananya@example.com")
                page.fill("#contact-subject", "Data Analyst Internship Opportunity")
                page.fill(
                    "#contact-message",
                    "Hi Bhanu, we reviewed your portfolio and would like to schedule a conversation.",
                )
                page.get_by_role("button", name="Send Message").click()
                page.get_by_text("Reference ID:").wait_for(timeout=6000)
                page.screenshot(path=str(SCREENSHOT_DIR / "contact-desktop.png"))

                # Navigate to Project Detail pages
                for slug in ["cancer-prediction", "datasphere", "course-hub"]:
                    page.goto(f"{base_url}/projects/{slug}", wait_until="networkidle")
                    page.wait_for_timeout(700)
                    assert page.locator("h1").is_visible()
                    if slug == "cancer-prediction":
                        body_txt = page.inner_text("main")
                        assert "99%" not in body_txt and "95%" not in body_txt
                        page.screenshot(path=str(SCREENSHOT_DIR / "project-detail-desktop.png"))

                # Navigate to Resume interactive page
                page.goto(f"{base_url}/resume", wait_until="networkidle")
                page.wait_for_timeout(700)
                assert page.get_by_role("heading", name="BHANU KIRAN").is_visible()

                # Navigate to Admin Studio & unlock
                page.goto(f"{base_url}/admin", wait_until="networkidle")
                page.wait_for_timeout(700)
                page.fill("#admin-passcode", "verify-admin-password-2026")
                page.get_by_role("button", name="Unlock Admin Studio").click()
                page.get_by_text("Higgsfield AI Asset Pipeline").wait_for(timeout=5000)
                assert page.get_by_text("Ananya Sharma").is_visible()
                page.screenshot(path=str(SCREENSHOT_DIR / "admin-studio-desktop.png"))

                # 2. MOBILE VERIFICATION (390x844)
                mobile_ctx = browser.new_context(
                    viewport={"width": 390, "height": 844},
                    is_mobile=True,
                )
                m_page = mobile_ctx.new_page()
                m_page.on(
                    "console",
                    lambda msg: console_errors.append(f"[mobile] {msg.text}")
                    if msg.type == "error"
                    else None,
                )
                m_page.on("pageerror", lambda err: page_errors.append(f"[mobile] {err}"))

                m_page.goto(base_url, wait_until="networkidle")
                m_page.wait_for_timeout(900)
                overflow_mobile = m_page.evaluate(
                    "document.documentElement.scrollWidth > window.innerWidth + 1"
                )
                assert not overflow_mobile, "Mobile viewport has horizontal overflow!"
                m_page.screenshot(path=str(SCREENSHOT_DIR / "hero-mobile.png"))

                # Test mobile navigation menu drawer
                m_page.get_by_role("button", name="Open navigation menu").click()
                m_page.wait_for_timeout(250)
                assert m_page.get_by_role("button", name="Close navigation menu").is_visible()
                m_page.keyboard.press("Escape")
                m_page.wait_for_timeout(250)

                assert not console_errors, f"Console errors detected: {console_errors}"
                assert not page_errors, f"Uncaught page errors: {page_errors}"
                assert not bad_responses, f"HTTP errors detected: {bad_responses}"

                browser.close()
                print("ALL E2E CHECKS PASSED SUCCESSFULLY!")
        finally:
            server.shutdown()


if __name__ == "__main__":
    run_verification()
