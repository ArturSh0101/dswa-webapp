"""Builds realistic (fictional) product UI screens as HTML, then screenshots them with Playwright."""
from playwright.sync_api import sync_playwright
import os

OUT = os.path.dirname(os.path.abspath(__file__))
BASE = """<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;color:#0b1b2b}
.row{display:flex;align-items:center}
</style><style>%s</style></head><body>%s</body></html>"""

# ---------------------------------------------------------------- fintech dashboard
fin_css = """
body{width:1440px;height:900px;background:#f5f8fc;display:flex}
.side{width:240px;background:#fff;border-right:1px solid #e6edf5;padding:26px 18px;display:flex;flex-direction:column;gap:4px}
.brand{display:flex;gap:10px;align-items:center;font-weight:700;font-size:19px;margin-bottom:28px}
.brand i{width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,#0066ff,#00c2a8)}
.nav{display:flex;gap:12px;align-items:center;padding:11px 12px;border-radius:10px;color:#5b6b7d;font-size:14.5px;font-weight:500}
.nav i{width:18px;height:18px;border-radius:5px;background:#dbe4ee}
.nav.on{background:#eaf2ff;color:#0066ff}.nav.on i{background:#0066ff}
.side .up{margin-top:auto;background:linear-gradient(135deg,#0066ff,#00a6ff);color:#fff;border-radius:16px;padding:18px}
.up b{display:block;font-size:15px;margin-bottom:6px}.up span{font-size:12.5px;opacity:.85}
.main{flex:1;padding:26px 32px;display:flex;flex-direction:column;gap:20px}
.top{display:flex;justify-content:space-between;align-items:center}
.top h1{font-size:26px;letter-spacing:-.02em}.top p{color:#6b7b8d;font-size:14px;margin-top:4px}
.search{width:300px;height:42px;border-radius:12px;background:#fff;border:1px solid #e6edf5;padding:0 14px;display:flex;align-items:center;color:#9aa8b6;font-size:14px}
.av{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#ffb38a,#ff7a59);margin-left:12px}
.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.kpi{background:#fff;border:1px solid #e6edf5;border-radius:16px;padding:18px 20px}
.kpi small{color:#6b7b8d;font-size:13px}.kpi b{display:block;font-size:28px;letter-spacing:-.03em;margin:8px 0 6px}
.kpi em{font-style:normal;font-size:12.5px;font-weight:600;color:#0a9e74;background:#e3f8f1;padding:3px 8px;border-radius:999px}
.kpi em.down{color:#d64545;background:#fdecec}
.grid{display:grid;grid-template-columns:1.7fr 1fr;gap:16px;flex:1}
.card{background:#fff;border:1px solid #e6edf5;border-radius:16px;padding:20px 22px}
.card h3{font-size:16px;display:flex;justify-content:space-between}.card h3 span{font-size:12.5px;color:#6b7b8d;font-weight:500;border:1px solid #e6edf5;border-radius:8px;padding:4px 10px}
.legend{display:flex;gap:18px;font-size:12.5px;color:#6b7b8d;margin:10px 0}.legend i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px}
table{width:100%;border-collapse:collapse;font-size:13.5px;margin-top:8px}
td{padding:11px 0;border-bottom:1px solid #eef2f7}td:last-child{text-align:right;font-weight:600}
.dot{width:32px;height:32px;border-radius:10px;display:inline-block;vertical-align:middle;margin-right:10px}
td small{display:block;color:#8a98a8;font-size:12px}
.donut{display:flex;align-items:center;gap:20px;margin-top:14px}
.bars{display:flex;flex-direction:column;gap:10px;flex:1;font-size:12.5px;color:#5b6b7d}
.bars div{display:flex;justify-content:space-between}
"""
fin_html = """
<aside class="side"><div class="brand"><i></i>Ledgerly</div>
<div class="nav on"><i></i>Dashboard</div><div class="nav"><i></i>Transactions</div><div class="nav"><i></i>Invoices</div>
<div class="nav"><i></i>Cards</div><div class="nav"><i></i>Reports</div><div class="nav"><i></i>Team</div><div class="nav"><i></i>Settings</div>
<div class="up"><b>Upgrade to Pro</b><span>Unlimited invoices, forecasting and multi-currency accounts.</span></div></aside>
<main class="main">
<div class="top"><div><h1>Good morning, Anna</h1><p>Here's what's happening with your business today.</p></div>
<div class="row"><div class="search">Search transactions…</div><div class="av"></div></div></div>
<div class="kpis">
<div class="kpi"><small>Total balance</small><b>$284,320</b><em>+18.2%</em></div>
<div class="kpi"><small>Revenue (30d)</small><b>$96,410</b><em>+12.4%</em></div>
<div class="kpi"><small>Expenses (30d)</small><b>$41,877</b><em class="down">−3.1%</em></div>
<div class="kpi"><small>Active customers</small><b>31,920</b><em>+42%</em></div></div>
<div class="grid">
<div class="card"><h3>Cash flow <span>Last 12 months</span></h3>
<div class="legend"><span><i style="background:#0066ff"></i>Income</span><span><i style="background:#00c2a8"></i>Expenses</span></div>
<svg viewBox="0 0 820 300" width="100%" height="330">
<defs><linearGradient id="a" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0066ff" stop-opacity=".22"/><stop offset="1" stop-color="#0066ff" stop-opacity="0"/></linearGradient></defs>
<g stroke="#eef2f7">""" + "".join(f'<line x1="0" x2="820" y1="{y}" y2="{y}"/>' for y in range(20, 300, 56)) + """</g>
<path d="M0 230 C70 220 110 170 170 180 S280 120 340 130 S450 80 510 95 S630 40 700 50 S790 30 820 20 L820 300 L0 300Z" fill="url(#a)"/>
<path d="M0 230 C70 220 110 170 170 180 S280 120 340 130 S450 80 510 95 S630 40 700 50 S790 30 820 20" fill="none" stroke="#0066ff" stroke-width="3.5"/>
<path d="M0 260 C80 250 130 240 190 236 S300 210 360 214 S480 190 540 196 S660 170 820 160" fill="none" stroke="#00c2a8" stroke-width="3" stroke-dasharray="2 0"/>
<circle cx="510" cy="95" r="7" fill="#fff" stroke="#0066ff" stroke-width="3.5"/>
<rect x="460" y="34" width="104" height="40" rx="9" fill="#0b1b2b"/><text x="512" y="59" fill="#fff" font-size="14" text-anchor="middle" font-family="Inter" font-weight="600">$12,840</text>
</svg></div>
<div class="card"><h3>Recent transactions <span>View all</span></h3>
<table>
<tr><td><i class="dot" style="background:#eaf2ff"></i>Stripe payout<small>Today, 09:24</small></td><td style="color:#0a9e74">+$8,420</td></tr>
<tr><td><i class="dot" style="background:#e3f8f1"></i>AWS<small>Yesterday</small></td><td>−$1,218</td></tr>
<tr><td><i class="dot" style="background:#fff1e6"></i>Figma<small>Yesterday</small></td><td>−$144</td></tr>
<tr><td><i class="dot" style="background:#eaf2ff"></i>Client invoice #2041<small>Mon</small></td><td style="color:#0a9e74">+$12,000</td></tr>
<tr><td><i class="dot" style="background:#f1f5f9"></i>Payroll<small>Mon</small></td><td>−$24,600</td></tr>
</table>
<div class="donut"><svg width="110" height="110" viewBox="0 0 42 42"><circle cx="21" cy="21" r="15.9" fill="none" stroke="#eef2f7" stroke-width="6"/>
<circle cx="21" cy="21" r="15.9" fill="none" stroke="#0066ff" stroke-width="6" stroke-dasharray="58 42" stroke-dashoffset="25"/>
<circle cx="21" cy="21" r="15.9" fill="none" stroke="#00c2a8" stroke-width="6" stroke-dasharray="26 74" stroke-dashoffset="-33"/></svg>
<div class="bars"><div><span>Software</span><b>58%</b></div><div><span>Payroll</span><b>26%</b></div><div><span>Other</span><b>16%</b></div></div></div>
</div></div></main>"""

# ---------------------------------------------------------------- fashion storefront
shop_css = """
body{width:1440px;height:900px;background:#fff}
.bar{background:#0b1b2b;color:#fff;font-size:13px;text-align:center;padding:9px}
nav{display:flex;align-items:center;padding:22px 48px;border-bottom:1px solid #eef0f3}
nav b{font-size:24px;letter-spacing:.18em;font-weight:800}
nav .links{display:flex;gap:30px;margin:0 auto;font-size:14.5px;font-weight:500;color:#333}
nav .icons{display:flex;gap:14px}nav .icons i{width:22px;height:22px;border-radius:50%;border:2px solid #0b1b2b}
.hero{margin:22px 48px;height:380px;border-radius:22px;overflow:hidden;position:relative;background:linear-gradient(120deg,#ffd9c2 0%,#ffb59a 45%,#ff8a6b 100%)}
.hero .txt{position:absolute;left:56px;top:70px;color:#2a1208}
.hero small{font-size:14px;font-weight:600;letter-spacing:.14em}
.hero h2{font-size:78px;line-height:.95;letter-spacing:-.04em;margin:14px 0 26px;font-weight:800}
.hero a{display:inline-block;background:#2a1208;color:#fff;padding:15px 28px;border-radius:999px;font-weight:600;font-size:15px}
.model{position:absolute;right:120px;bottom:-40px;width:340px;height:420px;border-radius:170px 170px 0 0;background:linear-gradient(180deg,#fff3ec,#ffcfb8)}
.model svg{position:absolute;left:20px;top:40px;width:300px;height:300px;filter:drop-shadow(0 30px 30px rgba(80,20,0,.3))}
.ring{position:absolute;right:40px;top:40px;width:110px;height:110px;border-radius:50%;background:#fff;display:grid;place-items:center;text-align:center;font-weight:800;font-size:24px;color:#ff5a36;line-height:1}
.ring small{display:block;font-size:11px;color:#2a1208;letter-spacing:.1em}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin:0 48px}
.p .img{height:230px;border-radius:18px;position:relative;overflow:hidden}
.p .img svg{position:absolute;left:50%;top:50%;width:170px;height:170px;margin:-85px 0 0 -85px;filter:drop-shadow(0 18px 18px rgba(0,0,0,.18))}
.p h4{font-size:15px;margin:12px 0 4px}.p span{font-size:14px;color:#666}
.tag{position:absolute;left:12px;top:12px;background:#fff;font-size:12px;font-weight:700;padding:5px 10px;border-radius:999px;z-index:1}
"""
SHIRT = '<svg viewBox="0 0 100 100"><path d="M30 10 L44 5 Q50 13 56 5 L70 10 L88 30 L76 39 L69 32 L69 92 L31 92 L31 32 L24 39 L12 30 Z" fill="%s"/><path d="M44 5 Q50 13 56 5 L50 20 Z" fill="rgba(0,0,0,.15)"/><line x1="50" y1="20" x2="50" y2="92" stroke="rgba(0,0,0,.15)" stroke-width="1.5"/></svg>'
SHOE = '<svg viewBox="0 0 100 100"><path d="M6 64 Q8 46 22 43 L40 38 Q48 52 64 53 L84 57 Q96 61 94 72 L6 72 Z" fill="%s"/><rect x="5" y="71" width="90" height="8" rx="4" fill="#fff" stroke="rgba(0,0,0,.12)"/><path d="M30 44 L36 56 M38 42 L44 54" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg>'
SWEATER = '<svg viewBox="0 0 100 100"><path d="M30 12 L42 8 Q50 16 58 8 L70 12 L91 62 L80 66 L69 38 L69 92 L31 92 L31 38 L20 66 L9 62 Z" fill="%s"/><path d="M31 86 L69 86 M14 58 L22 62 M86 58 L78 62" stroke="rgba(0,0,0,.18)" stroke-width="3"/></svg>'
TOTE = '<svg viewBox="0 0 100 100"><path d="M36 40 Q36 14 50 14 Q64 14 64 40" fill="none" stroke="%s" stroke-width="5"/><path d="M20 38 L80 38 L75 92 L25 92 Z" fill="%s"/><text x="50" y="70" text-anchor="middle" font-family="Inter" font-weight="800" font-size="9" fill="#fff" letter-spacing="1.5">NORTH</text></svg>'
prod = [("#f3ece4", "Linen Overshirt", "$129", SHIRT % "#c8a27c"), ("#e7eef6", "Everyday Runner", "$149", SHOE % "#2d6cdf"),
        ("#efe9f6", "Merino Crew", "$98", SWEATER % "#7a5ea8"), ("#e8f3ee", "Canvas Tote", "$59", TOTE % ("#2f7d5b", "#3b9a70"))]
shop_html = """<div class="bar">Free shipping over $100 · 30-day returns</div>
<nav><b>NORTHWEAR</b><div class="links"><span>New in</span><span>Women</span><span>Men</span><span>Accessories</span><span>Journal</span></div><div class="icons"><i></i><i></i><i></i></div></nav>
<div class="hero"><div class="txt"><small>AUTUMN / WINTER 26</small><h2>Made to<br>move with you</h2><a>Shop the collection →</a></div>
<div class="model">MODEL_SVG</div><div class="ring">-30%<small>THIS WEEK</small></div></div>
<div class="grid">""" + "".join(
    f'<div class="p"><div class="img" style="background:{c}">{"<span class=tag>NEW</span>" if i == 1 else ""}{svg}</div><h4>{n}</h4><span>{pr}</span></div>'
    for i, (c, n, pr, svg) in enumerate(prod)) + "</div>"
shop_html = shop_html.replace("MODEL_SVG", SHIRT % "#2a1208")

# ---------------------------------------------------------------- health mobile app (two screens)
health_css = """
body{width:390px;height:844px;background:#f4f9f8;padding:58px 20px 20px;display:flex;flex-direction:column;gap:16px}
.hd{display:flex;justify-content:space-between;align-items:center}
.hd small{color:#6b7b8d;font-size:13px}.hd h2{font-size:24px;letter-spacing:-.02em}
.hd i{width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#9be7d8,#00c2a8)}
.big{border-radius:24px;padding:20px;color:#fff;background:linear-gradient(135deg,#00b894,#0066ff)}
.big small{opacity:.85;font-size:13px}.big h3{font-size:20px;margin:6px 0 14px}
.doc{display:flex;gap:12px;align-items:center;background:rgba(255,255,255,.18);border-radius:16px;padding:12px}
.doc i{width:44px;height:44px;border-radius:12px;background:#fff}.doc b{display:block;font-size:14.5px}.doc span{font-size:12.5px;opacity:.85}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.t{background:#fff;border-radius:20px;padding:16px;border:1px solid #e4efec}
.t small{color:#6b7b8d;font-size:12.5px}.t b{display:block;font-size:24px;margin-top:6px;letter-spacing:-.02em}.t b span{font-size:13px;color:#6b7b8d;font-weight:500}
.list{background:#fff;border-radius:20px;padding:6px 16px;border:1px solid #e4efec}
.li{display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid #eef4f2;font-size:14px}
.li:last-child{border:0}.li i{width:38px;height:38px;border-radius:12px}.li div{flex:1}.li small{display:block;color:#8a98a8;font-size:12px}
.tab{margin-top:auto;display:flex;justify-content:space-around;background:#fff;border-radius:22px;padding:14px;border:1px solid #e4efec}
.tab i{width:24px;height:24px;border-radius:8px;background:#dfe9e7}.tab i:first-child{background:#00b894}
"""
health_html = """<div class="hd"><div><small>Tuesday, 14 Oct</small><h2>Hi, Mariam 👋</h2></div><i></i></div>
<div class="big"><small>Next appointment</small><h3>Video consultation · 10:30</h3>
<div class="doc"><i></i><div><b>Dr. Aram Petrosyan</b><span>Cardiologist · in 25 min</span></div></div></div>
<div class="tiles"><div class="t"><small>Heart rate</small><b>72 <span>bpm</span></b>
<svg viewBox="0 0 140 36" width="100%" height="36"><path d="M0 20 L30 20 L38 6 L46 32 L54 14 L62 20 L140 20" fill="none" stroke="#ff5a5f" stroke-width="2.5"/></svg></div>
<div class="t"><small>Sleep</small><b>7h 40 <span>m</span></b>
<svg viewBox="0 0 140 36" width="100%" height="36">""" + "".join(
    f'<rect x="{i*20}" y="{36-h}" width="12" height="{h}" rx="3" fill="{"#0066ff" if i==5 else "#cfe0ff"}"/>' for i, h in enumerate([18, 26, 20, 30, 22, 34, 24])) + """</svg></div></div>
<div class="list"><div class="li"><i style="background:#e3f8f1"></i><div>Blood test results<small>Ready to view</small></div>›</div>
<div class="li"><i style="background:#eaf2ff"></i><div>Prescription renewal<small>Approved</small></div>›</div>
<div class="li"><i style="background:#fff1e6"></i><div>Daily check-in<small>2 of 3 done</small></div>›</div></div>
<div class="tab"><i></i><i></i><i></i><i></i></div>"""

health2_css = health_css + """
.chartc{background:#fff;border-radius:22px;padding:18px;border:1px solid #e4efec}
.seg{display:flex;background:#eef4f2;border-radius:12px;padding:4px;font-size:13px;margin:8px 0 14px}.seg span{flex:1;text-align:center;padding:7px;border-radius:9px;color:#5b6b7d}.seg span.on{background:#fff;color:#0b1b2b;font-weight:600}
"""
health2_html = """<div class="hd"><div><small>Your health</small><h2>Activity</h2></div><i></i></div>
<div class="chartc"><b style="font-size:15px">Steps this week</b><div class="seg"><span>Day</span><span class="on">Week</span><span>Month</span></div>
<svg viewBox="0 0 320 170" width="100%">""" + "".join(
    f'<rect x="{8+i*45}" y="{160-h}" width="28" height="{h}" rx="8" fill="{"url(#g)" if i==4 else "#d7ece7"}"/>' for i, h in enumerate([80, 110, 95, 130, 150, 70, 100])) + """
<defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#00c2a8"/><stop offset="1" stop-color="#0066ff"/></linearGradient></defs></svg>
<div style="display:flex;justify-content:space-between;color:#8a98a8;font-size:12px;padding:0 10px"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div></div>
<div class="tiles"><div class="t"><small>Calories</small><b>1,840</b></div><div class="t"><small>Distance</small><b>8.2 <span>km</span></b></div></div>
<div class="big" style="background:linear-gradient(135deg,#0b1b2b,#1d3b5c)"><small>Goal streak</small><h3 style="margin-bottom:0">12 days in a row 🔥</h3></div>
<div class="tab"><i></i><i></i><i></i><i></i></div>"""

# ---------------------------------------------------------------- AI research assistant
ai_css = """
body{width:1440px;height:900px;background:#fff;display:flex}
.side{width:270px;background:#0b1b2b;color:#c9d4e0;padding:22px 16px;display:flex;flex-direction:column;gap:6px;font-size:14px}
.brand{display:flex;gap:10px;align-items:center;color:#fff;font-weight:700;font-size:18px;margin-bottom:18px}
.brand i{width:28px;height:28px;border-radius:8px;background:linear-gradient(135deg,#00c2a8,#0066ff)}
.new{background:#0066ff;color:#fff;border-radius:12px;padding:11px 14px;font-weight:600;margin-bottom:16px}
.h{padding:10px 12px;border-radius:10px}.h.on{background:#16304a;color:#fff}
.side small{color:#6f8399;font-size:12px;margin:14px 12px 4px;text-transform:uppercase;letter-spacing:.08em}
.main{flex:1;display:flex;flex-direction:column;padding:28px 0 22px;background:#f7fafc}
.thread{flex:1;width:820px;margin:0 auto;display:flex;flex-direction:column;gap:22px}
.me{align-self:flex-end;background:#0066ff;color:#fff;padding:14px 18px;border-radius:18px 18px 4px 18px;font-size:15px;max-width:520px}
.bot{display:flex;gap:14px}.bot>i{flex-shrink:0;width:36px;height:36px;border-radius:10px;background:linear-gradient(135deg,#00c2a8,#0066ff)}
.ans{background:#fff;border:1px solid #e6edf5;border-radius:18px;padding:18px 20px;font-size:15px;line-height:1.6;flex:1}
.ans p{margin-bottom:12px}.ans b{color:#0066ff}
.mini{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:14px 0}
.mini div{border-radius:14px;padding:14px;background:#f4f8fb}.mini small{color:#6b7b8d;font-size:12px}.mini strong{display:block;font-size:22px;letter-spacing:-.02em}
.src{display:flex;gap:8px;flex-wrap:wrap}.src span{font-size:12.5px;padding:6px 10px;border-radius:8px;background:#eaf2ff;color:#0066ff;font-weight:500}
.input{width:820px;margin:0 auto;background:#fff;border:1px solid #dfe7f0;border-radius:18px;padding:16px 18px;display:flex;justify-content:space-between;align-items:center;color:#8a98a8;box-shadow:0 10px 30px -10px rgba(11,27,43,.15)}
.input i{width:38px;height:38px;border-radius:12px;background:#0066ff}
"""
ai_html = """<aside class="side"><div class="brand"><i></i>Scoutline</div><div class="new">+ New research</div>
<small>Today</small><div class="h on">EV charging market in EU</div><div class="h">Competitor pricing — Q3</div>
<small>This week</small><div class="h">Fintech funding trends</div><div class="h">Retail foot traffic analysis</div><div class="h">Supplier risk summary</div></aside>
<main class="main"><div class="thread">
<div class="me">Summarise the EV charging market in the EU and highlight the fastest-growing segments.</div>
<div class="bot"><i></i><div class="ans"><p>The EU public charging market reached <b>€6.2B in 2025</b> and is projected to grow ~24% a year through 2030. Growth is concentrated in three segments:</p>
<div class="mini"><div><small>Ultra-fast (150kW+)</small><strong>+41%</strong></div><div><small>Destination charging</small><strong>+22%</strong></div><div><small>Fleet depots</small><strong>+35%</strong></div></div>
<svg viewBox="0 0 700 120" width="100%" height="120"><path d="M0 100 C80 96 140 86 210 80 S350 60 420 48 S560 24 700 12" fill="none" stroke="#0066ff" stroke-width="3"/>
<path d="M0 108 C100 104 180 100 260 94 S420 84 520 74 S640 62 700 56" fill="none" stroke="#00c2a8" stroke-width="3"/></svg>
<p>Germany, France and the Netherlands account for 61% of installed capacity; Poland and Spain show the steepest adoption curves.</p>
<div class="src"><span>[1] EAFO 2025</span><span>[2] IEA Global EV Outlook</span><span>[3] Company filings</span></div></div></div>
<div class="me">Which operators lead the ultra-fast segment?</div>
<div class="bot"><i></i><div class="ans"><p>Top 3 by installed 150kW+ points: <b>Ionity (22%)</b>, <b>Tesla Supercharger (19%)</b> and <b>Fastned (9%)</b>. Fastned has the highest utilisation per site.</p></div></div>
</div><div class="input">Ask a follow-up question…<i></i></div></main>"""

screens = {
    "ui-fintech": (fin_css, fin_html, 1440, 900),
    "ui-shop": (shop_css, shop_html, 1440, 900),
    "ui-health": (health_css, health_html, 390, 844),
    "ui-health2": (health2_css, health2_html, 390, 844),
    "ui-ai": (ai_css, ai_html, 1440, 900),
}

with sync_playwright() as p:
    b = p.chromium.launch()
    for name, (css, html, w, h) in screens.items():
        path = f"{OUT}/{name}.html"
        open(path, "w").write(BASE % (css, html))
        pg = b.new_page(viewport={"width": w, "height": h}, device_scale_factor=2)
        pg.goto("file://" + path)
        pg.wait_for_timeout(200)
        pg.screenshot(path=f"{OUT}/{name}.png")
        print("shot", name)
    b.close()
