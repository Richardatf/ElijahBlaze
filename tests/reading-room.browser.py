#!/usr/bin/env python3
"""Run against local production Next server: SITE_URL=http://127.0.0.1:3418 python tests/reading-room.browser.py.
Optionally set CHROMIUM_EXECUTABLE to a local Chromium path.
"""
from pathlib import Path
import json
import os
from playwright.sync_api import sync_playwright, expect

base = os.environ.get("SITE_URL", "http://127.0.0.1:3418")
openings = json.loads((Path(__file__).parent.parent / "app/books/openings.json").read_text())
amazon_url = "https://www.amazon.com/Beneath-Eden-Elijah-Blaze-Saga/dp/B0HX7ZS7TH"
amazon_name = "View Beneath Eden on Amazon"
screens = os.environ.get("SCREENSHOT_DIR")
if screens:
    Path(screens).mkdir(exist_ok=True, parents=True)

def no_overflow(page):
    assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth+1"), "page has horizontal overflow"
    assert page.evaluate("""() => [...document.querySelectorAll('.reading-card,.opening-sheet,.reading-coloring img,.reading-series li')].every(el => { const r=el.getBoundingClientRect(); return r.left >= -1 && r.right <= innerWidth+1; })"""), "reader content clipped"

with sync_playwright() as p:
    opts = {"args": ["--no-sandbox"]}
    if os.environ.get("CHROMIUM_EXECUTABLE"):
        opts["executable_path"] = os.environ["CHROMIUM_EXECUTABLE"]
    browser = p.chromium.launch(**opts)
    for width in [320, 390, 1366]:
        page = browser.new_page(viewport={"width": width, "height": 900}, reduced_motion="reduce")
        errors = []
        media_requests = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("request", lambda request: media_requests.append(request.url) if request.url.endswith("/assets/elijah-blaze-saga-trailer.mp4") else None)
        page.goto(base + "/", wait_until="networkidle")
        expect(page.get_by_role("heading", name="ELIJAH BLAZE", exact=False).first).to_be_visible()
        expect(page.locator(".hero-actions").get_by_role("link", name=amazon_name)).to_have_attribute("href", amazon_url)
        expect(page.locator(".hero-actions").get_by_role("link", name=amazon_name)).to_be_visible()
        expect(page.locator(".home-book-actions").get_by_role("link", name=amazon_name)).to_have_attribute("href", amazon_url)
        assert page.locator(".hero-actions").evaluate("(el) => {const r=el.getBoundingClientRect();return r.left>=0 && r.right<=innerWidth+1;}")
        if screens:
            page.screenshot(path=Path(screens) / f"home-{width}.png")
        trailer = page.locator("#trailer")
        player = trailer.locator("video")
        expect(trailer.get_by_role("heading", name="The mystery is waking.")).to_be_visible()
        expect(trailer.get_by_role("link", name="Watch on YouTube")).to_have_attribute("href", "https://youtu.be/ZOBcBA9isl4")
        assert player.get_attribute("preload") == "none"
        assert player.get_attribute("autoplay") is None
        assert player.get_attribute("controls") is not None
        assert player.evaluate("v=>v.paused && v.currentTime===0")
        assert media_requests == [], media_requests
        trailer.scroll_into_view_if_needed()
        assert player.evaluate("(el) => {const r=el.getBoundingClientRect();return r.left>=0 && r.right<=innerWidth+1;}")
        if screens:
            trailer.screenshot(path=Path(screens) / f"trailer-{width}.png")
        trailer.get_by_text("Read the trailer transcript", exact=True).click()
        expect(trailer.get_by_text("Beneath the Arizona desert, something ancient is waking.", exact=False)).to_be_visible()
        expect(trailer.get_by_text("begin your journey at ElijahBlaze.com.", exact=False)).to_be_visible()
        trailer.get_by_text("Read the trailer transcript", exact=True).click()
        # Native controls, user-initiated play. Read-only state assertions below.
        player.scroll_into_view_if_needed()
        player.hover()
        height = player.bounding_box()["height"]
        player.click(position={"x":25,"y":height-48})
        page.wait_for_function("""() => {
          const v=document.querySelector('#trailer video');
          return !v.paused && v.readyState>=2 && v.currentTime>0.1;
        }""", timeout=20000)
        assert media_requests
        dimensions = player.evaluate("v=>[v.videoWidth,v.videoHeight,v.duration]")
        assert dimensions[:2] == [1920,1080], dimensions
        assert abs(dimensions[2]-39.146)<0.2, dimensions
        assert player.evaluate("v=>v.error===null")
        player.hover()
        player.click(position={"x":25,"y":height-48})
        page.wait_for_function("document.querySelector('#trailer video').paused")
        print(f"trailer playback and transcript {width}px: PASS ({dimensions[2]:.3f}s)")
        page.get_by_role("link", name="Read Beneath Eden").click()
        expect(page.get_by_role("heading", name="The Room That Remembered")).to_be_visible()
        expect(page.locator(".opening-retail").get_by_role("link", name=amazon_name)).to_have_attribute("href", amazon_url)
        expect(page.locator(".opening-label")).to_have_text("Opening excerpt from the manuscript. This is not the full chapter.")
        assert page.locator(".opening-text p").all_text_contents() == openings["beneath-eden"]["paragraphs"]
        assert page.locator(".opening-header h1").evaluate("(el) => el.getBoundingClientRect().top") > page.locator(".nav-shell").evaluate("(el) => el.getBoundingClientRect().bottom")
        no_overflow(page)
        if screens:
            page.screenshot(path=Path(screens) / f"opening-{width}.png")
        page.get_by_role("link", name="Back to the books").click()
        expect(page.get_by_role("heading", name="The first two novels")).to_be_visible()
        assert page.locator(".reading-grid article").count() == 2
        expect(page.locator(".reading-grid article").nth(0).get_by_role("link", name=amazon_name)).to_have_attribute("href", amazon_url)
        assert page.locator(".reading-grid article").nth(1).get_by_role("link", name=amazon_name).count() == 0
        expect(page.locator(".reading-series li").nth(0).get_by_role("link", name=amazon_name)).to_have_attribute("href", amazon_url)
        assert page.locator(".reading-series li").count() == 7
        assert page.locator(".reading-series-meta small").all_text_contents() == ["Planned volume"] * 5
        no_overflow(page)
        if screens:
            page.screenshot(path=Path(screens) / f"books-{width}.png", full_page=True)
        page.locator(".reading-grid article").nth(1).get_by_role("link", name="Read opening").click()
        expect(page.get_by_role("heading", name="The Third Place at the Table")).to_be_visible()
        assert page.get_by_role("link", name=amazon_name).count() == 0
        assert page.locator(".opening-text p").all_text_contents() == openings["the-guardians-dream"]["paragraphs"]
        expect(page.locator(".opening-reading-order").get_by_role("link", name="start with Beneath Eden.")).to_be_visible()
        no_overflow(page)
        page.get_by_role("link", name="Back to the books").click()
        page.locator(".reading-actions").first.get_by_role("link", name="Story & coloring book").click()
        expect(page.locator("#coloring-book")).to_be_in_viewport()
        expect(page.locator("#coloring-book img")).to_be_visible()
        page.wait_for_function("document.querySelector('#coloring-book img').naturalWidth>0")
        no_overflow(page)
        # Existing public routes and home anchor navigation remain reachable.
        page.locator(".reading-nav").get_by_role("link", name="Comics").click()
        expect(page.get_by_role("heading", name="STORIES BESIDE, BEFORE & BENEATH.", exact=False).first).to_be_visible()
        page.get_by_role("link", name="Game", exact=True).click()
        expect(page.get_by_role("heading", name="THE HOLLOW COURT", exact=False).first).to_be_visible()
        page.get_by_role("link", name="Books", exact=True).click()
        page.locator(".reading-nav").get_by_role("link", name="Codex").click()
        expect(page.locator("#codex")).to_be_in_viewport()
        assert not errors, errors
        print(f"reader flow {width}px: PASS")
        page.close()
    browser.close()
