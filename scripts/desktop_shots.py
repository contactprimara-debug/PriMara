#!/usr/bin/env python3
"""Desktop visual snapshot + diff helper (card #1027 guard).
usage: desktop_shots.py shoot <base_url> <outdir> [widths=1440,1920] [paths=/,/services,...]
       desktop_shots.py diff <dirA> <dirB> [tolerance_pct=0.1]
Freezes animations and scrolls through the page first so both sides are in the same settled state."""
import sys, os, time
from playwright.sync_api import sync_playwright

PAGES = ["/", "/services", "/about", "/contact", "/pricing", "/results"]
FREEZE = ("#book{display:none!important}" if os.environ.get("HIDE_BOOK") else "") + "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}"

def name(p): return "home" if p == "/" else p.strip("/").replace("/", "_")

def shoot(base, out, widths, paths):
    os.makedirs(out, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch()
        for w in widths:
            ctx = b.new_context(viewport={"width": w, "height": 900}, device_scale_factor=1, reduced_motion=("reduce" if os.environ.get("REDUCE") else "no-preference"))
            pg = ctx.new_page()
            for path in paths:
                pg.goto(base + path, wait_until="networkidle", timeout=60000)
                pg.add_style_tag(content=FREEZE)
                h = pg.evaluate("document.documentElement.scrollHeight")
                y = 0
                while y < h:
                    pg.evaluate(f"window.scrollTo(0,{y})"); pg.wait_for_timeout(120); y += 500
                    h = pg.evaluate("document.documentElement.scrollHeight")
                pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(500)
                pg.screenshot(path=f"{out}/{name(path)}-{w}.png", full_page=True)
            ctx.close()
        b.close()

def diff(a, b, tol):
    from PIL import Image, ImageChops
    import numpy as np
    bad = 0
    for f in sorted(os.listdir(a)):
        if not f.endswith(".png") or not os.path.exists(f"{b}/{f}"): continue
        A = Image.open(f"{a}/{f}").convert("RGB"); B = Image.open(f"{b}/{f}").convert("RGB")
        if A.size != B.size:
            print(f"{f}: SIZE {A.size} vs {B.size}"); bad += 1; continue
        d = np.array(ImageChops.difference(A, B)).max(axis=2) > 24
        pct = 100.0 * d.mean()
        # dense-block metric: sparse animated particles never fill a 64x64 block; a real layout/type change does
        H, W = d.shape; hh, ww = H // 64 * 64, W // 64 * 64
        blk = d[:hh, :ww].reshape(hh // 64, 64, ww // 64, 64).mean(axis=(1, 3))
        dense = int((blk > 0.06).sum()); pct = max(pct, 100.0 if dense > 2 else 0.0)
        ys = np.where(d.any(axis=1))[0]
        rng = f" rows {ys.min()}-{ys.max()}" if len(ys) else ""
        print(f"{f}: {100.0*d.mean():.3f}% px differ, {dense} dense blocks{rng} {'FAIL' if pct > tol else 'ok'}")
        if pct > tol:
            bad += 1
            Image.fromarray((d * 255).astype("uint8")).save(f"{b}/DIFF-{f}")
    return bad

def serve(cwd, port):
    import subprocess, urllib.request
    pr = subprocess.Popen(["node", "node_modules/next/dist/bin/next", "start", "-p", str(port)], cwd=cwd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    for _ in range(60):
        try:
            urllib.request.urlopen(f"http://localhost:{port}/", timeout=2); return pr
        except Exception: time.sleep(1)
    pr.kill(); raise SystemExit("server did not start")

if __name__ == "__main__":
    m = sys.argv[1]
    if m == "compare":  # compare <baseDir> <candDir> <outA> <outB> [widths] [paths]
        ws = [int(x) for x in (sys.argv[6] if len(sys.argv) > 6 else "1440,1920").split(",")]
        ps = sys.argv[7].split(",") if len(sys.argv) > 7 else PAGES
        a = serve(sys.argv[2], 3101); b = serve(sys.argv[3], 3102)
        try:
            shoot("http://localhost:3101", sys.argv[4], ws, ps); shoot("http://localhost:3102", sys.argv[5], ws, ps)
        finally:
            a.kill(); b.kill()
        sys.exit(1 if diff(sys.argv[4], sys.argv[5], 0.1) else 0)
    if m == "shoot":
        ws = [int(x) for x in (sys.argv[4] if len(sys.argv) > 4 else "1440,1920").split(",")]
        ps = sys.argv[5].split(",") if len(sys.argv) > 5 else PAGES
        shoot(sys.argv[2], sys.argv[3], ws, ps)
    else:
        sys.exit(1 if diff(sys.argv[2], sys.argv[3], float(sys.argv[4]) if len(sys.argv) > 4 else 0.1) else 0)
