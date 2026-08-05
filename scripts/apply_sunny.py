# -*- coding: utf-8 -*-
"""Promote menu version v1 (Sunny . Drawn) to production.

  * folds css/menu-sunny.css into css/main.css (cascade order preserved:
    it was loaded AFTER main.css, so it is appended at the end)
  * rewrites menukaart.html and nl/menukaart.html from the cards layout to
    the sunny illustrated layout, in both languages
  * inlines ONLY the bowl symbols actually referenced (the line-* family is
    v3-only) -- external <use href="file.svg#id"> is not supported in
    Chrome/Safari, so the sprite has to be inline

Re-runnable: it always rebuilds from the pristine cards backups in BACKUP.
"""
import io, os, re, shutil, sys

try:
    from html import unescape as html_unescape
except ImportError:                                    # py2
    from HTMLParser import HTMLParser
    html_unescape = HTMLParser().unescape

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from menu_art import CAT_ORDER, KICKER, art_span       # noqa: E402

SITE = r'C:\Users\samue\source\fuego-tapasbar\site'
BACKUP = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cards-backup')
os.chdir(SITE)

PAGES = [
    ('menukaart.html', 'en'),
    (os.path.join('nl', 'menukaart.html'), 'nl'),
]

# ---------------------------------------------------------------- backups ---
if not os.path.isdir(BACKUP):
    os.makedirs(os.path.join(BACKUP, 'nl'))
for rel, _ in PAGES:
    dst = os.path.join(BACKUP, rel)
    if not os.path.exists(dst):            # never overwrite the pristine copy
        shutil.copy2(rel, dst)

# SHAPES / PALETTES / CAT_ORDER / KICKER / art_span now live in menu_art.py,
# shared with gen_versions.py so the live menu and the previews cannot drift.

SEC_RE = re.compile(r'(<section class="menu-section" id="([a-z]+)">)(.*?)(</section>)', re.S)
DISH_RE = re.compile(r'<li class="dish"([^>]*)>(.*?)</li>', re.S)
HEAD_RE = re.compile(r'(<div class="menu-section-head">\s*)(<h2>)')

WAVE = ('    <div class="wave" aria-hidden="true"><svg viewBox="0 0 1440 100" preserveAspectRatio="none">'
        '<path d="M0,0 H1440 V40 C1140,90 900,10 720,45 C540,80 300,20 0,55 Z" fill="%s"/></svg></div>\n')
WAVE_FILL = {'vlees': '#F8E7BE', 'vis': '#F7C600', 'sides': '#FDF3DC',
             'desserts': '#F8E7BE', 'cocktails': '#F7C600', 'mocktails': '#FDF3DC'}


def dish_name(inner):
    m = re.search(r'class="dish-name">([^<]*)', inner)
    return html_unescape(re.sub(r'\s+', ' ', m.group(1)).strip()) if m else ''


def build(html, lang, unmapped):
    def section(m):
        open_tag, sid, body, close = m.group(1), m.group(2), m.group(3), m.group(4)
        idx = CAT_ORDER.index(sid) if sid in CAT_ORDER else 0

        cls = ' band' if idx % 3 == 1 else (' band--sun' if idx % 3 == 2 else '')
        open_tag = open_tag.replace('class="menu-section"', 'class="menu-section%s"' % cls)

        kick = KICKER[lang].get(sid)
        if kick:
            body = HEAD_RE.sub(
                lambda h: '%s<span class="sunny-kicker">%s</span>\n          %s'
                          % (h.group(1), kick, h.group(2)), body, 1)

        def dish(dm):
            attrs, inner = dm.group(1), dm.group(2)
            name = dish_name(inner)
            # the drawing depicts THIS dish; its colours are intrinsic
            art, matched = art_span(name, sid, lang)
            if not matched:
                unmapped.append('%s / %s' % (sid, name))
            # drawings replace photos so the whole page is illustrated
            attrs = re.sub(r'\s*data-photo="[^"]*"', '', attrs)
            attrs = re.sub(r'\s*style="--dish-photo:[^"]*"', '', attrs)
            return '<li class="dish"%s>%s%s</li>' % (attrs, art, inner)

        return open_tag + DISH_RE.sub(dish, body) + close

    html = SEC_RE.sub(section, html)

    for sid, colour in WAVE_FILL.items():
        for c in ('menu-section band--sun', 'menu-section band', 'menu-section'):
            tag = '    <section class="%s" id="%s">' % (c, sid)
            if tag in html:
                html = html.replace(tag, WAVE % colour + tag, 1)
                break
    return html


# --------------------------------------------------------------- sprite ----
sprite_src = io.open(os.path.join('assets', 'dishes.svg'), encoding='utf-8').read()
SYMBOL_RE = re.compile(r'<symbol id="([^"]+)".*?</symbol>', re.S)
SYMBOLS = dict((m.group(1), m.group(0)) for m in SYMBOL_RE.finditer(sprite_src))


def sprite_for(html):
    """Inline only the symbols this page actually references. External
    <use href="file.svg#id"> is not supported in Chrome/Safari, so the sprite
    has to be inline."""
    used = sorted(set(re.findall(r'<use href="#(d-[a-z-]+)"', html)))
    missing = [u for u in used if u not in SYMBOLS]
    if missing:
        raise SystemExit('missing symbols in dishes.svg: %s' % missing)
    return ('<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="display:none">\n'
            '<!-- Per-dish illustrations, authored for this project (assets/dishes.svg).\n'
            '     Food colours are intrinsic to each symbol - do not tint them. Only the\n'
            '     backdrop disc (a5) is set per dish. Only symbols used here are inlined. -->\n'
            + '\n'.join(SYMBOLS[u] for u in used) + '\n</svg>\n'), used


# ------------------------------------------------------------------ CSS ----
main_css = io.open(os.path.join('css', 'main.css'), encoding='utf-8').read()
if 'data-menu="sunny"' not in main_css:
    sunny = io.open(os.path.join('css', 'menu-sunny.css'), encoding='utf-8').read()
    sunny = sunny[sunny.index('html[data-menu="sunny"] {'):]        # drop preview header
    header = (
        '\n/* ==========================================================================\n'
        '   MENU PAGE - "Sunny . Drawn" (live, html[data-menu="sunny"])\n'
        '   Warm butter ground, chunky outlined category type, flat colour bands and\n'
        '   wavy dividers; every dish carries its own tinted illustration. Adapted to\n'
        '   Fuego\'s palette rather than copied from the CRAV reference.\n'
        '   Appended last on purpose - it was authored as an override of the base\n'
        '   menu rules above, so cascade order matters.\n'
        '   ========================================================================== */\n\n')
    io.open(os.path.join('css', 'main.css'), 'w', encoding='utf-8').write(
        main_css.rstrip('\n') + '\n' + header + sunny)
    print('main.css  <- menu-sunny.css folded in (%d bytes added)' % (len(header) + len(sunny)))
else:
    print('main.css  already contains the sunny block - left alone')

# ----------------------------------------------------------------- pages ---
problems = []
for rel, lang in PAGES:
    src = io.open(os.path.join(BACKUP, rel), encoding='utf-8').read()   # always from cards
    unmapped = []
    h = build(src, lang, unmapped)
    h = h.replace('<html lang="%s" data-menu="cards">' % lang,
                  '<html lang="%s" data-menu="sunny">' % lang)
    sprite, used = sprite_for(h)
    h = h.replace('<body>', '<body>\n' + sprite, 1)
    io.open(rel, 'w', encoding='utf-8').write(h)
    print('%-22s dishes=%-3d drawings=%-3d symbols=%-2d waves=%d unmapped=%-2d bytes=%d'
          % (rel, h.count('<li class="dish"'), h.count('class="dish-art"'),
             len(used), h.count('class="wave"'), len(unmapped), len(h)))
    problems.extend('%s: %s' % (rel, u) for u in unmapped)

if problems:
    # never let a dish quietly get the wrong picture
    print('\nUNMAPPED DISHES (fell back to a category default):')
    for p in problems:
        print('  ' + p)
