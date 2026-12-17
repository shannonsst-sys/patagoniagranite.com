"""Serve dist on localhost:8050. Requires Pillow, Python Playwright and Chromium. No inquiry is sent."""

import base64
from PIL import Image
from io import BytesIO
from urllib.parse import parse_qs, urlsplit, unquote
from playwright.sync_api import sync_playwright

origin = "http://localhost:8050"
url = origin + "/slab-visualizer/"
with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path="/usr/bin/chromium",
        args=["--no-sandbox", "--enable-unsafe-swiftshader"],
    )
    p = browser.new_page(
        viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True
    )
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.on(
        "console",
        lambda m: (
            errors.append(m.text)
            if "GL_INVALID" in m.text or m.type == "error"
            else None
        ),
    )
    p.route(
        "**/*",
        lambda r: (
            r.continue_()
            if r.request.url.startswith(origin + "/") and r.request.method == "GET"
            else r.abort()
        ),
    )
    q = p.locator
    gl = q("#table-view")
    quote = lambda: q("#studio-quote").get_attribute("href")

    def png(canvas):
        return base64.b64decode(canvas.evaluate("c=>c.toDataURL().split(',')[1]"))

    def export(canvas, label):
        with p.expect_download() as dl:
            p.click("#png-preview")
        assert label in dl.value.suggested_filename
        assert (
            Image.open(dl.value.path()).convert("RGBA").tobytes()
            == Image.open(BytesIO(png(canvas))).convert("RGBA").tobytes()
        )

    p.goto(url + "?mode=island")
    p.wait_for_selector("#png-preview:enabled")
    assert not p.evaluate(
        "performance.getEntriesByType('resource').some(r=>r.name.includes('table-3d'))"
    )
    p.goto(url + "?slab=PAT-01")
    gl.wait_for()
    assert p.evaluate("document.body.scrollWidth<=innerWidth")
    assert p.input_value("#corner-style") == "soft"
    assert gl.evaluate("c=>!!c.getContext('webgl2')")
    original = quote()
    views = set()
    for name in ["front", "top", "side"]:
        p.click(f'[data-camera="{name}"]')
        views.add(png(gl))
        assert quote() == original
    assert len(views) == 3
    gl.scroll_into_view_if_needed()
    r = gl.bounding_box()
    x, y = r["x"] + r["width"] / 2, r["y"] + r["height"] / 2
    cdp = p.context.new_cdp_session(p)
    for kind, dx in [("touchStart", 0), ("touchMove", 60), ("touchEnd", 0)]:
        cdp.send(
            "Input.dispatchTouchEvent",
            {
                "type": kind,
                "touchPoints": [] if kind == "touchEnd" else [{"x": x + dx, "y": y}],
            },
        )
    p.wait_for_timeout(300)
    assert png(gl) not in views and quote() == original
    print("390px, WebGL2, camera views and touch orbit passed")
    p.click('[data-camera="side"]')
    bases = set()
    for base in ["black", "bronze", "dark", "cross", "brushed"]:
        p.select_option("#base-style", base)
        bases.add(png(gl))
    assert len(bases) == 5
    corners = set()
    for corner in ["square", "soft", "round"]:
        p.select_option("#corner-style", corner)
        corners.add(png(gl))
    assert len(corners) == 3
    for angle in ["0", "36.5", "37"]:
        p.fill("#degrees", angle)
        assert gl.is_visible() == (angle != "37")
        assert q("#png-preview").is_disabled() == (angle == "37")
    assert not quote()
    p.fill("#degrees", "36.5")
    p.click('[data-camera="top"]')
    before = png(gl)
    p.select_option("#slab-code", "PAT-02")
    gl.wait_for()
    assert before != png(gl)
    assert "02-full" in q("#original-slab-photo").get_attribute("href")
    before = png(gl)
    q("#part-x").evaluate("e=>{e.value=73;e.dispatchEvent(new Event('input'))}")
    assert before != png(gl)
    current = quote()
    fields = parse_qs(urlsplit(current).query)
    for k, v in dict(
        slab="PAT-02",
        studio="table",
        base="brushed",
        corner="round",
        w="1800",
        h="900",
        a="36.5",
        x="73",
        y="50",
    ).items():
        assert fields[k] == [v]
    export(gl, "3D")
    p.click("#switch-view")
    assert gl.is_hidden() and quote() == current
    export(q("#scene-view"), "2D")
    p.click("#switch-view")
    assert quote() == current
    q("#studio-quote").tap()
    p.wait_for_url("**/contact/**")
    p.wait_for_selector("#selected-table")
    msg = p.input_value("#message")
    assert all(
        x in msg for x in ["PAT-02", "60 mm", "stainless", "36.5°", "73%", "1800 × 900"]
    )
    assert msg in unquote(q("#quote-whatsapp").get_attribute("href"))
    print("bases, corners, fit, PAT changes, placement, both PNGs and quote passed")
    p.goto(url + "?mode=oval&base=bronze")
    gl.wait_for()
    oval = png(gl)
    p.select_option("#studio-mode", "round")
    p.select_option("#base-style", "dark")
    assert gl.is_visible() and oval != png(gl)
    gl.evaluate(
        "c=>c.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()"
    )
    p.wait_for_selector("#scene-view:visible")
    assert "3D unavailable" in q("#view-help").inner_text()
    p.add_init_script("""const original=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(type,...args){return type==='webgl2'?null:original.call(this,type,...args)}""")
    p.goto(url)
    p.wait_for_function(
        "document.querySelector('#view-help').textContent.includes('3D unavailable')"
    )
    p.fill("#piece-w", "1650")
    assert "1650" in quote()
    export(q("#scene-view"), "2D")
    assert not errors, errors
    print("oval, round, context loss and unavailable WebGL fallback passed")
