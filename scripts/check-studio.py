# Serve dist on localhost:8050. Requires Python Playwright and /usr/bin/chromium.
from playwright.sync_api import sync_playwright

from pathlib import Path
import base64

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
    p = b.new_page(
        viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True
    )
    p.set_default_timeout(15000)
    p.on("pageerror", lambda e: print(e.stack))
    p.route(
        "**/*",
        lambda r: (
            r.continue_()
            if r.request.url.startswith("http://localhost:8050")
            and r.request.method == "GET"
            else r.abort()
        ),
    )
    go = lambda url: p.goto("http://localhost:8050" + url)
    go("/slab-visualizer/?slab=PAT-01")
    q = p.locator
    ready = lambda: p.wait_for_function(
        "!document.querySelector('#png-preview').disabled"
    )
    ready()
    if q("#switch-view").is_visible():
        q("#switch-view").click()  # Exercise the 2D export explicitly.
    print("mobile", p.evaluate("[innerWidth,document.body.scrollWidth]"))

    def pixel():
        return q("#scene-view").evaluate(
            "c=>c.getContext('2d').getImageData(535,355,100,40).data.join()"
        )

    for k, v in [
        ("piece-w", "1800"),
        ("piece-h", "900"),
        ("degrees", "0"),
        ("degrees", "36.5"),
        ("degrees", "37"),
    ]:
        p.fill("#" + k, v)
        print(v, q("#studio-status").inner_text())
        assert q("#png-preview").is_disabled() == (v == "37")
    p.fill("#degrees", "0")
    for mode in ["oval", "round", "island", "counter", "splash", "upstand", "table"]:
        p.select_option("#studio-mode", mode)
        p.fill("#degrees", "-15.7")
        ready()
        p.fill("#piece-w", "5000")
        assert q("#png-preview").is_disabled()
        p.fill("#piece-w", "1200")
        q("#layout-view").tap(position={"x": 55, "y": 82})
        assert p.input_value("#part-x") != "50"
    p.click("#center-cut")
    p.fill("#piece-w", "1800")
    before = pixel()
    q("#layout-view").scroll_into_view_if_needed()
    rect = q("#layout-view").bounding_box()
    p.mouse.move(rect["x"] + rect["width"] / 2, rect["y"] + rect["height"] / 2)
    p.mouse.down()
    p.mouse.move(
        rect["x"] + rect["width"] * 0.65, rect["y"] + rect["height"] * 0.6, steps=5
    )
    p.mouse.up()
    assert before != pixel() and p.input_value("#part-x") != "50"
    p.click("#center-cut")
    assert before == pixel()
    for i in range(3, 15):
        p.select_option("#slab-code", f"PAT-{i:02d}")
        ready()
        assert before != pixel()
    p.select_option("#slab-code", "PAT-02")
    ready()
    assert before != pixel()
    before = pixel()
    p.fill("#degrees", "36.5")
    before = pixel()
    p.locator("#part-x").evaluate("e=>{e.value=75;e.dispatchEvent(new Event('input'))}")
    assert before != pixel()
    before = pixel()
    legs = set()
    for base in ["black", "bronze", "dark", "brushed", "cross"]:
        p.select_option("#base-style", base)
        assert before == pixel()
        legs.add(q("#scene-view").evaluate("c=>c.toDataURL()"))
    assert len(legs) == 5
    with p.expect_download() as dl:
        p.click("#png-preview")
    assert Path(dl.value.path()).read_bytes() == base64.b64decode(
        q("#scene-view").evaluate("c=>c.toDataURL().split(',')[1]")
    )
    print("PNG identical")
    p.click("#studio-quote")
    p.wait_for_selector("#selected-table")
    p.fill("#destination", "Example town")
    from urllib.parse import unquote

    print(p.input_value("#message"))
    assert p.input_value("#message") in unquote(
        q("#quote-whatsapp").get_attribute("href")
    )
    for url, needle in [
        ("/contact/", ""),
        ("/contact/?slab=PAT-05", ""),
        ("/contact/?table=oval-bronze", "DT-02"),
    ]:
        go(url)
        if needle:
            assert needle in p.input_value("#message")
        else:
            assert not p.input_value("#message")
        if "slab=" in url:
            assert p.input_value("#material") == "PAT-05"
    go("/")
    assert q(".finished-table img").count() == 1
    go("/dining-tables/")
    assert q(".table-card img").count() == 3
    go("/")
    assert q(".slab-tile:visible").count() == 2
    assert q(".home-hero .button-row a").count() == 2
    for mode in ["island", "counter", "upstand", "splash"]:
        q(f'.kitchen-pieces a[href$="mode={mode}"]').click()
        ready()
        assert p.input_value("#studio-mode") == mode
        assert not q("#base-style").is_visible()
        p.click("#studio-quote")
        p.wait_for_selector("#selected-table")
        assert "Itemized stone fabrication only" in p.input_value("#message")
        go("/")
    print("PASS")
