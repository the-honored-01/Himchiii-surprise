"""Dependency-light desktop/mobile browser smoke test against the built site."""
from functools import partial
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import os
import tempfile
from playwright.sync_api import sync_playwright, expect


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_args):
        pass


ROOT = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=str(ROOT / "dist")))
thread = Thread(target=server.serve_forever, daemon=True)
thread.start()
url = f"http://127.0.0.1:{server.server_port}/"

try:
    with sync_playwright() as p:
        options = {"headless": True}
        chromium = os.environ.get("CHROMIUM_EXECUTABLE")
        if chromium:
            options["executable_path"] = chromium
        browser = p.chromium.launch(**options)
        page = browser.new_page(viewport={"width": 1360, "height": 940})
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(url)
        expect(page.get_by_role("heading", name="Hey, Himchi. Come as you are.")).to_be_visible()
        assert page.locator(".hero-art img").evaluate("(el) => el.complete && el.naturalWidth > 0")
        expect(page.locator(".world-card")).to_have_count(9)
        page.get_by_role("button", name="Peek at the gift").or_(page.get_by_role("button", name="Open your birthday gift")).click()
        expect(page.locator("#dialog-title")).to_be_visible()
        page.get_by_role("button", name="Close activity").click()
        page.get_by_role("button", name="Low").click()
        expect(page.locator("#mood-message")).to_contain_text("You do not have to pretend")
        page.get_by_role("button", name="Send me a hug").click()
        page.get_by_role("button", name="Send a hug").click()
        expect(page.get_by_role("heading", name="Hugs received: 1")).to_be_visible()
        page.get_by_role("button", name="Close activity").click()
        page.get_by_role("button", name="Bunny Kingdom").click()
        page.get_by_label("Name your bunny").fill("Fluffy")
        page.get_by_role("button", name="Save name").click()
        expect(page.get_by_role("heading", name="Fluffy")).to_be_visible()
        page.get_by_role("button", name="Feed carrot").click()
        expect(page.locator(".bunny-stats")).to_contain_text("Carrots: 1")
        page.get_by_role("button", name="Close activity").click()
        page.get_by_role("button", name="Secret Garden").click()
        page.get_by_role("button", name="Add Tulip").click()
        page.get_by_role("button", name="Add Rose").click()
        expect(page.locator(".bouquet")).to_contain_text("🌷🌹")
        page.get_by_role("button", name="Finish bouquet").click()
        page.get_by_role("button", name="Close activity").click()
        page.get_by_role("button", name="Anime Personality").click()
        for item in ["Anime and a fluffy blanket", "A tiny bunny familiar", "Talking to every animal", "A cozy woodland cottage"]:
            page.get_by_role("button", name=item).click()
        expect(page.get_by_role("heading", name="The Cozy Bunny Heroine")).to_be_visible()
        expect(page.locator("#star-count")).to_have_text("3")
        page.get_by_role("button", name="Close activity").click()
        page.get_by_role("button", name="The Cozy Café").click()
        page.get_by_role("button", name="Momo mountain").click()
        expect(page.locator(".activity-note")).to_contain_text("momos")
        page.get_by_role("button", name="Close activity").click()
        page.get_by_role("button", name="Joy Arcade").click()
        page.get_by_role("button", name="Pop the bad vibes").click()
        for b in page.locator(".bubbles button").all():
            b.click()
        expect(page.locator("#star-count")).to_have_text("7")
        page.get_by_role("button", name="Back to arcade").click()
        page.get_by_role("button", name="Memory match").click()
        expect(page.locator(".memory-card")).to_have_count(12)
        page.locator(".memory-card").first.click()
        expect(page.locator(".memory-card").first).to_have_class("memory-card flipped")
        page.get_by_role("button", name="Back to arcade").click()
        page.get_by_role("button", name="Catch the hearts").click()
        page.get_by_role("button", name="Start game").click()
        page.get_by_role("button", name="Catch a heart").click()
        expect(page.locator(".scorebar")).to_contain_text("Hearts: 1")
        page.get_by_role("button", name="Close activity").click()
        page.get_by_role("button", name="Little Letters").click()
        page.get_by_role("button", name="A little low").click()
        expect(page.locator(".letter-body")).to_contain_text("The world can feel heavy")
        page.keyboard.press("Escape")
        page.get_by_role("button", name="Wishing Galaxy").click()
        page.get_by_label("Your wish").fill("<img src=x onerror=alert(1)> a wish")
        page.get_by_role("button", name="Send a wish").click()
        expect(page.locator(".wish-list")).to_contain_text("<img src=x onerror=alert(1)> a wish")
        assert page.locator(".wish-list img").count() == 0
        page.get_by_role("button", name="Close activity").click()
        page.get_by_role("button", name="Dream Cinema").click()
        expect(page.locator("video")).to_be_visible()
        expect(page.locator("video")).to_have_attribute("src", "./assets/garden-film.mp4")
        page.get_by_role("button", name="Close activity").click()
        page.get_by_role("button", name="Melody Room").click()
        expect(page.locator(".song-list a")).to_have_count(7)
        page.get_by_role("button", name="Close activity").click()
        page.get_by_role("button", name="Read a little note").click()
        expect(page.locator(".letter-body")).to_contain_text("I would be happy to listen")
        page.get_by_role("button", name="Close activity").click()
        page.get_by_role("button", name="Switch to night mode").click()
        expect(page.locator("body")).to_have_class("night")
        page.reload()
        expect(page.locator("body")).to_have_class("night")
        expect(page.locator("#star-count")).to_have_text("7")
        page.get_by_role("button", name="Bunny Kingdom").click()
        expect(page.get_by_role("heading", name="Fluffy")).to_be_visible()
        page.get_by_role("button", name="Close activity").click()
        page.get_by_role("button", name="Switch to day mode").click()
        page.evaluate("window.scrollTo(0,0)")
        page.screenshot(path=str(Path(tempfile.gettempdir()) / "himchi-desktop.png"), full_page=True)
        assert not errors, errors
        phone=browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        phone.goto(url)
        assert phone.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
        expect(phone.get_by_role("heading", name="Hey, Himchi. Come as you are.")).to_be_visible()
        phone.get_by_role("button", name="Anime Personality").click()
        expect(phone.get_by_role("heading", name="Anime Personality")).to_be_visible()
        phone.get_by_role("button", name="Close activity").click()
        phone.evaluate("window.scrollTo(0,0)")
        phone.screenshot(path=str(Path(tempfile.gettempdir()) / "himchi-mobile.png"), full_page=True)
        celebration=browser.new_page(viewport={"width": 390, "height": 844}, timezone_id="Asia/Kolkata")
        celebration.clock.install(time=datetime(2027,2,26,12,0,tzinfo=timezone.utc))
        celebration.goto(url)
        expect(celebration.get_by_role("heading", name="Happy birthday, Himchi!")).to_be_visible()
        celebration.get_by_role("button", name="Open your birthday gift").click()
        expect(celebration.locator("#dialog-title")).to_have_text("Happy birthday, Himchi!")
        celebration.get_by_role("button", name="Blow out the candles").click()
        expect(celebration.locator(".birthday-cake")).to_have_text("🎉")
        browser.close()
        print("PASS: desktop and mobile, image/video, mood, hugs, bunny, bouquet, quiz, cafe, three games, letters, wishes, music, reveal, local persistence and theme; no uncaught JS errors.")
finally:
    server.shutdown()
    server.server_close()
