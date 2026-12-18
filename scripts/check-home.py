"""Run with dist served on localhost:8050. Fulfill form requests locally, block all other external traffic."""

from urllib.parse import parse_qs, unquote
from playwright.sync_api import sync_playwright

origin = "http://localhost:8050"
endpoint = "https://formspree.io/f/mnjylywy"
with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path="/usr/bin/chromium",
        args=["--no-sandbox", "--enable-unsafe-swiftshader"],
    )
    p = browser.new_page(
        viewport={"width": 390, "height": 844},
        is_mobile=True,
        has_touch=True,
        service_workers="block",
    )
    posts, errors = [], []
    p.on("pageerror", lambda e: errors.append(str(e)))

    def intercept(route):
        req = route.request
        if req.url == endpoint and req.method == "POST":
            posts.append(parse_qs(req.post_data, keep_blank_values=True))
            return route.fulfill(
                status=200,
                content_type="text/html",
                body="<title>Local interception</title>",
            )
        if req.url.startswith(origin + "/") and req.method == "GET":
            return route.continue_()
        return route.abort()

    p.route("**/*", intercept)
    q = p.locator

    def go(path="/"):
        p.goto(origin + path)
        assert q("h1:visible").count() == 1
        assert p.evaluate("document.body.scrollWidth<=innerWidth"), path

    def submit(selector):
        n = len(posts)
        with p.expect_request(lambda req: req.url == endpoint and req.method == "POST"):
            q(selector + " button[type=submit]").tap()
        p.wait_for_url(endpoint)
        assert len(posts) == n + 1 and posts[-1]["_gotcha"] == [""]
        return {k: v[0] for k, v in posts[-1].items()}

    def field(name):
        return q("#quick-form [name=" + name + "]")

    for width in [320, 390, 768, 1024, 1440]:
        p.set_viewport_size({"width": width, "height": 844})
        go()
        for link in q(".home-hero .button-row a, .quick-links a").all():
            r = link.bounding_box()
            assert r["height"] >= 44
            if width == 390:
                assert r["y"] + r["height"] <= 844
        assert not p.evaluate(
            "performance.getEntriesByType('resource').some(e=>e.name.includes('table-3d'))"
        )
    p.set_viewport_size({"width": 390, "height": 844})
    go()
    assert "oval-bronze-v2" in q(".hero-image img").get_attribute("src")
    q(".home-hero .button").tap()
    q("#table-view").wait_for()
    assert [
        p.input_value("#" + k) for k in ["slab-code", "studio-mode", "base-style"]
    ] == ["PAT-02", "oval", "bronze"]
    q("#studio-quote").tap()
    q("#selected-table").wait_for()
    assert all(k in p.input_value("#message") for k in ["PAT-02", "Oval", "bronze"])
    print("Home, 3D preset and inquiry passed")
    go()
    q(".browse").tap()
    p.wait_for_url(origin + "/slabs/")
    go()
    for i, tile in enumerate(q(".slab-tile").all(), 1):
        assert f"PAT-0{i}" in tile.get_attribute("href")
        assert f"0{i}-full" in tile.locator("img").get_attribute("src")
    q(".slab-tile img").nth(1).tap()
    p.wait_for_url("**/slab-visualizer/?slab=PAT-02")
    go()
    q(".quick-links a").last.tap()
    field("email").wait_for()
    assert q("#quick-form :required:enabled").count() == 1
    assert p.get_by_label("Reply email").is_visible()
    for value in ["", "invalid"]:
        field("email").fill(value)
        q("#quick-form button").tap()
        assert field("email").evaluate(
            "e=>e===document.activeElement&&!e.validity.valid"
        )
        assert not posts
    email = "buyer@example.invalid"
    field("email").fill(email)
    photos = submit("#quick-form")
    assert photos["email"] == photos["name"] == email
    assert "photos" in photos["message"] and "destination" not in photos
    go("/contact/?request=photos&slab=PAT-09")
    assert field("material").input_value() == "PAT-09"
    assert "PAT-09" in q("#quick-wa").get_attribute("href")
    go()
    q(".quick-links a").first.tap()
    field("email").fill(email)
    assert not q("#quick-form").evaluate("e=>e.checkValidity()")
    field("dimensions").fill("unknown")
    assert field("dimensions").evaluate("e=>e.validity.patternMismatch")
    field("dimensions").fill("1800 x 900 mm")
    field("destination").fill("  ")
    assert not q("#quick-form").evaluate("e=>e.checkValidity()")
    field("destination").fill("Canada")
    assert q("#quick-form").evaluate("e=>e.checkValidity()")
    field("postcode").fill("A1A 1A1")
    q("#quick-form summary").focus()
    p.keyboard.press("Enter")
    field("name").fill("Example")
    field("material").select_option("PAT-02")
    details = ["1800 x 900 mm", "Canada", "A1A 1A1", "PAT-02", "Complete dining table"]
    assert all(x in unquote(q("#quick-wa").get_attribute("href")) for x in details)
    assert q("#quick-form").evaluate(
        "f=>[...f.querySelectorAll('input:not([type=hidden]):not(.trap),select')].every(e=>e.labels.length)"
    )
    quote = submit("#quick-form")
    assert quote["name"] == "Example" and all(x in quote["message"] for x in details)
    go("/contact/")
    assert q("#quick").is_hidden() and q("#quote-form").is_visible()
    assert q("#quote-form :required").count() == 3
    for key, value in [
        ("name", "Example"),
        ("email", email),
        ("message", "Detailed project"),
    ]:
        p.fill("#" + key, value)
    assert submit("#quote-form")["message"] == "Detailed project"
    go("/stone-guide/patagonia-granite-slabs-buying-guide/")
    q('a[href="/contact/?request=photos"]').first.tap()
    field("email").wait_for()
    assert not errors, errors
    print(
        "Numbered slabs, photo-only, quote, detailed form, guide and local interception passed",
        len(posts),
    )
