#!/usr/bin/env python3
"""Viewport filmstrip at 390x844: mobile_steps.py <base_url> <path> <outdir> [step=700] [maxframes=30]"""
import sys, os
from playwright.sync_api import sync_playwright
base, path, out = sys.argv[1], sys.argv[2], sys.argv[3]
step = int(sys.argv[4]) if len(sys.argv) > 4 else 700; mx = int(sys.argv[5]) if len(sys.argv) > 5 else 30
os.makedirs(out, exist_ok=True)
n = "home" if path == "/" else path.strip("/").replace("/", "_")
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1, is_mobile=True, has_touch=True)
    pg = ctx.new_page(); pg.goto(base + path, wait_until="networkidle", timeout=60000); pg.wait_for_timeout(1500)
    pg.evaluate("localStorage.setItem('x','1')")
    h = pg.evaluate("document.documentElement.scrollHeight"); y = 0; i = 0
    while y < h and i < mx:
        pg.evaluate(f"window.scrollTo(0,{y})"); pg.wait_for_timeout(900)
        pg.screenshot(path=f"{out}/{n}-{i:02d}.png"); y += step; i += 1
        h = pg.evaluate("document.documentElement.scrollHeight")
    print(n, i, "frames, page height", h)
    b.close()
