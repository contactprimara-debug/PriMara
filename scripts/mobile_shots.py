#!/usr/bin/env python3
"""Phone screenshots: mobile_shots.py <base_url> <outdir> [paths] -- 390 wide, full page + first screen."""
import sys, os, time, subprocess, urllib.request
from playwright.sync_api import sync_playwright
base, out = sys.argv[1], sys.argv[2]
paths = sys.argv[3].split(",") if len(sys.argv) > 3 else ["/", "/services", "/about", "/contact", "/pricing", "/results"]
os.makedirs(out, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
    pg = ctx.new_page()
    for path in paths:
        n = "home" if path == "/" else path.strip("/").replace("/", "_")
        pg.goto(base + path, wait_until="networkidle", timeout=60000)
        pg.wait_for_timeout(1200)
        pg.screenshot(path=f"{out}/{n}-m-top.png")
        h = pg.evaluate("document.documentElement.scrollHeight"); y = 0
        while y < h:
            pg.evaluate(f"window.scrollTo(0,{y})"); pg.wait_for_timeout(150); y += 400
            h = pg.evaluate("document.documentElement.scrollHeight")
        pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(500)
        pg.screenshot(path=f"{out}/{n}-m-full.png", full_page=True)
        print(n, "height", h, "hscroll", pg.evaluate("document.documentElement.scrollWidth > innerWidth"))
    b.close()
