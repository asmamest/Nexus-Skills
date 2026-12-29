#!/usr/bin/env python3
"""Usage: render.py deck.html [outdir]  ->  deck.pdf + one PNG per .slide. Warns on overflow.
Needs: pip install playwright && playwright install chromium"""
import sys, pathlib
from playwright.sync_api import sync_playwright
src = pathlib.Path(sys.argv[1]).resolve()
out = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else "out"); out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width":1080,"height":1350})
    pg.goto(src.as_uri()); pg.wait_for_selector("html[data-ready]", state="attached")
    for i, s in enumerate(pg.query_selector_all(".slide"), 1):
        bad = s.evaluate("""s=>{const R=s.getBoundingClientRect(),f=s.querySelector('.source')||s.querySelector('.footer');
          const lim=f?f.getBoundingClientRect().top:R.bottom;
          return [...s.querySelectorAll('.body *,.card,.callout,h1,h2,.lead')].some(e=>{const r=e.getBoundingClientRect();return r.bottom>lim+1||r.right>R.right-20})}""")
        if bad: print(f"WARNING slide {i}: content overflows or hits the footer")
        s.screenshot(path=str(out / f"slide-{i:02d}.png"))
    pg.pdf(path=str(out / (src.stem + ".pdf")), width="1080px", height="1350px", print_background=True)
    b.close()
print("done:", out)
