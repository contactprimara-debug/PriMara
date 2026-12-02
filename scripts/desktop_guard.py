#!/usr/bin/env python3
"""Desktop visual regression guard (card #1027, Gio 2026-12-02).
Fails when desktop (1440 wide) differs from tests/desktop-baseline/ on the key pages. Run after `npm run build`:
    npm run guard:desktop          # compare
    python3 scripts/desktop_guard.py update   # ONLY when a desktop change was explicitly asked for
The booking widget (#book) is hidden in both so its own content can change; everything else must match."""
import os, sys, tempfile
os.environ["HIDE_BOOK"] = "1"
os.environ["REDUCE"] = "1"  # reduced motion = settled, deterministic pages
sys.path.insert(0, os.path.dirname(__file__))
import desktop_shots as d
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = os.path.join(ROOT, "tests", "desktop-baseline")
PAGES = ["/", "/services", "/about", "/contact", "/pricing", "/results"]
TOL = 0.1  # percent of pixels, plus the dense-block test in desktop_shots.diff
def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "compare"
    pr = d.serve(ROOT, 3105)
    try:
        out = BASE if mode == "update" else tempfile.mkdtemp()
        d.shoot("http://localhost:3105", out, [1440], PAGES)
    finally:
        pr.kill()
    if mode == "update":
        print("baseline updated in", BASE); return 0
    bad = d.diff(BASE, out, TOL)
    print("DESKTOP GUARD:", "FAIL - desktop changed (diff images are DIFF-*.png in %s)" % out if bad else "pass")
    return 1 if bad else 0
sys.exit(main())
