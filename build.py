#!/usr/bin/env python3
"""Builds the pages from src/. Edit src/, run `python3 build.py`, commit everything. Never edit the root .html files by hand."""
import hashlib, os
R = os.path.dirname(os.path.abspath(__file__)); rd = lambda n: open(os.path.join(R, "src", n), encoding="utf-8").read()
BOOK = '<a class="btn solid" href="https://tendpilates.punchpass.com/" target="_blank" rel="noopener">Book</a>'
MENU = [("/", "Home"), ("/about", "About"), ("/studio", "Studio"), ("/sessions", "Sessions"), ("/who-its-for", "Who It's For"), ("/faq", "FAQ"), ("/contact", "Contact")]
PAGES = {
 "index": ("/", "Tend Pilates · Private Pilates in Spring City, PA", "Private 1:1 Pilates in Spring City, PA with Jolene Smith: reformer, Cadillac, chair, spine corrector and mat sessions, one client at a time. Serving Royersford, Phoenixville, Chester Springs, Pottstown and beyond.",
   "hero home-about why-pilates quote home-who start list"),
 "about": ("/about", "About Jolene Smith · Tend Pilates", "Meet Jolene Smith, owner of Tend Pilates in Spring City, PA. Over 25 years practicing Pilates, Peak Pilates certified, certified Golf Pilates instructor.", "about trainings"),
 "sessions": ("/sessions", "Private Pilates Sessions · Tend Pilates, Spring City PA", "One-on-one Pilates with Jolene Smith in Spring City, PA. What to expect at your first session and how to book.", "why-private first start book"),
 "studio": ("/studio", "The Studio · Tend Pilates, Spring City PA", "Inside Tend Pilates: a private studio in Spring City, PA with a reformer, Cadillac, chair, spine corrector and mat, used by one client at a time.", "equipment find-us"),
 "who-its-for": ("/who-its-for", "Who It's For · Tend Pilates, Spring City PA", "Private Pilates for beginners, golfers, expecting and new moms, older adults, people working around an injury and experienced students.", "for-you start"),
 "faq": ("/faq", "Questions · Tend Pilates, Spring City PA", "What to wear, where the studio is, and whether you need experience before your first private Pilates session with Jolene.", "faq"),
 "contact": ("/contact", "Contact and Directions · Tend Pilates, Spring City PA", "Visit Tend Pilates at 156 Barton Drive, Spring City, PA. Send Jolene a message, or call or text 610-316-8242.", "visit"),
}
h = lambda t: hashlib.md5(t.encode()).hexdigest()[:8]
css, js = rd("site.css"), rd("site.js")
open(os.path.join(R, "site.css"), "w").write(css); open(os.path.join(R, "site.js"), "w").write(js)
for name, (url, title, desc, parts) in PAGES.items():
    cur = lambda u: ' aria-current="page"' if u == url else ""
    links = "".join(f'<a href="{u}"{cur(u)}>{t}</a>' for u, t in MENU)
    mlinks = "".join(f'<a href="{u}" style="--i:{i}"{cur(u)}>{t}</a>' for i, (u, t) in enumerate(MENU))
    home = name == "index"
    head = rd("head.html").replace("{{TITLE}}", title).replace("{{DESC}}", desc).replace("{{JSONLD}}", rd("jsonld.html") if home else "").replace("{{CSS}}", h(css)).replace("{{PREFETCH}}", "".join(f'<link rel="prefetch" href="{u}">' for u, _ in MENU if u != url))
    nav = f'''<nav class="nav" aria-label="Main">
  <div class="wrap">
    <a class="mark" href="/">Tend <i>Pilates</i></a>
    <div class="links">{links}{BOOK}</div>
    <div class="right">{BOOK}<button class="mb" id="mb" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><i></i><i></i></button></div>
  </div>
</nav>
<div class="menu" id="menu">{mlinks}{BOOK}</div>
'''
    body = "\n".join(rd(p + ".html") for p in parts.split())
    top = '<body class="locked">\n' + rd("home-top.html") + rd("splash.html") if home else '<body class="inner">\n'
    open(os.path.join(R, name + ".html"), "w", encoding="utf-8").write(head + top + nav + '<main id="top">\n' + body + "</main>\n\n" + rd("footer.html") + f'<script src="/site.js?v={h(js)}"></script>\n</body>\n</html>\n')
print("built", ", ".join(PAGES))
