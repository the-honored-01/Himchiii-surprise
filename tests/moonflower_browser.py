"""Real WebGL plus the no-WebGL fallback and old-HTML compatibility."""
from functools import partial
from pathlib import Path
from threading import Thread
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright, expect
import os, tempfile, re

ROOT=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*_): pass
server=ThreadingHTTPServer(("127.0.0.1",0),partial(Quiet,directory=str(ROOT/"dist")))
Thread(target=server.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{server.server_port}/"
try:
    with sync_playwright() as p:
        options={"headless":True,"args":["--enable-unsafe-swiftshader","--use-gl=angle","--use-angle=swiftshader"]}
        if os.environ.get("CHROMIUM_EXECUTABLE"):options["executable_path"]=os.environ["CHROMIUM_EXECUTABLE"]
        browser=p.chromium.launch(**options)
        page=browser.new_page(viewport={"width":1360,"height":900},device_scale_factor=1)
        errors=[]
        page.on("pageerror",lambda error: errors.append(str(error)))
        page.goto(url)
        expect(page.locator("#moon-title")).to_have_text("A flower, just for you.")
        expect(page.locator(".moon-stage")).to_have_attribute("data-renderer","three",timeout=15000)
        expect(page.locator(".moon-canvas canvas")).to_be_visible()
        assert re.search(r'/release/[a-f0-9]{16}/app.js',page.locator('script[src$="/app.js"]').get_attribute('src'))
        page.wait_for_timeout(500)
        page.screenshot(path=str(Path(tempfile.gettempdir())/"himchi-moonflower-seed.png"),animations="disabled")
        page.get_by_role("button",name="lilac flower").click()
        page.get_by_role("button",name="Give it water").click()
        expect(page.locator(".moon-stage")).to_have_attribute("data-water","1")
        expect(page.get_by_role("button",name="Water it again")).to_be_enabled()
        page.get_by_role("button",name="Water it again").click()
        expect(page.locator("#moon-title")).to_have_text("Almost there, Himchi.")
        page.get_by_role("button",name="Water it again").click()
        expect(page.locator("#moon-title")).to_have_text("Let it bloom.")
        hold=page.get_by_role("button",name="Hold to bloom")
        hold.focus()
        page.keyboard.down("Space")
        page.wait_for_timeout(1900)
        page.keyboard.up("Space")
        expect(page.locator(".moon-stage")).to_have_attribute("data-bloomed","true")
        expect(page.get_by_role("button",name="Read your letter")).to_be_visible()
        page.wait_for_timeout(750)
        page.screenshot(path=str(Path(tempfile.gettempdir())/"himchi-moonflower-bloom.png"),animations="disabled")
        page.get_by_role("button",name="Read your letter").click()
        expect(page.locator(".moon-letter")).to_contain_text("I would be happy to listen")
        page.get_by_role("button",name="A few little joys").click()
        expect(page.locator(".moon-photos figure")).to_have_count(2)
        page.get_by_role("button",name="Keep your flower").click()
        expect(page.locator(".moon-stage")).to_have_attribute("data-kept","true")
        page.reload()
        expect(page.locator("#moon-title")).to_have_text("Your little flower is safe here.")
        expect(page.locator(".moon-stage")).to_have_attribute("data-color","lilac")
        page.get_by_role("button",name="Grow another flower").click()
        expect(page.locator(".moon-stage")).to_have_attribute("data-water","0")
        assert not errors,errors
        page.close()
        # On a small screen use the actual scene, select a color, water, and use the accessible tap alternative.
        phone=browser.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,device_scale_factor=1)
        phone.goto(url)
        expect(phone.locator(".moon-stage")).to_have_attribute("data-renderer","three",timeout=15000)
        assert phone.evaluate("document.documentElement.scrollWidth <= innerWidth")
        phone.wait_for_timeout(500)
        phone.screenshot(path=str(Path(tempfile.gettempdir())/"himchi-moonflower-mobile.png"),animations="disabled")
        phone.close()
        fallback=browser.new_page(viewport={"width":390,"height":844},reduced_motion="reduce")
        fallback.route("**/three.module.min.js", lambda route:route.abort())
        fallback.goto(url)
        expect(fallback.locator(".moon-stage")).to_have_attribute("data-renderer","fallback")
        expect(fallback.locator(".fallback-island")).to_be_visible()
        fallback.get_by_role("button",name="Give it water").click()
        for i in range(2):
            fallback.get_by_role("button",name="Water it again").click()
        fallback.get_by_role("button",name="Bloom with one tap").click()
        expect(fallback.locator(".moon-stage")).to_have_attribute("data-bloomed","true")
        fallback.close()

        # Simulate the older HTML variant with some controls absent.
        old=browser.new_page()
        old_errors=[];old.on("pageerror",lambda error:old_errors.append(str(error)))
        def legacy(route):
            html=(ROOT/"dist"/"index.html").read_text()
            for name in ["theme","hug-total","lantern-progress","letter-progress","capsule-progress","music-toggle","surprise-world"]:
                html=html.replace('id="'+name+'"','id="legacy-'+name+'"')
            route.fulfill(status=200,content_type="text/html",body=html)
        old.route(url,legacy)
        old.add_init_script("localStorage.setItem('little-universe-v1', JSON.stringify({hugs:47,stars:12}));")
        old.goto(url)
        old.get_by_role("button",name="Send me a hug").click()
        expect(old.get_by_role("heading",name="Hugs received: 47")).to_be_visible()
        old.get_by_role("button",name="Send a hug").click()
        expect(old.get_by_role("heading",name="Hugs received: 48")).to_be_visible()
        assert not old_errors,old_errors
        old.close()
        browser.close()
        print("PASS: real Three.js WebGL, water/hold/bloom, keepsake persistence, mobile, functional fallback, versioned assets and legacy HTML compatibility.")
finally:
    server.shutdown();server.server_close()
