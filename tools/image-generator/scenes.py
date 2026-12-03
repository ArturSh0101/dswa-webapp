"""Composes the UI screenshots into device-mockup 'photos' and exports WebP images for the website."""
from playwright.sync_api import sync_playwright
from PIL import Image
import os, sys

D = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1]  # target folder: public/images/work
os.makedirs(OUT, exist_ok=True)

CSS = """
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden;position:relative}
.laptop{position:absolute}
.laptop .lid{background:#0d1117;border-radius:22px 22px 0 0;padding:16px 16px 22px;box-shadow:0 0 0 2px #2a2f3a inset}
.laptop .lid img{display:block;width:100%;border-radius:6px}
.laptop .base{height:22px;margin:0 -7%;background:linear-gradient(#e3e7ee,#a8b0bd);border-radius:0 0 22px 22px;position:relative}
.laptop .base:before{content:"";position:absolute;left:50%;top:0;width:18%;height:8px;margin-left:-9%;background:#bfc6d1;border-radius:0 0 10px 10px}
.phone{position:absolute;background:#0d1117;border-radius:54px;padding:12px;box-shadow:0 0 0 2px #2a2f3a inset}
.phone img{display:block;width:100%;border-radius:43px}
.phone:after{content:"";position:absolute;top:24px;left:50%;width:30%;height:26px;margin-left:-15%;background:#0d1117;border-radius:20px}
.browser{position:absolute;background:#fff;border-radius:16px;overflow:hidden}
.browser .chrome{height:40px;background:#f1f3f6;display:flex;align-items:center;gap:8px;padding:0 16px}
.browser .chrome i{width:12px;height:12px;border-radius:50%;background:#ff5f57}.browser .chrome i:nth-child(2){background:#febc2e}.browser .chrome i:nth-child(3){background:#28c840}
.browser .chrome span{margin-left:16px;flex:1;max-width:50%;height:24px;border-radius:8px;background:#fff;font-size:12px;color:#8a98a8;display:flex;align-items:center;padding:0 12px}
.browser img{display:block;width:100%}
.shadow{box-shadow:0 60px 120px -30px rgba(5,20,45,.55),0 30px 60px -30px rgba(5,20,45,.4)}
.chip{position:absolute;background:rgba(255,255,255,.92);backdrop-filter:blur(10px);border-radius:20px;padding:16px 20px;display:flex;gap:14px;align-items:center;box-shadow:0 30px 60px -20px rgba(5,20,45,.45);font-size:17px;color:#0b1b2b}
.chip i{width:44px;height:44px;border-radius:13px;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:20px}
.chip b{display:block;font-size:18px}.chip small{color:#5b6b7d;font-size:14px}
.grain{position:absolute;inset:0;opacity:.07;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.blob{position:absolute;border-radius:50%;filter:blur(80px)}
"""

def img(name):
    return f"file://{D}/{name}.png"

def laptop(name, left, top, width, extra=""):
    return f'<div class="laptop shadow" style="left:{left}px;top:{top}px;width:{width}px;{extra}"><div class="lid"><img src="{img(name)}"></div><div class="base"></div></div>'

def phone(name, left, top, width, extra=""):
    return f'<div class="phone shadow" style="left:{left}px;top:{top}px;width:{width}px;{extra}"><img src="{img(name)}"></div>'

def browser(name, left, top, width, url, extra=""):
    return f'<div class="browser shadow" style="left:{left}px;top:{top}px;width:{width}px;{extra}"><div class="chrome"><i></i><i></i><i></i><span>{url}</span></div><img src="{img(name)}"></div>'

def chip(left, top, icon, bg, color, title, sub, extra=""):
    return f'<div class="chip" style="left:{left}px;top:{top}px;{extra}"><i style="background:{bg};color:{color}">{icon}</i><div><b>{title}</b><small>{sub}</small></div></div>'

W, H = 1600, 1000
scenes = {
    # Hero showreel — wide and vivid
    "showreel": (1600, 820, "background:radial-gradient(70% 90% at 20% 10%,#3d8bff 0%,transparent 60%),radial-gradient(60% 80% at 90% 90%,#00e0c0 0%,transparent 60%),linear-gradient(120deg,#0052d6,#0a7cff 50%,#00b89c)",
                 '<div class="blob" style="left:600px;top:-200px;width:600px;height:600px;background:rgba(255,255,255,.25)"></div>'
                 + browser("ui-shop", 1010, 120, 520, "northwear.com", "transform:rotate(3deg);opacity:.97")
                 + laptop("ui-fintech", 300, 90, 980)
                 + phone("ui-health", 110, 250, 250, "transform:rotate(-6deg)")
                 + chip(1110, 560, "↗", "#e3f8f1", "#0a9e74", "+42% conversion", "after redesign")
                 + chip(60, 120, "✓", "#eaf2ff", "#0066ff", "Deployed to production", "main · 2 min ago")),
    # Hero showreel for phones — portrait crop with bigger devices
    "showreel-mobile": (800, 900, "background:radial-gradient(70% 60% at 10% 0%,#3d8bff 0%,transparent 60%),radial-gradient(70% 60% at 100% 100%,#00e0c0 0%,transparent 60%),linear-gradient(150deg,#0052d6,#0a7cff 50%,#00b89c)",
                 laptop("ui-fintech", 230, 250, 860)
                 + phone("ui-health", 40, 170, 300, "transform:rotate(-6deg)")
                 + chip(330, 70, "✓", "#eaf2ff", "#0066ff", "Deployed to production", "main · 2 min ago")
                 + chip(380, 740, "↗", "#e3f8f1", "#0a9e74", "+42% conversion", "after redesign")),
    # Fintech
    "fintech": (W, H, "background:radial-gradient(60% 70% at 85% 15%,#bcd6ff,transparent 60%),linear-gradient(150deg,#e8f1ff,#d4e5ff 60%,#c3dbff)",
                laptop("ui-fintech", 170, 150, 1260)),
    # Commerce
    "commerce": (W, H, "background:radial-gradient(60% 70% at 15% 10%,#ffd4bf,transparent 60%),linear-gradient(150deg,#fff1e8,#ffe0cf 60%,#ffcdb5)",
                 browser("ui-shop", 120, 120, 1100, "northwear.com/new-in")
                 + phone("ui-health2", 1180, 260, 300, "filter:hue-rotate(160deg) saturate(.9)")),
    # Health
    "health": (W, H, "background:radial-gradient(60% 70% at 80% 20%,#9ff0de,transparent 60%),linear-gradient(150deg,#e6faf5,#c9f1e7 60%,#b0e9db)",
               phone("ui-health", 430, 110, 360, "transform:rotate(-5deg)")
               + phone("ui-health2", 820, 170, 360, "transform:rotate(5deg)")),
    # AI
    "ai": (W, H, "background:radial-gradient(60% 70% at 20% 10%,#1f6bff,transparent 60%),radial-gradient(50% 60% at 90% 90%,#00c2a8,transparent 60%),linear-gradient(150deg,#071a33,#0b2a52)",
           laptop("ui-ai", 170, 150, 1260)),
}

with sync_playwright() as p:
    b = p.chromium.launch()
    for name, (w, h, bg, body) in scenes.items():
        html = f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body style="width:{w}px;height:{h}px;{bg}">{body}<div class="grain"></div></body></html>'
        path = f"{D}/scene-{name}.html"
        open(path, "w").write(html)
        pg = b.new_page(viewport={"width": w, "height": h}, device_scale_factor=1.5)
        pg.goto("file://" + path)
        pg.wait_for_timeout(300)
        png = f"{D}/scene-{name}.png"
        pg.screenshot(path=png)
        im = Image.open(png).convert("RGB")
        im.save(f"{OUT}/{name}.webp", "WEBP", quality=82, method=6)
        print(name, im.size, os.path.getsize(f"{OUT}/{name}.webp") // 1024, "KB")
    b.close()
